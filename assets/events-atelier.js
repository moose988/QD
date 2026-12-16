/* QD Events atelier page: intro, header, reveals, hero parallax, template rail,
   the interactive sample invitation, wax-seal tilt, Photo Bucket gate,
   workspace tabs and the mobile booking bar. No dependencies. */
(function () {
  'use strict';
  var html = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function lang() { return html.lang || 'en'; }
  function copy(key, fb) {
    try { var c = window.QD_SERVICE_PAGE_CONTENT.events; return (c[lang()] || c.en)[key] || fb; } catch (_) { return fb; }
  }

  /* intro */
  var intro = $('#atIntro');
  function endIntro() { html.classList.remove('at-intro'); if (intro) intro.classList.add('is-gone'); }
  if (html.classList.contains('at-intro')) {
    setTimeout(endIntro, 2600);
    var skip = $('#atSkip'); if (skip) skip.addEventListener('click', endIntro);
  }

  /* header state */
  var head = $('#atHead');
  function onScroll() { if (head) head.classList.toggle('is-scrolled', scrollY > 10); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* reveals */
  var rv = $$('.at-sec-head, .at-tpl, .at-ch, .at-pb-steps li, .at-steps li, .at-faq-list, .at-end-card, .at-more, .at-chat, .at-seal-copy, .at-ws-frame, .at-share-copy');
  if ('IntersectionObserver' in window) {
    rv.forEach(function (el) { el.classList.add('at-rv'); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  }

  /* hero parallax (pointer on desktop) */
  var art = $('#atHeroArt');
  if (art && matchMedia('(pointer:fine)').matches) {
    addEventListener('pointermove', function (e) {
      art.style.setProperty('--px', ((e.clientX / innerWidth) - .5).toFixed(3));
      art.style.setProperty('--py', ((e.clientY / innerHeight) - .5).toFixed(3));
    }, { passive: true });
  }

  /* template rail + filters */
  var rail = $('#atRail');
  if (rail) {
    var btns = $$('[data-rail]');
    function railState() {
      var max = rail.scrollWidth - rail.clientWidth - 4;
      var pos = Math.abs(rail.scrollLeft);
      btns.forEach(function (b) {
        var dir = +b.getAttribute('data-rail');
        b.disabled = dir < 0 ? pos <= 4 : pos >= max;
      });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var dir = +b.getAttribute('data-rail') * (html.dir === 'rtl' ? -1 : 1);
        rail.scrollBy({ left: dir * Math.min(rail.clientWidth * .8, 640), behavior: 'smooth' });
      });
    });
    rail.addEventListener('scroll', railState, { passive: true }); addEventListener('resize', railState); railState();
    $$('[data-filter]').forEach(function (f) {
      f.addEventListener('click', function () {
        var v = f.getAttribute('data-filter');
        $$('[data-filter]').forEach(function (x) { x.classList.toggle('is-on', x === f); });
        $$('.at-tpl', rail).forEach(function (c) {
          var cat = c.getAttribute('data-cat');
          c.hidden = !(v === 'all' || cat === v || cat === 'all');
        });
        rail.scrollTo({ left: 0, behavior: 'smooth' }); setTimeout(railState, 400);
      });
    });
  }

  /* interactive sample invitation (Shiraa: veil → film → living sea → details) */
  var inv = $('#atInv'), env = $('#atEnv'), sc = $('#atInvScroll'), film = $('#atFilm'), loop = $('#atLoop');
  var chs = $$('.at-ch'), filmTimer = null;
  var chRow = $('#atChs');
  function setCh(n) {
    chs.forEach(function (c) {
      var on = +c.getAttribute('data-ch') === n; c.classList.toggle('is-on', on);
      if (on && chRow && innerWidth < 980) { var li = c.parentNode; chRow.scrollTo({ left: li.offsetLeft - (chRow.clientWidth - li.offsetWidth) / 2, behavior: 'smooth' }); }
    });
  }
  function loadVid(v) { if (!v) return; var src = v.querySelector('source[data-src]'); if (src && !src.getAttribute('src')) { src.setAttribute('src', src.getAttribute('data-src')); v.load(); } }
  function playLoop() { loadVid(loop); if (loop) { var pr = loop.play(); if (pr && pr.catch) pr.catch(function () {}); } }
  function showInvitation(cb) {
    if (!inv) return;
    clearTimeout(filmTimer);
    if (film) { try { film.pause(); } catch (_) {} }
    var wasOpen = inv.getAttribute('data-state') === 'open';
    inv.setAttribute('data-state', 'open'); if (!wasOpen) setCh(2);
    playLoop();
    setTimeout(function () { if (cb) cb(); }, wasOpen ? 0 : 500);
  }
  function liftVeil() {
    if (!inv || inv.getAttribute('data-state') !== 'closed') return;
    if (!film) { showInvitation(); return; }
    loadVid(film); loadVid(loop);
    inv.setAttribute('data-state', 'film'); setCh(1);
    try { film.currentTime = 0; } catch (_) {}
    var pr = film.play();
    if (pr && pr.catch) pr.catch(function () { showInvitation(); });
    filmTimer = setTimeout(showInvitation, 14000);
  }
  if (film) { film.addEventListener('ended', function () { showInvitation(); }); film.addEventListener('error', function () { if (inv.getAttribute('data-state') === 'film') showInvitation(); }, true); }
  function closeInv() {
    if (!inv) return; clearTimeout(filmTimer);
    [film, loop].forEach(function (v) { if (v) { try { v.pause(); v.currentTime = 0; } catch (_) {} } });
    sc.scrollTop = 0; inv.setAttribute('data-state', 'closed'); setCh(1);
  }
  if (env) env.addEventListener('click', liftVeil);
  var fskip = $('#atFilmSkip'); if (fskip) fskip.addEventListener('click', function () { showInvitation(); });
  var reseal = $('#atReseal'); if (reseal) reseal.addEventListener('click', closeInv);
  chs.forEach(function (c) {
    c.addEventListener('click', function () {
      var n = +c.getAttribute('data-ch');
      if (n === 1) { closeInv(); liftVeil(); }
      else showInvitation(function () {
        var t = sc.querySelector('[data-sec="' + n + '"]');
        if (t) sc.scrollTo({ top: t.offsetTop, behavior: 'smooth' });
        setCh(n);
      });
      if (innerWidth < 980) { var ph = $('#atPhone'), r = ph && ph.getBoundingClientRect(); if (r && (r.top < 60 || r.bottom > innerHeight)) ph.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    });
  });
  if (sc) sc.addEventListener('scroll', function () {
    if (inv.getAttribute('data-state') !== 'open') return;
    var best = 2, top = sc.scrollTop + sc.clientHeight * .35;
    $$('[data-sec]', sc).forEach(function (s) { if (s.offsetTop <= top) best = +s.getAttribute('data-sec'); });
    if (sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 8) best = 6;
    setCh(best);
  }, { passive: true });
  setCh(1);
  /* pause the sea loop when the phone is off screen */
  if (loop && 'IntersectionObserver' in window) new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) { try { loop.pause(); } catch (_) {} } else if (inv.getAttribute('data-state') === 'open') playLoop();
  }).observe(inv);

  /* the sample's date: Friday 19 March 2027, 8:00 PM Dubai */
  var target = new Date('2027-03-19T20:00:00+04:00');
  function fmtDate() {
    var txt;
    try {
      var loc = { en: 'en-GB', ar: 'ar-AE', zh: 'zh-CN', ru: 'ru-RU' }[lang()] || 'en-GB';
      txt = new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Dubai' }).format(target) + ' · ' +
        new Intl.DateTimeFormat(loc === 'en-GB' ? 'en-US' : loc, { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Dubai' }).format(target);
    } catch (_) { txt = 'Friday, 19 March 2027 · 8:00 PM'; }
    ['#atInvDate', '#atInvDate2'].forEach(function (id) { var el = $(id); if (el) el.textContent = txt; });
  }
  fmtDate(); addEventListener('qd:langchange', function () { setTimeout(fmtDate, 0); });
  var cd = $('#atCd');
  function tick() {
    if (!cd) return;
    var s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    var v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
    $$('[data-cd]', cd).forEach(function (b) { var k = b.getAttribute('data-cd'); b.textContent = (v[k] < 10 ? '0' : '') + v[k]; });
  }
  tick(); setInterval(tick, 1000);

  /* sample RSVP (nothing is sent) */
  var form = $('#atRsvp');
  if (form) {
    var choice = 'yes', n = 2, out = $('#atGuestN'), guests = $('#atGuests'), done = $('#atRsvpDone');
    $$('[data-rsvp]', form).forEach(function (b) {
      b.addEventListener('click', function () {
        choice = b.getAttribute('data-rsvp');
        $$('[data-rsvp]', form).forEach(function (x) { var on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-checked', on ? 'true' : 'false'); });
        guests.classList.toggle('is-off', choice === 'no'); done.hidden = true;
      });
    });
    $$('[data-step]', form).forEach(function (b) {
      b.addEventListener('click', function () { n = Math.min(6, Math.max(1, n + +b.getAttribute('data-step'))); out.textContent = n; done.hidden = true; });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      done.textContent = choice === 'yes' ? copy('invThanks', 'Thank you, your reply is in.') : copy('invThanksNo', 'Thank you for letting us know.');
      done.hidden = false;
    });
  }

  /* wax seal tilt */
  var seal = $('#atSeal');
  if (seal) {
    var tilt = function (x, y) {
      seal.style.setProperty('--rx', (-y * 16).toFixed(2) + 'deg');
      seal.style.setProperty('--ry', (x * 18).toFixed(2) + 'deg');
      seal.style.setProperty('--sx', (50 + x * 60).toFixed(1) + '%');
      seal.style.setProperty('--sy', (40 + y * 60).toFixed(1) + '%');
    };
    seal.addEventListener('pointermove', function (e) {
      var r = seal.getBoundingClientRect(); tilt((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5);
    });
    seal.addEventListener('pointerleave', function () { tilt(0, 0); });
    if (!matchMedia('(pointer:fine)').matches) {
      var t0 = 0;
      (function loop(ts) { t0 = ts || 0; var r = seal.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) tilt(Math.sin(t0 / 1600) * .35, Math.cos(t0 / 2100) * .25); requestAnimationFrame(loop); })();
    }
  }

  /* Photo Bucket animation runs only on screen */
  var st = $('#pbkStage');
  if (st && 'IntersectionObserver' in window) {
    st.classList.add('pbk-gate');
    new IntersectionObserver(function (e) { st.classList.toggle('is-live', e[0].isIntersecting); }, { rootMargin: '80px' }).observe(st);
  }

  /* workspace tabs */
  var ws = $('#atWs');
  $$('[data-ws]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (ws) ws.setAttribute('data-view', b.getAttribute('data-ws'));
      $$('[data-ws]').forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
    });
  });

  if (innerWidth < 700) { var mb = $('[data-ws="mobile"]'); if (mb) mb.click(); }

  /* WhatsApp chat plays only on screen */
  var chat = $('#atChat');
  if (chat && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { chat.classList.toggle('is-play', e[0].isIntersecting); }, { threshold: .25 }).observe(chat);
  else if (chat) chat.classList.add('is-play');

  /* mobile bar: after the hero, hidden at the closing card */
  var bar = $('#atBar'), hero = $('.at-hero'), end = $('#event-contact');
  if (bar && 'IntersectionObserver' in window) {
    var heroOut = false, endIn = false, expIn = false;
    var upd = function () { bar.classList.toggle('is-on', heroOut && !endIn && !expIn); };
    var exp = $('#atPhone');
    if (exp) new IntersectionObserver(function (e) { expIn = e[0].isIntersecting; upd(); }, { threshold: .15 }).observe(exp);
    new IntersectionObserver(function (e) { heroOut = !e[0].isIntersecting; upd(); }).observe(hero);
    new IntersectionObserver(function (e) { endIn = e[0].isIntersecting; upd(); }).observe(end);
  }
})();
