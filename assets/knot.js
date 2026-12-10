/* QD hero knot: a polished-silver trefoil rendered with plain WebGL (no library).
   Lighting is a virtual photo studio (two tall strip lights, a top softbox, a back rim),
   so the reflections slide across the metal as it turns. Renders only while on screen;
   one still frame for reduced motion; the <img> fallback stays when WebGL is unavailable. */
(function () {
  var stage = document.getElementById('heroStage');
  if (!stage) return;
  var canvas = stage.querySelector('canvas');
  if (!canvas) return;
  var capture = /[?&]knotstill\b/.test(location.search);
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var opts = { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: capture, powerPreference: 'high-performance' };
  var gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts);
  if (!gl) return;
  // Software-rendered WebGL (no GPU) would stutter: keep the still image instead.
  var force = /[?&]knotgl\b/.test(location.search);
  var dbg = gl.getExtension('WEBGL_debug_renderer_info');
  var gpu = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
  if (!capture && !force && /swiftshader|llvmpipe|softpipe|software|basic render/i.test(gpu)) return;

  var small = Math.min(screen.width, screen.height) < 760;

  /* ---------- geometry: (2,3) torus knot tube ---------- */
  var TS = small ? 260 : 420, RS = small ? 30 : 44, P = 2, Q = 3, RAD = 1.0, TUBE = 0.34;
  function pt(u, o) {
    var cs = Math.cos(Q / P * u), r = RAD * (2 + cs) * 0.5;
    o[0] = r * Math.cos(u); o[1] = r * Math.sin(u); o[2] = RAD * Math.sin(Q / P * u) * 0.5;
  }
  var nv = (TS + 1) * (RS + 1);
  var pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3);
  var a = [0, 0, 0], b = [0, 0, 0], k = 0;
  for (var i = 0; i <= TS; i++) {
    var u = i / TS * P * Math.PI * 2;
    pt(u, a); pt(u + 0.01, b);
    var T = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], N = [b[0] + a[0], b[1] + a[1], b[2] + a[2]];
    var B = [T[1] * N[2] - T[2] * N[1], T[2] * N[0] - T[0] * N[2], T[0] * N[1] - T[1] * N[0]];
    N = [B[1] * T[2] - B[2] * T[1], B[2] * T[0] - B[0] * T[2], B[0] * T[1] - B[1] * T[0]];
    var lb = Math.hypot(B[0], B[1], B[2]), ln = Math.hypot(N[0], N[1], N[2]);
    for (var j = 0; j <= RS; j++) {
      var v = j / RS * Math.PI * 2, cx = -TUBE * Math.cos(v), cy = TUBE * Math.sin(v);
      for (var c = 0; c < 3; c++) {
        var off = cx * N[c] / ln + cy * B[c] / lb;
        pos[k + c] = a[c] + off; nor[k + c] = off / TUBE;
      }
      k += 3;
    }
  }
  var idx = new (nv > 65535 ? Uint32Array : Uint16Array)(TS * RS * 6), m = 0;
  if (nv > 65535) gl.getExtension('OES_element_index_uint');
  for (i = 0; i < TS; i++) for (j = 0; j < RS; j++) {
    var p0 = i * (RS + 1) + j, p1 = (i + 1) * (RS + 1) + j;
    idx[m++] = p0; idx[m++] = p1; idx[m++] = p0 + 1;
    idx[m++] = p1; idx[m++] = p1 + 1; idx[m++] = p0 + 1;
  }

  /* ---------- shaders ---------- */
  var VS = 'attribute vec3 p;attribute vec3 n;uniform mat4 M;uniform mat4 VP;varying vec3 vN;varying vec3 vW;' +
    'void main(){vec4 w=M*vec4(p,1.);vW=w.xyz;vN=mat3(M)*n;gl_Position=VP*w;}';
  var FS = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH', 'precision highp float;', '#else', 'precision mediump float;', '#endif',
    'varying vec3 vN;varying vec3 vW;uniform vec3 cam;',
    // soft rectangular light seen along direction L, "up" U, half size s, edge softness f
    'float box(vec3 r,vec3 L,vec3 U,vec2 s,float f){float d=dot(r,L);if(d<=0.)return 0.;U=normalize(U-L*dot(U,L));vec3 X=cross(U,L);',
    ' vec2 q=vec2(dot(r,X),dot(r,U))/d;vec2 e=abs(q)-s;return 1.-smoothstep(-f,f,max(e.x,e.y));}',
    'vec3 env(vec3 r,float g){',
    ' vec3 c=mix(vec3(.012,.012,.015),vec3(.085,.087,.096),smoothstep(-.7,.4,r.y));',
    ' c+=vec3(.16,.165,.18)*exp(-pow((r.y-.04)*6./g,2.));',
    ' c+=vec3(3.0,3.0,3.1)*box(r,normalize(vec3(-.18,1.,.32)),vec3(0.,0.,-1.),vec2(.95,.38),.10*g);',
    ' c+=vec3(2.4,2.4,2.5)*box(r,normalize(vec3(-1.,.12,.25)),vec3(0.,1.,0.),vec2(.06,1.1),.05*g);',
    ' c+=vec3(1.5,1.56,1.7)*box(r,normalize(vec3(1.,.02,-.12)),vec3(0.,1.,0.),vec2(.045,.95),.04*g);',
    ' c+=vec3(1.1,1.1,1.15)*box(r,normalize(vec3(.25,.35,-1.)),vec3(0.,1.,0.),vec2(.7,.12),.08*g);',
    ' return c;}',
    'vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}',
    'void main(){vec3 N=normalize(vN);vec3 V=normalize(cam-vW);if(dot(N,V)<0.)N=-N;vec3 R=reflect(-V,N);',
    ' float nv=clamp(dot(N,V),0.,1.);vec3 F0=vec3(.84,.85,.88);vec3 F=F0+(1.-F0)*pow(1.-nv,5.);',
    ' vec3 col=(env(R,1.)*.72+env(normalize(R+N*.35),4.)*.28)*F;',
    ' col+=vec3(.012,.012,.014)*(.5+.5*N.y);',
    ' col=aces(col*1.05);gl_FragColor=vec4(pow(col,vec3(1./2.2)),1.);}'
  ].join('\n');
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
  var prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  function buf(loc, data) {
    var bo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bo); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    var l = gl.getAttribLocation(prog, loc); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 0, 0);
  }
  buf('p', pos); buf('n', nor);
  var ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  var uM = gl.getUniformLocation(prog, 'M'), uVP = gl.getUniformLocation(prog, 'VP'), uCam = gl.getUniformLocation(prog, 'cam');
  var itype = idx instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;
  gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);

  /* ---------- camera ---------- */
  var CAMZ = 6.4, FOV = 30 * Math.PI / 180;
  gl.uniform3f(uCam, 0, 0, CAMZ);
  function setVP(asp) {
    var f = 1 / Math.tan(FOV / 2), n = 0.1, fa = 50;
    // projection * view (view = translate(0,0,-CAMZ))
    var pm = [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (fa + n) / (n - fa), -1, 0, 0, 2 * fa * n / (n - fa), 0];
    pm[14] += pm[10] * -CAMZ; pm[15] += pm[11] * -CAMZ;
    gl.uniformMatrix4fv(uVP, false, new Float32Array(pm));
  }
  function model(rx, ry, rz, s) {
    var cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry), cz = Math.cos(rz), sz = Math.sin(rz);
    // R = Rx * Ry * Rz (column-major)
    var m00 = cy * cz, m01 = -cy * sz, m02 = sy;
    var m10 = sx * sy * cz + cx * sz, m11 = -sx * sy * sz + cx * cz, m12 = -sx * cy;
    var m20 = -cx * sy * cz + sx * sz, m21 = cx * sy * sz + sx * cz, m22 = cx * cy;
    return new Float32Array([m00 * s, m10 * s, m20 * s, 0, m01 * s, m11 * s, m21 * s, 0, m02 * s, m12 * s, m22 * s, 0, 0, 0, 0, 1]);
  }

  /* ---------- sizing ---------- */
  var W = 0, H = 0, quality = 1;
  function resize() {
    var r = canvas.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, small ? 1.75 : 2) * quality;
    var w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d));
    if (w === W && h === H) return;
    W = canvas.width = w; H = canvas.height = h; gl.viewport(0, 0, w, h); setVP(w / h);
  }

  /* ---------- motion ---------- */
  var tx = 0, ty = 0, px = 0, py = 0, sc = 0, t0 = performance.now(), last = t0, acc = 0;
  if (!reduce && window.matchMedia && matchMedia('(pointer:fine)').matches) {
    addEventListener('pointermove', function (e) { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  }
  function draw(now) {
    resize();
    var dt = Math.min(0.05, (now - last) / 1000); last = now; acc += dt;
    px += (tx - px) * Math.min(1, dt * 2.2); py += (ty - py) * Math.min(1, dt * 2.2);
    sc += ((window.scrollY || 0) - sc) * Math.min(1, dt * 4);
    var intro = reduce ? 1 : Math.min(1, (now - t0) / 1600), e = 1 - Math.pow(1 - intro, 3);
    var ry = acc * 0.16 + px * 0.42 + sc * 0.0016 + (1 - e) * -0.9;
    var rx = 0.38 + Math.sin(acc * 0.23) * 0.1 + py * 0.26;
    var rz = acc * 0.045 + 0.2;
    gl.uniformMatrix4fv(uM, false, model(rx, ry, rz, 0.8 * (0.9 + 0.1 * e)));
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, idx.length, itype, 0);
  }

  var running = false, visible = true, raf = 0;
  // Frame-rate guard: if frames are slow, render fewer pixels; if still slow, hold a still frame.
  // Frame-rate guard. 30 fps (iPhone Low Power Mode, Android battery saver, 30 Hz screens) is fine;
  // only a device that can't reach ~20 fps renders fewer pixels, and below ~12 fps it holds a still frame.
  var times = [], prev = 0, held = false, warm = 40;
  function guard(now) {
    if (prev && warm-- <= 0) times.push(now - prev);
    prev = now;
    if (times.length < 60) return;
    var med = times.sort(function (x, y) { return x - y; })[30]; times = [];
    if (med > 50 && quality > 0.6) { quality = 0.6; W = 0; }
    else if (med > 85) { held = true; stop(); }
  }
  function loop(now) { if (!running) return; draw(now); guard(now); raf = requestAnimationFrame(loop); }
  function start() { if (running || reduce || held) return; running = true; prev = 0; times = []; warm = 20; last = performance.now(); raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  function shown() { stage.classList.add('gl-on'); }

  if (reduce || capture) {
    acc = capture ? 0 : 1.6; t0 = capture ? performance.now() : -1e9; draw(t0 > 0 ? t0 : performance.now()); shown();
    addEventListener('resize', function () { W = 0; draw(performance.now()); });
    window.__knotReady = true;
    return;
  }
  draw(performance.now()); requestAnimationFrame(shown);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; visible && !document.hidden ? start() : stop(); }, { rootMargin: '80px' }).observe(stage);
  } else start();
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : visible && start(); });
  canvas.addEventListener('webglcontextlost', function (ev) { ev.preventDefault(); stop(); stage.classList.remove('gl-on'); });
})();
