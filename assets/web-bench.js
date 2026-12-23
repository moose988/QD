/* Website development page, "The Workbench": a sample site the visitor builds,
   flips to Arabic, restyles, resizes and books on. Nothing leaves the page. */
(function () {
  'use strict';
  var html = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  function plang() { var c = window.QD_SERVICE_PAGE_CONTENT.workbench; return c[html.lang] ? html.lang : 'en'; }
  function T(k) { return window.QD_SERVICE_PAGE_CONTENT.workbench[plang()][k]; }

  /* ── sample businesses (invented; always tagged "Sample") ── */
  var S = {
    cafe: { act: 'aBook', en: { name: 'Low Tide Coffee', nav: ['Menu', 'Visit', 'Book'], h: 'Coffee slow, by the water.', p: 'Specialty coffee and fresh bakes, open from 7 am.', cta: 'Book a table', it: [['Pour-over', 'Brewed by hand, one cup at a time.'], ['Karak', 'Made with real tea and cardamom.'], ['Fresh bakes', 'Out of the oven every morning.']], q: [['Pick a day', ['Today', 'Tomorrow', 'Friday']], ['Pick a time', ['9:00 am', '1:00 pm', '6:00 pm']], ['Guests', ['2', '4', '6']]], go: 'Confirm table', ok: 'Table booked for {0} at {1}, {2} guests.', f: 'Sample · Dubai' },
      ar: { name: 'قهوة الجَزْر', nav: ['القائمة', 'زورونا', 'احجز'], h: 'قهوة على مهل، قرب البحر.', p: 'قهوة مختصة ومخبوزات طازجة، نفتح من 7 صباحًا.', cta: 'احجز طاولة', it: [['قهوة مقطّرة', 'تُحضَّر يدويًا، كوبًا بعد كوب.'], ['كرك', 'بالشاي والهيل الحقيقي.'], ['مخبوزات طازجة', 'من الفرن كل صباح.']], q: [['اختر اليوم', ['اليوم', 'غدًا', 'الجمعة']], ['اختر الوقت', ['9:00 ص', '1:00 م', '6:00 م']], ['عدد الضيوف', ['2', '4', '6']]], go: 'أكّد الحجز', ok: 'تم حجز طاولة: {0}، الساعة {1}، لـ {2} ضيوف.', f: 'نموذج · دبي' } },
    salon: { act: 'aBook', en: { name: 'Lulwa Beauty House', nav: ['Services', 'Team', 'Book'], h: 'Your hour, kept for you.', p: 'Hair, nails and bridal make-up by appointment.', cta: 'Book an appointment', it: [['Hair', 'Cut, colour and blow-dry.'], ['Nails', 'Manicure and pedicure.'], ['Bridal', 'Make-up for the big day.']], q: [['Pick a service', ['Hair', 'Nails', 'Bridal']], ['Pick a day', ['Today', 'Tomorrow', 'Saturday']], ['Pick a time', ['11:00 am', '3:00 pm', '7:00 pm']]], go: 'Confirm appointment', ok: 'Appointment booked: {0}, {1} at {2}.', f: 'Sample · Dubai' },
      ar: { name: 'بيت لولوة للتجميل', nav: ['الخدمات', 'الفريق', 'احجزي'], h: 'ساعتكِ محفوظة لكِ.', p: 'شعر وأظافر ومكياج عرائس بموعد مسبق.', cta: 'احجزي موعدك', it: [['الشعر', 'قص وصبغ وتسشوار.'], ['الأظافر', 'مناكير وباديكير.'], ['العرائس', 'مكياج ليومكِ الكبير.']], q: [['اختاري الخدمة', ['الشعر', 'الأظافر', 'العرائس']], ['اختاري اليوم', ['اليوم', 'غدًا', 'السبت']], ['اختاري الوقت', ['11:00 ص', '3:00 م', '7:00 م']]], go: 'أكّدي الموعد', ok: 'تم حجز موعدكِ: {0}، {1}، الساعة {2}.', f: 'نموذج · دبي' } },
    estate: { act: 'aEnq', en: { name: 'Fanar Keys Realty', nav: ['Listings', 'Areas', 'Enquire'], h: 'Find the home that fits.', p: 'Apartments and villas to rent and buy across Dubai.', cta: 'Request a viewing', it: [['Apartments', 'Studios to three bedrooms.'], ['Villas', 'Family homes with gardens.'], ['Off-plan', 'New projects, explained simply.']], q: [['Looking to', ['Rent', 'Buy']], ['Home type', ['Apartment', 'Villa']], ['Bedrooms', ['1', '2', '3+']]], go: 'Send enquiry', ok: 'Enquiry sent: {0}, {1}, bedrooms: {2}.', f: 'Sample · Dubai' },
      ar: { name: 'مفاتيح الفنار للعقارات', nav: ['العقارات', 'المناطق', 'استفسر'], h: 'اعثر على البيت المناسب لك.', p: 'شقق وفلل للإيجار والبيع في أنحاء دبي.', cta: 'اطلب معاينة', it: [['شقق', 'من استوديو إلى ثلاث غرف.'], ['فلل', 'بيوت عائلية بحدائق.'], ['على الخريطة', 'مشاريع جديدة بشرح بسيط.']], q: [['الغرض', ['إيجار', 'شراء']], ['نوع العقار', ['شقة', 'فيلا']], ['عدد الغرف', ['1', '2', '+3']]], go: 'أرسل الاستفسار', ok: 'تم إرسال استفسارك: {0}، {1}، عدد الغرف: {2}.', f: 'نموذج · دبي' } },
    gym: { act: 'aBook', en: { name: 'Jabal Strength Studio', nav: ['Classes', 'Coaches', 'Book'], h: 'Strong starts here.', p: 'Small-group strength classes, morning and evening.', cta: 'Book a class', it: [['Strength', 'Lift well, with a coach beside you.'], ['Mobility', 'Move better, feel looser.'], ['Conditioning', 'Short, hard and done in 45 minutes.']], q: [['Pick a class', ['Strength', 'Mobility', 'Conditioning']], ['Pick a day', ['Today', 'Tomorrow', 'Sunday']], ['Pick a time', ['6:30 am', '12:30 pm', '7:30 pm']]], go: 'Book my spot', ok: 'You’re in: {0}, {1} at {2}.', f: 'Sample · Dubai' },
      ar: { name: 'استوديو جبل للياقة', nav: ['الحصص', 'المدربون', 'احجز'], h: 'القوة تبدأ من هنا.', p: 'حصص قوة لمجموعات صغيرة، صباحًا ومساءً.', cta: 'احجز حصة', it: [['القوة', 'ارفع بالشكل الصحيح ومدربك بجانبك.'], ['المرونة', 'حركة أفضل وجسم أخف.'], ['التحمّل', 'تمرين قصير وقوي في 45 دقيقة.']], q: [['اختر الحصة', ['القوة', 'المرونة', 'التحمّل']], ['اختر اليوم', ['اليوم', 'غدًا', 'الأحد']], ['اختر الوقت', ['6:30 ص', '12:30 م', '7:30 م']]], go: 'احجز مكاني', ok: 'تم حجز مكانك: {0}، {1}، الساعة {2}.', f: 'نموذج · دبي' } },
    trade: { act: 'aCall', en: { name: 'Rasif Building Supplies', nav: ['Products', 'Delivery', 'Call me'], h: 'Supplies on site, on time.', p: 'Cement, steel and tiles for contractors across the UAE.', cta: 'Request a call', it: [['Cement and blocks', 'Ordered in bulk.'], ['Steel', 'Cut to your drawings.'], ['Tiles', 'Samples on request.']], q: [['What do you need?', ['Cement', 'Steel', 'Tiles']], ['When should we call?', ['Now', 'This afternoon', 'Tomorrow morning']], ['Your phone', ['05X XXX XXXX']]], go: 'Request call', ok: 'We’ll call you about {0}. When: {1}.', f: 'Sample · UAE' },
      ar: { name: 'رصيف لمواد البناء', nav: ['المنتجات', 'التوصيل', 'اتصلوا بي'], h: 'المواد في موقعك، في موعدها.', p: 'إسمنت وحديد وبلاط للمقاولين في أنحاء الإمارات.', cta: 'اطلب اتصالًا', it: [['إسمنت وطابوق', 'بالجملة.'], ['حديد', 'يُقصّ حسب مخططاتك.'], ['بلاط', 'عينات عند الطلب.']], q: [['ماذا تحتاج؟', ['إسمنت', 'حديد', 'بلاط']], ['متى نتصل بك؟', ['الآن', 'بعد الظهر', 'صباح الغد']], ['رقمك', ['05X XXX XXXX']]], go: 'اطلب الاتصال', ok: 'سنتصل بك بخصوص {0}. الموعد: {1}.', f: 'نموذج · الإمارات' } }
  };
  var UI = { en: { tag: 'Sample', step: 'Step', none: 'Sample only. Nothing is sent.', close: 'Close', again: 'Try again', menu: 'Menu' }, ar: { tag: 'نموذج', step: 'خطوة', none: 'نموذج فقط. لا يُرسَل أي شيء.', close: 'إغلاق', again: 'جرّب مرة أخرى', menu: 'القائمة' } };
  var MARK = {
    cafe: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10.500h1.500a2.500 2.500 0 0 1 0 5H16M8 3v3M12 3v3"/>',
    salon: '<path d="M4 7h16v4H4zM6 11v8M9 11v8M12 11v8M15 11v8M18 11v8"/>',
    estate: '<circle cx="8" cy="8" r="4.500"/><path d="M11.500 11.500L20 20M16 16l2.500-2.500M18.500 18.500l2-2"/>',
    gym: '<path d="M8.500 9.500C6 11 5 13 5 15.500a4 4 0 0 0 2 4h10a4 4 0 0 0 2-4c0-2.500-1-4.500-3.500-6M8.500 9.500L8 5.500A2 2 0 0 1 10 3.500h4a2 2 0 0 1 2 2l-.5 4"/>',
    trade: '<path d="M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4M12 11v10"/>'
  };
  var PIC = {
    cafe: '<rect width="400" height="300" fill="var(--s2)"/><circle cx="292" cy="96" r="46" fill="var(--sa)"/><path d="M0 150h400v70H0z" fill="var(--s3)"/><path d="M0 168q50-10 100 0t100 0 100 0 100 0M0 188q50-10 100 0t100 0 100 0 100 0" fill="none" stroke="var(--s2)" stroke-width="4"/><path d="M0 216h400v84H0z" fill="var(--st)"/><ellipse cx="148" cy="226" rx="86" ry="12" fill="var(--sb)" opacity=".92"/><path d="M92 126h112v40a52 52 0 0 1-52 52h-8a52 52 0 0 1-52-52z" fill="var(--sb)"/><path d="M204 138h14a22 22 0 0 1 0 44h-18" fill="none" stroke="var(--sb)" stroke-width="12"/><ellipse cx="148" cy="127" rx="56" ry="10" fill="var(--sa)"/><path d="M130 104q-12-16 0-30t0-30M160 104q-12-16 0-30t0-30" fill="none" stroke="var(--sb)" stroke-width="5" stroke-linecap="round"/>',
    salon: '<rect width="400" height="300" fill="var(--s2)"/><path d="M0 238h400v62H0z" fill="var(--s3)"/><path d="M112 226V112a76 76 0 0 1 152 0v114z" fill="var(--sa)"/><path d="M124 226V114a64 64 0 0 1 128 0v112z" fill="var(--sb)"/><path d="M150 200l60-96M176 214l56-90" stroke="var(--s2)" stroke-width="7" stroke-linecap="round"/><rect x="88" y="226" width="200" height="12" rx="4" fill="var(--st)"/><rect x="270" y="190" width="15" height="36" rx="4" fill="var(--sa)"/><rect x="290" y="176" width="12" height="50" rx="4" fill="var(--st)"/><path d="M296 176c-18-22-20-40-6-58M296 176c14-18 26-26 40-24" fill="none" stroke="var(--st)" stroke-width="5" stroke-linecap="round"/><circle cx="288" cy="112" r="11" fill="var(--sb)"/><circle cx="340" cy="150" r="9" fill="var(--sa)"/><path d="M60 286v-44a20 20 0 0 1 20-20h44" fill="none" stroke="var(--st)" stroke-width="0"/>',
    estate: '<rect width="400" height="300" fill="var(--s2)"/><circle cx="78" cy="74" r="30" fill="var(--sb)"/><path d="M0 250h400v50H0z" fill="var(--s3)"/><path d="M116 250V92h196v158z" fill="var(--sb)"/><path d="M100 92h228V76H100z" fill="var(--st)"/><path d="M178 250v-74a36 36 0 0 1 72 0v74z" fill="var(--sa)"/><circle cx="238" cy="212" r="5" fill="var(--sb)"/><rect x="136" y="116" width="28" height="42" rx="14" fill="var(--s3)"/><rect x="264" y="116" width="28" height="42" rx="14" fill="var(--s3)"/><path d="M164 250h100v14H164zM152 264h124v14H152z" fill="var(--st)"/><path d="M356 250V150" stroke="var(--st)" stroke-width="9"/><path d="M356 152c-10-26-32-30-46-20 18-2 32 6 46 20zm0 0c10-26 30-30 44-20-18-2-30 6-44 20zm0 0c-22-6-36 4-40 22 12-14 26-20 40-22zm0 0c20-6 34 4 40 20-12-12-26-18-40-20zm0 0c-4-24 4-36 12-42 2 16-2 30-12 42z" fill="var(--sa)"/>',
    gym: '<rect width="400" height="300" fill="var(--s2)"/><path d="M0 232L92 104l54 70 66-104 104 122 34-36 50 76v68H0z" fill="var(--s3)"/><path d="M212 70l34 40-24-6-18 16-16-10z" fill="var(--sb)"/><path d="M0 240h400v60H0z" fill="var(--st)"/><path d="M150 146c-34 18-48 44-44 74 2 18 14 28 30 28h108c16 0 28-10 30-28 4-30-10-56-44-74z" fill="var(--sa)"/><path d="M154 156l-10-44a26 26 0 0 1 26-32h40a26 26 0 0 1 26 32l-10 44" fill="none" stroke="var(--sa)" stroke-width="20" stroke-linejoin="round"/><circle cx="190" cy="200" r="27" fill="var(--sb)"/><path d="M178 210l12-20 12 20z" fill="var(--st)"/>',
    trade: '<rect width="400" height="300" fill="var(--s2)"/><path d="M300 0v240M300 34H120M300 34h70M300 60l-60-26M300 60l50-26" stroke="var(--s3)" stroke-width="9" fill="none"/><path d="M150 34v46" stroke="var(--st)" stroke-width="4"/><path d="M0 252h400v48H0z" fill="var(--st)"/><path d="M118 80h64v48h-64z" fill="var(--sa)"/><path d="M144 80h12v48h-12z" fill="var(--sb)"/><path d="M60 176h88v64H60zM154 176h88v64h-88z" fill="var(--sb)"/><path d="M98 176h12v64H98zM192 176h12v64h-12z" fill="var(--sa)"/><path d="M50 240h204v12H50z" fill="var(--sa)"/><path d="M276 252v-34h26v34zM304 252v-52h26v52zM332 252v-34h26v34z" fill="var(--sa)"/><path d="M276 218h26v-34h-26zM332 218h26v-34h-26z" fill="var(--sb)"/>'
  };
  function render(type, lang, style, name, still) {
    var d = S[type][lang], u = UI[lang], n = esc(name || d.name), b = still ? 'span' : 'button';
    var at = still ? '' : ' type="button"';
    return '<div class="sm sm--' + style + '" lang="' + lang + '" dir="' + (lang === 'ar' ? 'rtl' : 'ltr') + '"><div class="sm-top"><svg class="sm-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + MARK[type] + '</svg><b class="sm-name" dir="auto">' + n + '</b><i class="sm-tag">' + u.tag + '</i>' +
      '<div class="sm-nav">' + d.nav.map(function (x, i) { return '<' + b + at + ' data-nav="' + i + '">' + x + '</' + b + '>'; }).join('') + '</div><' + b + at + ' class="sm-burger" aria-label="' + u.menu + '"><i></i><i></i></' + b + '></div>' +
      '<div class="sm-hero"><div class="sm-pic"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + PIC[type] + '</svg></div><div class="sm-txt"><div class="sm-h">' + d.h + '</div><div class="sm-p">' + d.p + '</div><' + b + at + ' class="sm-cta">' + d.cta + '</' + b + '></div></div>' +
      '<div class="sm-items">' + d.it.map(function (x) { return '<div><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div><div class="sm-foot"><b class="sm-name2" dir="auto">' + n + '</b><span>' + d.f + '</span></div></div>';
  }

  /* ── state ── */
  var stage = $('#wbStage'), area = $('#wbArea'), frame = $('#wbFrame'), scale = $('#wbScale'), ruler = $('#wbRuler'), read = $('#wbRead'), handle = $('#wbHandle'), flow = $('#wbFlow'), input = $('#wbName'), msg = $('#wbMsg');
  if (!stage) return;
  var wide = function () { return innerWidth >= 1024; };
  var st = { type: 'cafe', lang: plang() === 'ar' ? 'ar' : 'en', style: 'clean', name: '', w: wide() ? (innerWidth < 1280 ? 768 : 1280) : 390, built: false, step: 0, pick: [], asked: false, dragged: false };
  function nm() { return st.name || S[st.type][st.lang].name; }

  function draw() {
    scale.innerHTML = render(st.type, st.lang, st.style, st.name);
    frame.dataset.dir = st.lang === 'ar' ? 'rtl' : 'ltr';
    closeFlow(true); size(); card();
  }

  /* displayed width for a working width: phone stays readable, desktop fills the stage */
  var AW = 0, AH = 0;
  function pts() {
    var big = AW > 520;
    return big ? [[360, Math.min(320, AW)], [390, Math.min(345, AW)], [768, Math.min(560, AW * .8)], [1280, AW]] : [[360, Math.min(300, AW)], [390, Math.min(330, AW)], [768, AW], [1280, AW]];
  }
  function map(v, a, b) { var p = pts(); for (var i = 1; i < p.length; i++) if (v <= p[i][a] || i === p.length - 1) { var d = p[i][a] - p[i - 1][a]; return d ? p[i - 1][b] + (v - p[i - 1][a]) * (p[i][b] - p[i - 1][b]) / d : p[i][b]; } }
  function size() {
    AW = area.clientWidth - 30; AH = area.clientHeight;
    var pw = map(st.w, 0, 1), s = pw / st.w, ph = AH;
    if (st.w >= 1024) ph = Math.min(AH, pw * .68); else if (st.w >= 600) ph = Math.min(AH, pw * 1.25); else ph = Math.min(AH, pw * 2.05);
    frame.style.width = pw + 'px'; frame.style.height = ph + 'px';
    scale.style.width = st.w + 'px'; scale.style.height = ph / s + 'px'; scale.style.transform = 'scale(' + s + ')';
    frame.classList.toggle('is-wide', st.w >= 600); st.s = s; stage.style.setProperty('--gap', Math.max(0, (AH - ph) / 2) + 'px');
    var stepN = 100; while (stepN * s < 38) stepN *= 2;
    var r = '', side = st.lang === 'ar' ? 'right' : 'left';
    for (var i = 0; i <= st.w; i += stepN) if ((st.w - i) * s > 48 || i === 0) r += '<b style="' + side + ':' + (i * s) + 'px">' + i + '</b>';
    r += '<b class="end" style="' + side + ':' + pw + 'px">' + Math.round(st.w) + '</b>';
    ruler.style.width = pw + 'px'; ruler.style.setProperty('--t', 10 * s * (s < .5 ? 2 : 1) + 'px'); ruler.innerHTML = r; ruler.dataset.dir = side;
    var nmk = st.w === 390 ? 'phone' : st.w === 768 ? 'tablet' : st.w === 1280 ? 'desktop' : '';
    read.innerHTML = '<bdi>' + Math.round(st.w) + ' ' + T('px') + '</bdi>' + (nmk ? ' · ' + T(nmk) : '');
    handle.setAttribute('aria-valuenow', Math.round(st.w)); handle.setAttribute('aria-valuetext', read.textContent);
    $$('[data-w]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.w === st.w); });
  }

  function card() {
    var d = S[st.type][plang() === 'ar' ? 'ar' : 'en'];
    $('#msName').textContent = nm(); $('#msType').textContent = T(st.type); $('#msPages').textContent = [T('home')].concat(d.nav).join(' · '); $('#msAct').textContent = T(S[st.type].act);
    $('#wbEndName').textContent = st.built || st.name ? nm() : T('yours');
    var url = 'https://wa.me/971504611123?text=' + encodeURIComponent(T('waDemo').replace('{name}', nm()).replace('{type}', T(st.type)).replace('{languages}', T('langs')));
    $('#msSend').href = url;
    $$('[data-wa]').forEach(function (a) { a.href = st.built ? url : T('waUrl'); });
    $$('[data-type]').forEach(function (b) { b.setAttribute('aria-checked', b.dataset.type === st.type); b.tabIndex = b.dataset.type === st.type ? 0 : -1; });
    $$('[data-sl]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.sl === st.lang); });
    $$('[data-st]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.st === st.style); });
    input.placeholder = S[st.type][plang() === 'ar' ? 'ar' : 'en'].name;
  }
  function say(h) { msg.innerHTML = h || ''; }

  /* ── build ── */
  function anim(cls, ms) { frame.classList.remove('is-cut', 'is-flip', 'is-fade'); void frame.offsetWidth; frame.classList.add(cls); setTimeout(function () { frame.classList.remove(cls); }, ms); }
  function build(quiet) {
    st.built = true; stage.classList.add('is-built'); draw(); anim('is-cut', 1300);
    say(st.name ? '<span class="sr">' + esc(T('ready').replace('{name}', nm())) + '</span>' : esc(T('noName')));
    askArabic();
    if (!wide() && !quiet) { var y = stage.getBoundingClientRect().top; if (y < 56 || y > 90) scrollTo({ top: scrollY + y - 66, behavior: 'smooth' }); }
  }
  function askArabic() {
    if (!st.asked && st.lang === 'en' && /[\u0600-\u06FF]/.test(st.name)) {
      st.asked = true;
      msg.innerHTML = '<span>' + esc(T('arAsk')) + '</span><span class="wb-ask"><button type="button" data-ask="1">' + esc(T('arYes')) + '</button><button type="button" data-ask="0">' + esc(T('arNo')) + '</button></span>';
    }
  }
  msg.addEventListener('click', function (e) { var b = e.target.closest('[data-ask]'); if (!b) return; say(''); if (b.dataset.ask === '1') setLang('ar'); });
  function clean(v) { return v.replace(/[^\p{L}\p{M}\p{N} &.’'\-]/gu, '').replace(/^\s+/, '').slice(0, 28); }
  input.addEventListener('input', function (e) {
    if (e.isComposing) return;
    var v = clean(input.value); if (v !== input.value) input.value = v;
    st.name = v.trim(); var n = nm();
    $$('.sm-name,.sm-name2', scale).forEach(function (x) { x.textContent = n; }); card(); askArabic();
  });
  input.addEventListener('compositionend', function () { input.dispatchEvent(new Event('input')); });
  input.addEventListener('focus', function () { document.body.classList.add('wb-typing'); });
  input.addEventListener('blur', function () { document.body.classList.remove('wb-typing'); });
  $('#wbForm').addEventListener('submit', function (e) { e.preventDefault(); input.blur(); build(); });
  $$('[data-type]').forEach(function (b, i, all) {
    b.addEventListener('click', function () { st.type = b.dataset.type; build(true); });
    b.addEventListener('keydown', function (e) { var k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!k) return; e.preventDefault(); if (html.dir === 'rtl' && /Left|Right/.test(e.key)) k = -k; var n = all[(i + k + all.length) % all.length]; n.focus(); n.click(); });
  });
  function setLang(l) { if (st.lang === l) return; st.lang = l; draw(); anim('is-flip', 900); }
  $$('[data-sl]').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.sl); }); });
  $$('[data-st]').forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.st === 'warm') warmFonts(); st.style = b.dataset.st; draw(); anim('is-fade', 400); }); });
  $$('[data-w]').forEach(function (b) { b.addEventListener('click', function () { st.w = +b.dataset.w; closeFlow(true); size(); anim('is-fade', 400); }); });
  $('#wbAgain').addEventListener('click', function () { st.type = 'cafe'; st.style = 'clean'; st.name = ''; input.value = ''; st.asked = false; st.built = false; say(''); st.lang = plang() === 'ar' ? 'ar' : 'en'; st.w = wide() ? (innerWidth < 1280 ? 768 : 1280) : 390; draw(); anim('is-cut', 1300); });

  /* ── the sample itself works ── */
  scale.addEventListener('click', function (e) {
    var sc = $('.sm', scale), n = e.target.closest('[data-nav]'), bg = e.target.closest('.sm-burger');
    if (st.s < .5) return openFlow();
    if (bg) return sc.classList.toggle('is-menu');
    if (n) { sc.classList.remove('is-menu'); if (n.dataset.nav === '2') return openFlow(); sc.scrollTo({ top: n.dataset.nav === '0' ? $('.sm-items', sc).offsetTop - 70 : sc.scrollHeight, behavior: 'smooth' }); return; }
    if (e.target.closest('.sm-cta')) openFlow();
  });
  function openFlow() { st.step = 0; st.pick = []; st.done = false; stage.classList.add('is-built'); size(); drawFlow(); flow.hidden = false; document.body.classList.add('wb-flowing'); var b = $('button', flow); if (b) b.focus({ preventScroll: true }); }
  function closeFlow(q) { if (flow.hidden) return; flow.hidden = true; document.body.classList.remove('wb-flowing'); if (!q) { var c = $('.sm-cta', scale); if (c) c.focus({ preventScroll: true }); } }
  function drawFlow() {
    var d = S[st.type][st.lang], u = UI[st.lang], q = d.q[Math.min(st.step, 2)], h;
    flow.className = 'wb-flow sm--' + st.style; flow.dir = st.lang === 'ar' ? 'rtl' : 'ltr'; flow.lang = st.lang; flow.setAttribute('aria-label', d.cta);
    if (st.done) h = '<span class="fl-tick" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M5 12.500l4.500 4.500L19 7.500"/></svg></span><b class="fl-q" role="status">' + d.ok.replace(/\{(\d)\}/g, function (_, i) { return '<bdi>' + st.pick[i] + '</bdi>'; }) + '</b><button type="button" class="fl-alt" data-f="again">' + u.again + '</button>';
    else {
      var fixed = q[1].length === 1; if (fixed) st.pick[st.step] = q[1][0];
      h = '<small class="fl-n">' + u.step + ' <bdi>' + (st.step + 1) + ' / 3</bdi></small><b class="fl-q">' + q[0] + '</b><div class="fl-o' + (fixed ? ' is-fixed' : '') + '">' + q[1].map(function (o) { return fixed ? '<span dir="ltr">' + o + '</span>' : '<button type="button" data-o="' + o + '" aria-pressed="' + (st.pick[st.step] === o) + '">' + o + '</button>'; }).join('') + '</div>' + (st.step === 2 && st.pick[2] ? '<button type="button" class="fl-go" data-f="ok">' + d.go + '</button>' : '');
    }
    flow.innerHTML = '<button type="button" class="fl-x" data-f="x" aria-label="' + u.close + '">✕</button>' + h + '<small class="fl-s">' + u.none + '</small>';
  }
  flow.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.o) { st.pick[st.step] = b.dataset.o; if (st.step < 2) st.step++; drawFlow(); var g = $('.fl-go,[data-o]', flow); if (g) g.focus({ preventScroll: true }); return; }
    if (b.dataset.f === 'x') return closeFlow();
    if (b.dataset.f === 'ok') { st.done = true; drawFlow(); $('.fl-alt', flow).focus({ preventScroll: true }); }
    if (b.dataset.f === 'again') openFlow();
  });
  flow.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') return closeFlow();
    if (e.key !== 'Tab') return; var f = $$('button', flow), a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });

  /* ── drag the edge ── */
  var dr = null;
  handle.addEventListener('pointerdown', function (e) { e.preventDefault(); try { handle.setPointerCapture(e.pointerId); } catch (_) {} dr = { x: e.clientX, w: st.w }; closeFlow(true); stage.classList.add('is-drag'); });
  handle.addEventListener('pointermove', function (e) {
    if (!dr) return; var sg = st.lang === 'ar' ? -1 : 1, w;
    if (AW > 520) { var r = area.getBoundingClientRect(); w = map(Math.abs(e.clientX - (r.left + r.width / 2)) * 2, 1, 0); }
    else w = dr.w + sg * (e.clientX - dr.x) * 5;
    st.w = Math.max(360, Math.min(1280, Math.round(w))); stage.classList.add('was-dragged'); size();
  });
  function drop() { if (!dr) return; dr = null; stage.classList.remove('is-drag'); [390, 768, 1280].forEach(function (m) { if (Math.abs(st.w - m) <= 24) st.w = m; }); size(); }
  handle.addEventListener('pointerup', drop); handle.addEventListener('pointercancel', drop);
  handle.addEventListener('keydown', function (e) { var k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!k) return; e.preventDefault(); if (st.lang === 'ar' && /Left|Right/.test(e.key)) k = -k; st.w = Math.max(360, Math.min(1280, st.w + k * (e.shiftKey ? 100 : 10))); size(); });

  /* ── four marks: the same renderer, still ── */
  var fig = $('#wbFig');
  function marks() {
    $('#mkDesk').innerHTML = render('estate', 'en', 'clean', '', true); $('#mkPhone').innerHTML = render('estate', 'en', 'clean', '', true); $('#mkAr').innerHTML = render('estate', 'ar', 'clean', '', true);
    fitMarks();
  }
  function fitMarks() {
    [['#mkDesk', 1280], ['#mkPhone', 390], ['#mkAr', 1024]].forEach(function (m) { var b = $(m[0]), k = b.firstChild; if (!k) return; k.style.width = m[1] + 'px'; k.style.height = b.clientHeight / (b.clientWidth / m[1]) + 'px'; k.style.transform = 'scale(' + b.clientWidth / m[1] + ')'; });
    var svg = $('#wbLines'), R = fig.getBoundingClientRect(); if (innerWidth < 1200) { svg.innerHTML = ''; return; }
    svg.setAttribute('viewBox', '0 0 ' + R.width + ' ' + R.height);
    svg.innerHTML = $$('.wb-dot', fig).map(function (d, i) {
      var l = $('[data-lab="' + (i + 1) + '"]', fig).getBoundingClientRect(), a = d.getBoundingClientRect(), dx = a.left + a.width / 2 - R.left, dy = a.top + a.height / 2 - R.top, left = l.left < a.left, lx = (left ? l.right + 10 : l.left - 10) - R.left, ly = l.top + 14 - R.top, mx = left ? Math.min(lx + 34, dx) : Math.max(lx - 34, dx);
      return '<path pathLength="1" style="--i:' + i + '" d="M' + dx + ' ' + dy + 'L' + mx + ' ' + ly + 'H' + lx + '"/>';
    }).join('');
  }

  /* ── fonts on demand ── */
  function font(id, q) { if ($('#' + id)) return; var l = document.createElement('link'); l.id = id; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?' + q + '&display=swap'; document.head.appendChild(l); }
  function warmFonts() { font('wbWarm', 'family=Fraunces:opsz,wght,SOFT@9..144,500,50&family=Noto+Naskh+Arabic:wght@500'); }
  function zh() { if (html.lang === 'zh') font('wbZh', 'family=Noto+Sans+SC:wght@400;700'); }
  $$('[data-st="warm"]').forEach(function (b) { b.addEventListener('pointerenter', warmFonts, { once: true }); });

  /* ── start ── */
  draw(); marks(); zh();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { size(); fitMarks(); });
  var rt; addEventListener('resize', function () { cancelAnimationFrame(rt); rt = requestAnimationFrame(function () { size(); fitMarks(); }); });
  var lastL = plang();
  addEventListener('qd:langchange', function () { var l = plang(); if (l !== lastL) { if (l === 'ar') st.lang = 'ar'; else if (lastL === 'ar') st.lang = 'en'; } lastL = l; say(''); draw(); zh(); setTimeout(fitMarks, 60); });

  var skip = $('#wbSkip'); function endIntro() { html.classList.remove('wb-intro'); }
  if (html.classList.contains('wb-intro')) { setTimeout(endIntro, 3300); skip.addEventListener('click', endIntro); }

  /* ── header, reveals, bar ── */
  var head = $('#wbHead'); function onScroll() { head.classList.toggle('is-solid', scrollY > 60); } addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if ('IntersectionObserver' in window) {
    html.classList.add('wb-js');
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { threshold: .2, rootMargin: '0px 0px -6% 0px' });
    $$('.wb-rv').forEach(function (el) { io.observe(el); });
    var bar = $('#wbBar'); new IntersectionObserver(function (e) { bar.classList.toggle('is-off', e[e.length - 1].isIntersecting); }, { threshold: .3 }).observe($('#service-contact'));
  }
})();
