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
    setTimeout(endIntro, 3150);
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

  /* the real Shiraa sample, embedded. events.qdsystems.ae only allows framing on www.qdsystems.ae,
     so other hosts (previews) show the poster and open the sample in a new tab. */
  var inv = $('#atInv'), frame = $('#atFrame'), scaleBox = $('#atScale');
  var LIVE = location.hostname === 'www.qdsystems.ae';
  var sampleUrl = inv ? inv.getAttribute('data-src') : '';
  function fit() {
    if (!inv || !frame) return;
    var w = inv.clientWidth, h = inv.clientHeight, v = 390, s = w / v;
    frame.style.width = v + 'px'; frame.style.height = Math.ceil(h / s) + 'px';
    frame.style.transform = 'scale(' + s + ')';
  }
  if (inv && frame) {
    fit(); addEventListener('resize', fit);
    if (LIVE) {
      var poster = $('#atPoster'); if (poster) poster.addEventListener('click', function (e) { e.preventDefault(); });
      frame.addEventListener('load', function () { if (frame.getAttribute('src')) inv.classList.add('is-live'); });
      var startFrame = function () { if (!frame.getAttribute('src')) frame.setAttribute('src', sampleUrl); };
      if ('IntersectionObserver' in window) {
        var fio = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { startFrame(); fio.disconnect(); } }, { rootMargin: '500px' });
        fio.observe(inv);
      } else startFrame();
      var rl = $('#atReload'); if (rl) { rl.hidden = false; rl.addEventListener('click', function () { inv.classList.remove('is-live'); frame.setAttribute('src', 'about:blank'); setTimeout(function () { frame.setAttribute('src', sampleUrl); }, 60); }); }
    }
  }
  var sheet = $('#atSheet'), sheetFrame = $('#atSheetFrame'), fullBtn = $('#atFull');
  function closeSheet() { if (!sheet) return; sheet.hidden = true; document.body.classList.remove('at-sheet-open'); if (fullBtn) fullBtn.focus(); }
  if (fullBtn) fullBtn.addEventListener('click', function () {
    if (!LIVE || !sheet) { window.open(sampleUrl, '_blank', 'noopener'); return; }
    if (!sheetFrame.getAttribute('src')) sheetFrame.setAttribute('src', sampleUrl);
    sheet.hidden = false; document.body.classList.add('at-sheet-open');
    var c = $('#atSheetClose'); if (c) c.focus();
  });
  var sc2 = $('#atSheetClose'); if (sc2) sc2.addEventListener('click', closeSheet);
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheet && !sheet.hidden) closeSheet(); });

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
