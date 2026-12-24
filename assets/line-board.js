/* The Line Board: one sample afternoon, seen from three seats.
   Every number is worked out from the same small state; nothing is sent anywhere. */
(function () {
  'use strict';
  var html = document.documentElement, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function L() { var l = html.lang; return ['en', 'ar', 'zh', 'ru'].indexOf(l) < 0 ? 'en' : l; }
  function U() { return window.QD_SERVICE_PAGE_CONTENT.lineboard[L()].demo; }
  function pick(a) { return a[{ en: 0, ar: 1, zh: 2, ru: 3 }[L()]] || a[0]; }
  function wide() { return innerWidth >= 1024; }

  /* ── the sample day ── */
  var PPL = { F: ['Faisal', 'فيصل', 'Faisal', 'Фейсал'], R: ['Ravi', 'رافي', 'Ravi', 'Рави'], S: ['Samir', 'سمير', 'Samir', 'Самир'] };
  var CAKE = ['Birthday cake', 'كيكة عيد ميلاد', '生日蛋糕', 'Торт на день рождения'], TRAY = ['Kunafa tray', 'صينية كنافة', '库纳法甜点盘', 'Поднос кунафы'], DATE = ['Date cake', 'كيكة تمر', '椰枣蛋糕', 'Финиковый торт'];
  var ORD = [
    [1031, ['Luqaimat box', 'صندوق لقيمات', '鲁盖马特礼盒', 'Лукаймат, коробка'], ['Deira', 'ديرة', 'Deira', 'Дейра'], 4, 'S'],
    [1032, DATE, ['Al Nahda 2', 'النهدة 2', 'Al Nahda 2', 'Аль-Нахда 2'], 4, 'F'],
    [1033, TRAY, ['Jumeirah 3', 'جميرا 3', 'Jumeirah 3', 'Джумейра 3'], 3, 'F'],
    [1034, ['Cupcakes, box of 12', 'كب كيك، 12 قطعة', '纸杯蛋糕 12 个', 'Капкейки, 12 шт.'], ['JLT', 'أبراج بحيرات جميرا', 'JLT', 'JLT'], 2],
    [1035, ['Saffron milk cake', 'كيكة حليب بالزعفران', '藏红花牛奶蛋糕', 'Молочный торт с шафраном'], ['Mirdif', 'مردف', 'Mirdif', 'Мирдиф'], 2],
    [1036, ['Chocolate cake', 'كيكة شوكولاتة', '巧克力蛋糕', 'Шоколадный торт'], ['Business Bay', 'الخليج التجاري', 'Business Bay', 'Бизнес-Бэй'], 2],
    [1037, CAKE, ['Al Barsha 1', 'البرشاء 1', 'Al Barsha 1', 'Аль-Барша 1'], 2],
    [1038, ['Pistachio rolls', 'لفائف فستق', '开心果卷', 'Фисташковые рулеты'], ['Al Quoz 4', 'القوز 4', 'Al Quoz 4', 'Аль-Куоз 4'], 1],
    [1039, DATE, ['Umm Suqeim 2', 'أم سقيم 2', 'Umm Suqeim 2', 'Умм-Сукейм 2'], 1],
    [1040, ['Cupcakes, box of 6', 'كب كيك، 6 قطع', '纸杯蛋糕 6 个', 'Капкейки, 6 шт.'], ['Dubai Hills', 'دبي هيلز', 'Dubai Hills', 'Дубай-Хиллс'], 1],
    [1041, TRAY, ['Al Warqa 1', 'الورقاء 1', 'Al Warqa 1', 'Аль-Варка 1'], 0],
    [1042, CAKE, ['Al Safa 2', 'الصفا 2', 'Al Safa 2', 'Аль-Сафа 2'], 0]];
  var CONS = ['Custom cake consultation', 'استشارة كيك حسب الطلب', '定制蛋糕咨询', 'Консультация по торту'];
  function tasting(n) { return ['Cake tasting, ' + n + ' people', n === 2 ? 'تذوّق الكيك، شخصان' : 'تذوّق الكيك، ' + n + ' أشخاص', '蛋糕试吃，' + n + ' 人', 'Дегустация, ' + n + ' чел.']; }
  var BKS = [
    [600, ['Omar S.', 'عمر س.', 'Omar S.', 'Омар С.'], CONS, 1], [690, ['Priya N.', 'بريا ن.', 'Priya N.', 'Прия Н.'], tasting(3), 1], [780, ['Aisha M.', 'عائشة م.', 'Aisha M.', 'Айша М.'], CONS, 1],
    [900, ['Khalid R.', 'خالد ر.', 'Khalid R.', 'Халид Р.'], tasting(4), 1], [990, ['Hessa A.', 'حصة أ.', 'Hessa A.', 'Хесса А.'], tasting(2), 0], [1080, ['Mariam K.', 'مريم ك.', 'Mariam K.', 'Мариам К.'], CONS, 0]];

  var stage = $('#lbStage'), S;
  function reset() { S = { t: 942, bk: null, out: null, drv: null, del: null, msg: 'm0', seat: 'o' }; }
  function time(m) { var h = Math.floor(m / 60), n = ('0' + m % 60).slice(-2), l = L(); if (l === 'zh' || l === 'ru') return h + ':' + n; return ((h + 11) % 12 + 1) + ':' + n + (l === 'ar' ? (h < 12 ? '\u00a0ص' : '\u00a0م') : (h < 12 ? '\u00a0AM' : '\u00a0PM')); }
  function esc(s) { return String(s).replace(/&/g, '&amp;'); }
  function iso(s) { return esc(s).replace(/#\d{4}/g, '<bdi dir="ltr">$&</bdi>'); }
  function f(s, o) { return iso(s.replace(/\{(\w)\}/g, function (x, k) { return o[k]; })); }
  function name(k) { return pick(PPL[k]); }
  function who() { return S.drv || 'R'; }
  function stageOf(o) { return o[0] !== 1037 ? o[3] : S.del ? 4 : S.out ? 3 : 2; }
  function driverOf(o) { return o[0] === 1037 ? S.drv : o[4]; }
  function sums() {
    var c = [0, 0, 0, 0, 0], away = {}, lost = 0; ORD.forEach(function (o) { var s = stageOf(o); c[s]++; if (s === 3) { if (driverOf(o)) away[driverOf(o)] = 1; else lost++; } });
    var ok = BKS.filter(function (b, i) { return b[3] || (i === 4 && S.bk); }).length, a = Object.keys(away).length;
    return { c: c, ok: ok, w: 6 - ok, away: away, a: a, need: 6 - ok + lost };
  }

  /* ── drawing the three seats ── */
  function build() {
    var u = U(), st = function (i) { return '<li><button type="button" class="o-st" data-sheet="s' + i + '"><i class="o-node"></i><span class="o-name">' + u.st[i] + '</span><span class="o-lamps" data-lamps="' + i + '"></span><b class="lb-n" data-n="c' + i + '"></b></button></li>'; };
    var num = function (k, label, note) { return '<button type="button" class="o-num" data-sheet="' + k + '"><span>' + label + '</span><b class="lb-n" data-n="' + k + '"></b><small data-t="' + note + '"></small></button>'; };
    $('#lbBiz').textContent = u.biz;
    $('#lbTabs').innerHTML = ['o', 'd', 'c'].map(function (k, i) { return '<button type="button" role="tab" id="lbT' + k + '" aria-controls="lbS' + k + '" data-seat="' + k + '"><span>' + u.seats[i] + '</span><i></i></button>'; }).join(''); $('#lbTabs').setAttribute('aria-label', u.seatsL);
    $('#lbSo').innerHTML = '<p class="lb-mono seat-h">' + u.seats[0] + '</p><div class="o-nums">' + num('b', u.b, 'bN') + num('o', u.o, 'oN') + num('d', u.d, 'dN') + num('n', u.n, 'nN') + '</div>' +
      '<div class="o-move"><p class="lb-mono">' + u.move + '</p><div class="o-card" id="cB"></div><div class="o-card" id="cO"></div></div>' +
      '<div class="o-line"><p class="lb-mono">' + u.o + '</p><ol>' + [0, 1, 2, 3, 4].map(st).join('') + '</ol></div>' +
      '<div class="o-lists"><div><p class="lb-mono">' + u.b + '</p><ul id="lbB"></ul></div><div><p class="lb-mono">' + u.d + '</p><ul id="lbD"></ul></div></div>';
    $('#lbSd').innerHTML = '<p class="lb-mono seat-h">' + u.seats[1] + '</p><div class="d-in" id="lbDin"></div>';
    $('#lbSc').innerHTML = '<p class="lb-mono seat-h">' + u.seats[2] + '</p><div class="c-in"><h3>' + u.hi + '</h3><div class="c-card" id="cc1"></div><div class="c-card" id="cc2"></div></div>';
    $$('[data-lamps]').forEach(function (e) { ORD.forEach(function (o) { if (stageOf(o) === +e.dataset.lamps) e.appendChild(lamp(o)); }); });
    closeSheet(true); draw(false);
  }
  function lamp(o) { var i = document.createElement('i'); i.className = 'lamp' + (o[0] === 1037 ? ' lamp--me' : ''); i.dataset.o = o[0]; return i; }

  function ring(e, wait) { if (!e) return; e.classList.remove('is-new'); void e.offsetWidth; e.style.setProperty('--w', (wait || 0) + 'ms'); e.classList.add('is-new'); }
  function put(e, h, anim, wait) { if (!e || e._h === h) return false; e._h = h; e.innerHTML = h; if (anim) ring(e, wait); return true; }
  function setNum(k, v, anim) {
    var e = $('[data-n="' + k + '"]'); if (!e || e._v === v) return; var old = e._v; e._v = v;
    e.innerHTML = '<span>' + v + '</span>'; if (!anim || old == null) return;
    var o = document.createElement('span'); o.className = 'old'; o.textContent = old; o.setAttribute('aria-hidden', 'true'); e.appendChild(o);
    var b = e.closest('.o-num'); if (b) ring(b, 0);
  }
  function row(l1, l2, st, on, extra) { return '<li><div><b>' + l1 + '</b><span>' + l2 + '</span></div><em class="' + (on || '') + '">' + st + '</em>' + (extra || '') + '</li>'; }
  function rowsB() { var u = U(); return BKS.map(function (b, i) { var ok = b[3] || (i === 4 && S.bk); return row('<bdi>' + time(b[0]) + '</bdi> ' + pick(b[1]), pick(b[2]), ok ? u.ok : u.wait, ok ? 'is-on' : 'is-wait'); }).join(''); }
  function rowsD() { var u = U(), a = sums().away; return ['F', 'R', 'S'].map(function (k) { return row(name(k), a[k] ? '<bdi dir="ltr">#' + (k === 'F' ? 1033 : 1037) + '</bdi>' : '', a[k] ? u.busy : u.free, a[k] ? 'is-go' : 'is-free'); }).join(''); }
  function rowsO(n) { var u = U(); return ORD.filter(function (o) { return n == null || stageOf(o) === n; }).map(function (o) { var d = driverOf(o), s = stageOf(o); return row('<bdi dir="ltr">#' + o[0] + '</bdi> ' + pick(o[1]), pick(o[2]) + (d ? ' · ' + name(d) : s === 3 ? ' · ' + u.noDrv : ''), n == null ? u.st[s] : '', ''); }).join(''); }
  function btn(act, label, cls) { return '<button type="button" class="lb-btn ' + (cls || '') + '" data-act="' + act + '">' + label + '</button>'; }

  function draw(anim) {
    var u = U(), x = sums(), d = name(who()), T = time(S.t);
    put($('#lbClock'), '<bdi>' + T + '</bdi>', anim);
    setNum('b', 6, anim); setNum('o', 12, anim); setNum('d', 3, anim); setNum('n', x.need, anim); x.c.forEach(function (n, i) { setNum('c' + i, n, anim); });
    var notes = { bN: [x.ok, x.w], oN: [x.c[4]], dN: [x.a, 3 - x.a], nN: [] };
    $$('[data-t]').forEach(function (e) { var n = notes[e.dataset.t], h = f(u[e.dataset.t], { a: n[0], b: n[1] }); if (e._h !== h) { var had = e._h; e._h = h; e.innerHTML = h; if (anim && had) ring(e.closest('.o-num'), 0); } });
    /* owner: the two jobs */
    put($('#cB'), '<div><b><bdi>' + time(990) + '</bdi> ' + pick(BKS[4][1]) + '</b><span>' + (S.bk ? f(u.okAt, { t: time(S.bk) }) : pick(BKS[4][2])) + '</span></div>' + (S.bk ? tick() : btn('bk', u.bA)), anim);
    var o = ORD[6], act = S.del ? tick() : S.drv ? btn('seeD', f(u.openD, { d: d }), 'lb-btn--line') : S.out ? btn('pick', u.bC) : btn('out', u.bB);
    put($('#cO'), '<div><b><bdi dir="ltr">#1037</bdi> ' + pick(o[1]) + '</b><span>' + (S.del ? f(u.delAt, { t: time(S.del) }) : S.drv ? f(u.waitD, { d: d }) : S.out ? u.noD : u.ready) + '</span></div>' + act, anim);
    $('#cB').classList.toggle('is-done', !!S.bk); $('#cO').classList.toggle('is-done', !!S.del);
    put($('#lbB'), rowsB()); put($('#lbD'), rowsD());
    moveLamp(anim);
    /* driver */
    var dh = '<p class="d-who">' + f(u.dHi, { d: d }) + '</p>';
    if (S.del) dh += '<div class="d-big">' + tick() + '<strong>' + f(u.dDone, { t: time(S.del) }) + '</strong><span>' + u.dDoneP + '</span></div>';
    else if (S.drv) dh += '<div class="d-job"><p class="lb-mono">' + u.dNew + '</p><strong><bdi dir="ltr">#1037</bdi></strong><b>' + pick(o[1]) + '</b><div class="d-way"><span>' + u.biz + '</span><span>' + pick(o[2]) + ' · ' + pick(BKS[4][1]) + '</span></div>' + btn('del', u.bD, 'lb-btn--go') + '</div>';
    else dh += '<div class="d-big"><i class="d-dot"></i><strong>' + u.dFree + '</strong><span>' + u.dFreeP + '</span></div>';
    var cd = put($('#lbDin'), dh, anim, 150);
    /* customer */
    var c1 = put($('#cc1'), '<b>' + u.taste + '</b><span>' + f(u.tasteP, { t: time(990) }) + '</span><p class="' + (S.bk ? 'is-ok' : '') + '"><i></i>' + (S.bk ? f(u.cC, { t: time(990) }) : u.cW) + '</p>', anim, 300);
    var now = S.del ? 4 : S.out ? 3 : 2, at = [time(662), time(675), S.out ? time(870) : f(u.since, { t: time(870) }), S.out ? time(S.out) : '', S.del ? time(S.del) : ''];
    var c2 = put($('#cc2'), '<b>' + iso(u.ord) + '</b><span>' + pick(o[1]) + '</span><ol class="c-line">' + u.st.map(function (s, i) { return '<li class="' + (i < now || S.del ? 'is-past' : i === now ? 'is-now' : '') + '"><i></i><span>' + s + '</span><time>' + at[i] + '</time></li>'; }).join('') + '</ol><p class="c-note">' + (S.del ? f(u.cE, { t: time(S.del) }) : S.drv ? f(u.cD, { d: d, t: time(985) }) : S.out ? u.cO : u.cP) + '</p>', anim, 300);
    if (anim && wide() && (c1 || c2)) $('#lbSc').scrollTo({ top: c2 ? 999 : 0, behavior: 'smooth' });
    if (anim) { if (cd) $('#lbTd').classList.add('has-new'); if (c1 || c2) $('#lbTc').classList.add('has-new'); }
    dock(anim); seat(S.seat, true);
  }
  function tick() { return '<svg class="lb-tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>'; }

  function moveLamp(anim) {
    var l = $('.lamp--me'); if (!l) return; var to = $('[data-lamps="' + stageOf(ORD[6]) + '"]');
    l.classList.toggle('has-d', !!S.drv);
    if (l.parentNode === to) return; var a = l.getBoundingClientRect(); to.appendChild(l); if (!anim || !l.animate) return;
    var b = l.getBoundingClientRect(); if (!b.width) return;
    l.animate([{ transform: 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px)' }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.5,0,.15,1)' }); ring(l, 350);
  }

  function done() { return S.bk && S.del; }
  function dock(anim) {
    var u = U(), k = done() ? 'end' : S.msg, d = name(who()), steps = [S.bk, S.out, S.drv, S.del].map(function (v) { return '<i class="' + (v ? 'on' : '') + '"></i>'; }).join('');
    var go = '';
    if (k === 'end') go = '<a class="lb-btn" href="/?book=1&amp;topic=business-dashboard-systems">' + u.book + '</a>' + btn('again', u.again, 'lb-btn--line');
    else if (!wide()) { if (S.seat !== 'o') go = btn('seeO', u.openO, 'lb-btn--line'); else if (k === 'm1' || k === 'm2') go = btn('seeC', u.openC, 'lb-btn--line'); else if (k === 'm3') go = btn('seeC', u.openC, 'lb-btn--line'); }
    var e = $('#lbDock'); e.classList.toggle('is-end', k === 'end');
    if (put(e, '<span class="dk-s" aria-hidden="true">' + steps + '</span><p>' + f(u[k], { d: d, t: S.del ? time(S.del) : '' }) + '</p>' + (go ? '<div class="dk-b">' + go + '</div>' : ''), false) && anim) { e.classList.remove('is-in'); void e.offsetWidth; e.classList.add('is-in'); $('#lbLive').textContent = $('p', e).textContent; }
  }
  function seat(k, quiet) {
    S.seat = k; stage.dataset.seat = k;
    $$('[data-seat]', $('#lbTabs')).forEach(function (b) { var on = b.dataset.seat === k; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on) b.classList.remove('has-new'); });
    if (!quiet) { closeSheet(); $('#lbS' + k).scrollTop = 0; dock(false); }
  }

  /* ── lists and the driver picker, on one sliding sheet ── */
  var sh = $('#lbSheet'), back = null;
  function openSheet(title, body, from) { back = from; $('#lbShT').innerHTML = iso(title); $('#lbShB').innerHTML = body; $('#lbShB').scrollTop = 0; sh.hidden = false; void sh.offsetWidth; sh.classList.add('is-open'); $('#lbShX').setAttribute('aria-label', U().close); $('#lbShX').focus({ preventScroll: true }); }
  function closeSheet(now) { if (sh.hidden) return; sh.classList.remove('is-open'); if (now) sh.hidden = true; else setTimeout(function () { if (!sh.classList.contains('is-open')) sh.hidden = true; }, 260); if (back && back.isConnected) back.focus({ preventScroll: true }); back = null; }
  function list(k, from) {
    var u = U(), t, b;
    if (k === 'b') { t = u.b; b = rowsB(); if (!S.bk) b += '<li class="sh-tip">' + u.try1 + '</li>'; } else if (k === 'o') { t = u.o; b = rowsO(); } else if (k === 'd') { t = u.d; b = rowsD(); }
    else if (k === 'n') { t = u.n; b = BKS.map(function (x, i) { return x[3] || (i === 4 && S.bk) ? '' : row('<bdi>' + time(x[0]) + '</bdi> ' + pick(x[1]), pick(x[2]), u.wait, 'is-wait'); }).join('') + (S.out && !S.drv ? row('<bdi dir="ltr">#1037</bdi> ' + pick(ORD[6][1]), pick(ORD[6][2]), u.noD, 'is-wait') : ''); }
    else { t = u.st[+k[1]]; b = rowsO(+k[1]); }
    openSheet(t, '<ul class="sh-l">' + b + '</ul>', from);
  }
  function picker(from) { var u = U(); openSheet(u.pickD, '<div class="sh-p">' + ['R', 'S', 'F'].map(function (k) { return '<button type="button" data-drv="' + k + '"' + (k === 'F' ? ' disabled' : '') + '><b>' + name(k) + '</b><em class="' + (k === 'F' ? 'is-go' : 'is-free') + '">' + (k === 'F' ? u.busy : u.free) + '</em></button>'; }).join('') + '</div>', from); }

  function act(k, el) {
    if (k === 'bk' && !S.bk) { S.t += 2; S.bk = S.t; S.msg = S.del ? 'end' : 'm1'; }
    else if (k === 'out' && !S.out) { S.t += 3; S.out = S.t; S.msg = 'm2'; }
    else if (k === 'del' && S.drv && !S.del) { S.t += 33; S.del = S.t; S.msg = S.bk ? 'end' : 'm4'; }
    else if (k === 'pick') return picker(el);
    else if (k === 'seeD') { if (wide()) { ring($('#lbDin'), 0); return; } return seat('d'); } else if (k === 'seeC') return seat('c'); else if (k === 'seeO') { if (S.del && !S.bk) S.msg = 'mL'; return seat('o'); }
    else if (k === 'again') { reset(); build(); seat('o'); return; } else return;
    closeSheet(); draw(true); var c = el.closest && el.closest('#cB') ? $('#cB') : k === 'del' ? $('#lbDin') : $('#cO'); var n = $('button', c); if (n) n.focus({ preventScroll: true });
  }
  stage.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.act) act(b.dataset.act, b); else if (b.dataset.drv) { S.t += 1; S.drv = b.dataset.drv; S.msg = 'm3'; back = null; closeSheet(); draw(true); }
    else if (b.dataset.sheet) list(b.dataset.sheet, b); else if (b.dataset.seat) seat(b.dataset.seat);
  });
  $('#lbShX').addEventListener('click', function () { closeSheet(); }); $('.sh-dim', sh).addEventListener('click', function () { closeSheet(); });
  stage.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSheet(); if (e.target.getAttribute('role') !== 'tab') return;
    var k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return; if (html.dir === 'rtl') k = -k; var a = ['o', 'd', 'c'], n = a[(a.indexOf(S.seat) + k + 3) % 3]; seat(n); $('#lbT' + n).focus();
  });
  var was = wide(); addEventListener('resize', function () { if (wide() !== was) { was = wide(); closeSheet(true); seat('o'); } });
  $('#lbTry').addEventListener('click', function (e) { e.preventDefault(); var t = wide() ? $('#try') : stage; scrollTo({ top: t.getBoundingClientRect().top + scrollY - (wide() ? 72 : 64), behavior: 'smooth' }); });

  reset(); build();

  /* ── before and after, on phones ── */
  $$('[data-ba]').forEach(function (b) { b.addEventListener('click', function () { $('#lbBA').dataset.show = b.dataset.ba; $$('[data-ba]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }); });
  /* one question open at a time */
  $$('.lb-faq details').forEach(function (d, i, all) { d.addEventListener('toggle', function () { if (d.open) all.forEach(function (o) { if (o !== d) o.open = false; }); }); });

  function zh() { if (html.lang !== 'zh' || $('#lbZh')) return; var l = document.createElement('link'); l.id = 'lbZh'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap'; document.head.appendChild(l); }
  zh(); var last = L();
  addEventListener('qd:langchange', function () { if (L() !== last) { last = L(); build(); } zh(); });

  /* the site's own chat panel, fetched only when asked for from the footer */
  var chat = $('#lbChat'), chatOn = false;
  function openChat() { var b = $('.qd-chat-launcher'); if (b) b.click(); }
  if (chat) chat.addEventListener('click', function (e) {
    e.preventDefault(); if (chatOn) return openChat(); chatOn = true;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/chatbot/chatbot.css?v=7'; document.head.appendChild(l);
    var k = document.createElement('script'); k.src = '/chatbot/chatbot.js?v=2'; k.onload = function () { setTimeout(openChat, 150); }; k.onerror = function () { location.href = chat.href; }; document.body.appendChild(k);
  });

  /* ── opening, reveals, bar ── */
  function endIntro() { html.classList.remove('lb-intro'); }
  if (html.classList.contains('lb-intro')) { setTimeout(endIntro, 4000); $('#lbSkip').addEventListener('click', endIntro); addEventListener('keydown', function (e) { if (e.key === 'Escape') endIntro(); }); }
  if ('IntersectionObserver' in window) {
    html.classList.add('lb-js');
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    $$('.lb-rv:not(.end-l)').forEach(function (x) { io.observe(x); });
    /* the closing lines wait off-screen, so watch their section instead */
    var end = $('#service-contact'); new IntersectionObserver(function (e, o) { if (e[e.length - 1].isIntersecting) { $('.end-l').classList.add('is-in'); o.disconnect(); } }, { threshold: .15 }).observe(end);
    var bar = $('#lbBar'); new IntersectionObserver(function (e) { bar.classList.toggle('is-off', e[e.length - 1].isIntersecting); }, { threshold: .3 }).observe($('#service-contact'));
  }
})();
