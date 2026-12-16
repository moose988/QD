/* QD "Book a free call" popup for pages other than the homepage.
   Same form, same /api/book endpoint and the same i18n keys as the homepage modal,
   so the visitor stays on the page they are reading.
   Any link to "/?book=1" (optionally "&topic=<slug>") opens it in place.
   Load before i18n.js so the injected labels are translated with the rest of the page. */
(function () {
  'use strict';
  if (document.getElementById('bookModal')) return; // homepage has its own

  var OPTS = [
    ['Website development', 'book.opt.web', 'A new website'],
    ['Digital invitations', 'book.opt.invite', 'Digital invitations'],
    ['QD Photo Bucket', 'book.opt.photobucket', 'QD Photo Bucket'],
    ['AI chatbot & automation', 'book.opt.ai', 'AI chatbot & automation'],
    ['Online booking system', 'book.opt.booking', 'Online booking system'],
    ['NFC solutions', 'book.opt.nfc', 'NFC solutions (menus, business cards)'],
    ['Business dashboard & systems', 'book.opt.dash', 'Business dashboard & systems'],
    ['Not sure yet', 'book.opt.unsure', 'Not sure yet — I\'d like advice']
  ];
  /* a page can list services to show first: <body data-book-first="Digital invitations|QD Photo Bucket"> */
  var first = (document.body.getAttribute('data-book-first') || '').split('|').filter(Boolean);
  if (first.length) OPTS.sort(function (a, b) {
    var ia = first.indexOf(a[0]), ib = first.indexOf(b[0]);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var css = '' +
    '.qdbk{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:20px;background:rgba(0,0,0,.66);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s}' +
    '.qdbk.open{opacity:1;visibility:visible}' +
    '.qdbk-m{position:relative;width:min(520px,100%);max-height:calc(100svh - 40px);overflow:auto;padding:30px 28px 26px;border-radius:22px;border:1px solid rgba(255,255,255,.12);background:linear-gradient(180deg,#17171d,#0e0e11);box-shadow:0 40px 100px rgba(0,0,0,.6);color:#f4f4f6;font-family:Inter,system-ui,sans-serif;transform:translateY(14px) scale(.98);transition:transform .3s cubic-bezier(.2,.8,.2,1);text-align:start}' +
    '.qdbk.open .qdbk-m{transform:none}' +
    '.qdbk-m h3{margin:0;font:700 1.6rem/1.15 "Space Grotesk",Inter,sans-serif;letter-spacing:-.02em;padding-inline-end:48px}' +
    '.qdbk-sub{margin:8px 0 20px;color:#a3a3ad;font-size:14.5px;line-height:1.55}' +
    '.qdbk-x{position:absolute;top:14px;inset-inline-end:14px;width:44px;height:44px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:none;color:#f4f4f6;cursor:pointer;font-size:15px}' +
    '.qdbk-m label{display:block;margin:14px 0 6px;color:#d6d6dc;font-size:13.5px;font-weight:500}' +
    '.qdbk-m *{box-sizing:border-box}' +
    '.qdbk-row>div{min-width:0}' +
    '.qdbk-m input[type=date],.qdbk-m input[type=time]{-webkit-appearance:none;appearance:none;display:block;min-width:0;max-width:100%;line-height:48px;text-align:start}' +
    '.qdbk-m input::-webkit-date-and-time-value{text-align:start;margin:0}' +
    '.qdbk-m input::-webkit-calendar-picker-indicator{opacity:.7}' +
    '.qdbk-m select{-webkit-appearance:none;appearance:none;padding-inline-end:40px;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23c9cbd2%27 stroke-width=%272%27 stroke-linecap=%27round%27%3E%3Cpath d=%27M7 10l5 5 5-5%27/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;background-size:18px}' +
    '[dir=rtl] .qdbk-m select{background-position:left 14px center}' +
    '.qdbk-m input,.qdbk-m select{box-sizing:border-box;width:100%;height:50px;padding:0 14px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background-color:rgba(255,255,255,.04);color:#f4f4f6;font:16px Inter,system-ui,sans-serif;color-scheme:dark}' +
    '.qdbk-m input:focus,.qdbk-m select:focus{outline:none;border-color:#c9cbd2;box-shadow:0 0 0 3px rgba(201,203,210,.15)}' +
    '.qdbk-m select option{background:#16161b}' +
    '.qdbk-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}' +
    '.qdbk-go{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;margin-top:22px;border:0;border-radius:999px;background:linear-gradient(135deg,#fff,#c9cbd2 55%,#8e9099);color:#0a0a0b;font:700 15px/1 Inter,sans-serif;cursor:pointer;text-decoration:none}' +
    '.qdbk-go[disabled]{opacity:.6;cursor:wait}' +
    '.qdbk-ghost{display:flex;align-items:center;justify-content:center;width:100%;min-height:50px;margin-top:18px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:#f4f4f6;font:600 15px/1 Inter,sans-serif;text-decoration:none}' +
    '.qdbk-hint{display:flex;align-items:center;gap:8px;margin-top:13px;color:#7c7c86;font-size:13px}' +
    '.qdbk-hint i{width:7px;height:7px;border-radius:50%;background:#3bd28a}' +
    '.qdbk-err{display:none;margin-top:13px;padding:12px 14px;border:1px solid rgba(255,107,107,.35);border-radius:11px;background:rgba(255,107,107,.07);color:#ffb4b4;font-size:13.5px;line-height:1.5}' +
    '.qdbk-err a{color:#fff;border-bottom:1px solid rgba(255,255,255,.4)}' +
    '.qdbk-done{display:none;text-align:center}' +
    '.qdbk-done .ic{width:60px;height:60px;margin:0 auto 16px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#fff,#c9cbd2);color:#0a0a0b;font-size:24px;box-shadow:0 0 0 10px rgba(201,203,210,.09)}' +
    'body.qdbk-open{overflow:hidden}' +
    'body.qdbk-open .qd-chat-launcher,body.qdbk-open [class*="-bar"][id$="Bar"],body.qdbk-open .ev-mbar{visibility:hidden}' +
    '@media (max-width:640px){.qdbk{place-items:end center;padding:0;-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(0,0,0,.5);transition:opacity .28s ease,visibility .28s}' +
    '.qdbk-m{width:100%;border-radius:22px 22px 0 0;padding:10px 16px calc(14px + env(safe-area-inset-bottom,0px));max-height:90svh;max-height:90dvh;border-bottom:0;transform:translate3d(0,100%,0);transition:transform .38s cubic-bezier(.2,.8,.2,1);overscroll-behavior:contain;-webkit-overflow-scrolling:touch}' +
    '.qdbk.open .qdbk-m{transform:translate3d(0,0,0)}' +
    '.qdbk-m::before{content:"";display:block;width:36px;height:4px;margin:0 auto 12px;border-radius:3px;background:rgba(255,255,255,.18)}' +
    '.qdbk-x{top:14px;width:36px;height:36px;border-radius:50%;font-size:13px}' +
    '.qdbk-m h3{font-size:1.25rem;padding-inline-end:44px}.qdbk-sub{font-size:12.5px;line-height:1.45;margin:4px 0 2px}' +
    '.qdbk-m label{margin:10px 0 4px;font-size:12.5px}' +
    '.qdbk-m input,.qdbk-m select{height:44px;border-radius:11px;padding:0 12px}' +
    '.qdbk-m select{padding-inline-end:36px;background-position:right 12px center}' +
    '[dir=rtl] .qdbk-m select{background-position:left 12px center}' +
    '.qdbk-m input[type=date],.qdbk-m input[type=time]{line-height:44px}' +
    '.qdbk-row{grid-template-columns:1fr 1fr;gap:10px}' +
    '.qdbk-go{min-height:48px;margin-top:16px;font-size:14.5px}.qdbk-hint{margin-top:10px;font-size:12px}' +
    '.qdbk-done .ic{width:52px;height:52px;margin-bottom:12px}}';

  var html = '' +
    '<div class="qdbk" id="qdBook" role="dialog" aria-modal="true" aria-labelledby="qdBookTitle">' +
    '<div class="qdbk-m">' +
    '<button type="button" class="qdbk-x" id="qdBookClose" aria-label="Close">✕</button>' +
    '<div id="qdBookForm">' +
    '<h3 id="qdBookTitle" data-i18n="book.title">Book your free call</h3>' +
    '<p class="qdbk-sub" data-i18n="book.sub">15 minutes, no obligation. Send your details and we\'ll email to confirm we received your request. Our team will contact you to arrange the call.</p>' +
    '<form id="qdBForm" novalidate>' +
    '<div class="qdbk-row"><div><label for="qdbName" data-i18n="book.name">Name</label><input id="qdbName" required autocomplete="name" placeholder="e.g. Ahmed" data-i18n-ph="book.name.ph"></div>' +
    '<div><label for="qdbPhone" data-i18n="book.phone">Phone number</label><input id="qdbPhone" type="tel" inputmode="numeric" pattern="[0-9]+" autocomplete="tel" placeholder="971501234567" minlength="7" required></div></div>' +
    '<label for="qdbEmail" data-i18n="book.email">Email</label><input id="qdbEmail" type="email" autocomplete="email" required placeholder="you@business.com">' +
    '<label for="qdbPurpose" data-i18n="book.purpose">What\'s it about?</label><select id="qdbPurpose" required>' +
    OPTS.map(function (o) { return '<option value="' + esc(o[0]) + '" data-i18n="' + o[1] + '">' + esc(o[2]) + '</option>'; }).join('') +
    '</select>' +
    '<div class="qdbk-row qdbk-row--pair"><div><label for="qdbDate" data-i18n="book.date">Preferred date</label><input id="qdbDate" type="date" required></div>' +
    '<div><label for="qdbTime" data-i18n="book.time">Preferred time</label><input id="qdbTime" type="time" required></div></div>' +
    '<button type="submit" class="qdbk-go" id="qdbSubmit" data-i18n="book.submit">Send my request →</button>' +
    '<div class="qdbk-err" id="qdbErr" role="alert"><span data-i18n="book.error">We couldn\'t send your request. Please try again shortly, or contact us on WhatsApp:</span> <a href="https://wa.me/971504611123" target="_blank" rel="noopener noreferrer">WhatsApp →</a></div>' +
    '<div class="qdbk-hint"><i></i><span data-i18n="book.hint">Free · no obligation · we\'ll contact you to arrange the call</span></div>' +
    '</form></div>' +
    '<div class="qdbk-done" id="qdBookDone"><div class="ic">✓</div><h3 style="padding:0"><span data-i18n="book.done.title">Request received</span>!</h3>' +
    '<p class="qdbk-sub" id="qdbDoneMsg"></p>' +
    '<a class="qdbk-ghost" id="qdbWa" href="https://wa.me/971504611123" target="_blank" rel="noopener noreferrer" data-i18n="contact.wa">Prefer WhatsApp? Message us →</a></div>' +
    '</div></div>';

  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var wrap = document.createElement('div'); wrap.innerHTML = html; document.body.appendChild(wrap.firstChild);

  var modal = document.getElementById('qdBook');
  var form = document.getElementById('qdBForm');
  var $ = function (id) { return document.getElementById(id); };
  var last = null, busy = false;
  function t(key, fb) { return (window.qdT && window.qdT('book.' + key)) || fb; }
  function setMinDate() {
    try {
      var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
      var v = {}; p.forEach(function (x) { if (x.type !== 'literal') v[x.type] = x.value; });
      $('qdbDate').min = v.year + '-' + v.month + '-' + v.day;
    } catch (_) {}
  }
  function setBusy(b) { var btn = $('qdbSubmit'); btn.disabled = b; btn.textContent = t(b ? 'sending' : 'submit', b ? 'Sending…' : 'Send my request →'); }
  var phone = $('qdbPhone');
  phone.addEventListener('input', function () { phone.value = phone.value.replace(/\D/g, '').slice(0, 15); });

  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function open(topic) {
    $('qdBookForm').style.display = ''; $('qdBookDone').style.display = 'none'; $('qdbErr').style.display = 'none';
    if (topic) { var sel = $('qdbPurpose'); for (var i = 0; i < sel.options.length; i++) if (slug(sel.options[i].value) === topic) { sel.selectedIndex = i; break; } }
    setMinDate(); setBusy(busy);
    last = document.activeElement;
    modal.classList.add('open'); document.body.classList.add('qdbk-open');
    if (matchMedia('(pointer:fine)').matches) setTimeout(function () { $('qdbName').focus(); }, 120);
  }
  function close() { modal.classList.remove('open'); document.body.classList.remove('qdbk-open'); if (last && last.focus) last.focus(); }
  window.qdOpenBooking = open;

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest('a[href],[data-book]'); if (!a) return;
    var topic = a.getAttribute('data-book') || '';
    if (!a.hasAttribute('data-book')) {
      var u; try { u = new URL(a.href, location.href); } catch (_) { return; }
      if (u.origin !== location.origin || u.pathname !== '/' || u.searchParams.get('book') !== '1') return;
      topic = (u.searchParams.get('topic') || '').toLowerCase();
    }
    e.preventDefault(); e.stopPropagation(); open(topic);
  }, true);
  $('qdBookClose').addEventListener('click', close);
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });

  function idemKey(d) {
    var sig = JSON.stringify([d.name, d.email.toLowerCase(), d.phone, d.purpose, d.preferredDate, d.preferredTime]);
    var mk = function () { return (crypto.randomUUID ? crypto.randomUUID() : ('qd' + Date.now().toString(36) + Math.random().toString(36).slice(2))); };
    try {
      var s = JSON.parse(sessionStorage.getItem('qd-booking-retry-v1') || 'null');
      if (s && s.signature === sig && s.key) return s.key;
      var k = mk(); sessionStorage.setItem('qd-booking-retry-v1', JSON.stringify({ signature: sig, key: k })); return k;
    } catch (_) { return mk(); }
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy || !form.reportValidity()) return;
    busy = true; setBusy(true); $('qdbErr').style.display = 'none';
    var d = { name: $('qdbName').value.trim(), email: $('qdbEmail').value.trim(), phone: phone.value || '', purpose: $('qdbPurpose').value,
      preferredDate: $('qdbDate').value, preferredTime: $('qdbTime').value, timezone: 'Asia/Dubai', source: 'website' };
    d.idempotencyKey = idemKey(d);
    var slot = [d.preferredDate, d.preferredTime].filter(Boolean).join(' at ');
    var waText = function (what) { return 'https://wa.me/971504611123?text=' + encodeURIComponent('Hi QD — I’m ' + d.name + ', ' + what + ' (' + d.purpose + ').' + (d.phone ? ' Phone: ' + d.phone + '.' : '') + (slot ? ' Preferred: ' + slot + '.' : '')); };
    fetch('/api/book', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.ok && j.emailAccepted === true; }); })
      .catch(function () { return false; })
      .then(function (ok) {
        busy = false; setBusy(false);
        if (!ok) { var err = $('qdbErr'); err.querySelector('a').href = waText('I tried to book a call but the form failed'); err.style.display = 'block'; return; }
        var tpl = (window.qdT && window.qdT('book.done.msg')) || 'We sent a confirmation to {email}. Our team will contact you to arrange the call. Your preferred date and time are preferences only, not a confirmed appointment.';
        $('qdbDoneMsg').innerHTML = tpl.replace('{email}', '<b>' + esc(d.email) + '</b>');
        $('qdbWa').href = waText('I sent a request for a call and would like to arrange it');
        $('qdBookForm').style.display = 'none'; $('qdBookDone').style.display = 'block';
        try { sessionStorage.removeItem('qd-booking-retry-v1'); } catch (_) {}
        form.reset(); setMinDate();
      });
  });
})();
