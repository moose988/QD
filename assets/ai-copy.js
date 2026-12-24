/* AI chat page, "The Duplicate": a scripted sample chat. The customer writes on
   the white sheet, the owner's pink copy fills in. No live AI, nothing is sent. */
(function () {
  'use strict';
  var html = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function plang() { return window.QD_SERVICE_PAGE_CONTENT.duplicate[html.lang] ? html.lang : 'en'; }
  function T(k) { return window.QD_SERVICE_PAGE_CONTENT.duplicate[plang()][k]; }

  var UI = {
    en: { sample: 'Sample', sub: 'Assistant · answers from approved information', copy: 'Your copy', wait0: 'Waiting for the first message', cust: 'Customer', ans: 'Answered', from: 'From', started: 'Booking started', not: 'Not on the approved list', bye: 'That’s all, thanks', share: 'Share my name and number', no: 'I’d rather not', talk: 'Talk to a person', lead: 'Lead', book: 'Booking request', hand: 'Handoff', name: 'Name', num: 'Number', lng: 'Language', ch: 'Channel', about: 'Asked about', sv: 'Service', day: 'When', reason: 'Reason', att: 'Whole chat attached', ok: 'Waiting for your OK', c1: 'Confirm', c2: 'Suggest another time', did1: 'You confirmed', did2: 'You suggested another time', note: 'In your real setup, we agree where this arrives.', none: 'No contact details shared', english: 'English', web: 'Website', wa: 'WhatsApp', sara: 'Sara', need: 'A person is needed', see: 'See your copy', back: 'Back to the chat', lines: function (n) { return n + (n === 1 ? ' line' : ' lines'); }, typing: 'The assistant is typing', end: 'Chat closed' },
    ar: { sample: 'نموذج', sub: 'المساعد · يجاوب من المعلومات المعتمدة', copy: 'نسختك', wait0: 'بانتظار أول رسالة', cust: 'الزبونة', ans: 'تم الرد', from: 'المصدر', started: 'بدأ الحجز', not: 'مو ضمن المعلومات المعتمدة', bye: 'بس، مشكورة', share: 'أرسل اسمي ورقمي', no: 'لا، مشكورة', talk: 'أبا أكلم موظف', lead: 'عميل محتمل', book: 'طلب حجز', hand: 'تحويل لموظف', name: 'الاسم', num: 'الرقم', lng: 'اللغة', ch: 'القناة', about: 'سألت عن', sv: 'الخدمة', day: 'الموعد', reason: 'السبب', att: 'المحادثة كاملة مرفقة', ok: 'بانتظار موافقتك', c1: 'تأكيد', c2: 'اقتراح وقت ثاني', did1: 'تم التأكيد', did2: 'اقترحت وقت ثاني', note: 'في نظامك الحقيقي، نتفق وين توصل.', none: 'ما تمت مشاركة بيانات التواصل', english: 'العربية', web: 'الموقع', wa: 'واتساب', sara: 'سارة', need: 'مطلوب موظف', see: 'شوف نسختك', back: 'ارجع للمحادثة', lines: function (n) { return n + ' سطر'; }, typing: 'المساعد يكتب', end: 'انتهت المحادثة' }
  };
  /* i: approved answers [question, answer, source, next] · b: booking · u: goes to a person [question, answer, reason, staff reply] */
  var D = {
    clinic: { ch: 'web', start: ['hours', 'book', 'unk', 'sym'],
      en: { n: 'Rimth Dental Studio', g: 'Hi, I’m the Rimth Dental Studio assistant (sample). I answer from information the clinic has approved. How can I help?', as: 'Reply as the clinic', team: 'Waiting for the Rimth Dental Studio team', who: 'Huda · Front desk (sample)', took: 'Huda took over',
        i: { hours: ['What are your opening hours?', 'We’re open Saturday to Thursday, 9 AM to 9 PM, and Friday 4 PM to 9 PM.', 'Opening hours', ['book', 'unk', 'bye']] },
        b: { t: 'Book a check-up and cleaning', src: 'Booking rules', s: [['Sure. Which day suits you?', [['Tomorrow', 'tomorrow'], ['Saturday', 'on Saturday'], ['Next week', 'next week']]], ['Morning or evening?', [['Morning', 'morning'], ['Evening', 'evening']]]], ask: 'Can I take your name and number so the clinic can confirm the time?', done: 'Thanks, Sara. I’ve sent a request for a {1} slot {0}. The clinic will message you to confirm the exact time.', no: 'No problem. You can message the clinic here whenever you’re ready.', sv: 'Check-up and cleaning', w: '{0} · {1}' },
        u: { unk: ['Is my insurance accepted?', 'I don’t have your plan’s details, so I won’t guess. I’m passing your question to the front desk now.', 'Insurance plan, not on the approved list', 'Hi Sara, this is Huda from the front desk. Send me a photo of your insurance card and I’ll check your plan.'], sym: ['My tooth hurts after a filling. Is that normal?', 'I can’t advise on symptoms or treatment. I’m passing you to the clinic team now. If it feels urgent, please call the clinic.', 'Symptom question, always goes to the team', 'Hi Sara, this is Huda. I’m asking the dentist on duty to call you.'], talk: ['', 'Of course. I’m passing you to the clinic team now.', 'Customer asked for a person', 'Hi Sara, this is Huda from the front desk. How can I help?'] },
        bye: ['You’re welcome, Sara. Have a good day.', 'You’re welcome. Have a good day.'] },
      ar: { n: 'عيادة رِمث للأسنان', g: 'هلا، معاج مساعد عيادة رِمث للأسنان (نموذج). أجاوب من المعلومات اللي اعتمدتها العيادة. كيف أقدر أساعدج؟', as: 'رد باسم العيادة', team: 'بانتظار فريق عيادة رِمث', who: 'هدى · الاستقبال (نموذج)', took: 'هدى استلمت المحادثة',
        i: { hours: ['متى أوقات الدوام؟', 'نفتح من السبت إلى الخميس، من 9 الصبح إلى 9 الليل، ويوم الجمعة من 4 العصر إلى 9 الليل.', 'أوقات الدوام', ['book', 'unk', 'bye']] },
        b: { t: 'أبا أحجز فحص وتنظيف', src: 'قواعد الحجز', s: [['أكيد. أي يوم يناسبج؟', [['باكر', 'باكر'], ['السبت', 'يوم السبت'], ['الأسبوع الياي', 'الأسبوع الياي']]], ['الصبح ولا المسا؟', [['الصبح', 'الصبح'], ['المسا', 'المسا']]]], ask: 'ممكن اسمج ورقمج عشان العيادة تأكد وياج الوقت؟', done: 'مشكورة يا سارة. أرسلت طلب حجز {1} {0}، والعيادة بتراسلج تأكد الوقت بالضبط.', no: 'ولا يهمج. تقدرين تراسلين العيادة هني وقت ما تبين.', sv: 'فحص وتنظيف', w: '{0} · {1}' },
        u: { unk: ['تأميني مقبول عندكم؟', 'ما عندي تفاصيل تأمينج، فما بخمّن. بحوّل سؤالج لموظفة الاستقبال الحين.', 'خطة التأمين مو ضمن المعلومات المعتمدة', 'هلا سارة، معاج هدى من الاستقبال. أرسلي لي صورة بطاقة التأمين وأشيك لج على الخطة.'], sym: ['ضرسي يعورني بعد الحشوة، عادي؟', 'ما أقدر أعطي رأي في الأعراض أو العلاج. بحوّلج لفريق العيادة الحين، ولو الموضوع مستعجل اتصلي بالعيادة.', 'سؤال عن أعراض، يروح دايم للفريق', 'هلا سارة، معاج هدى. بخلي الطبيب المناوب يتصل فيج.'], talk: ['', 'أكيد. بحوّلج لفريق العيادة الحين.', 'الزبونة طلبت موظف', 'هلا سارة، معاج هدى من الاستقبال. شو أقدر أسوي لج؟'] },
        bye: ['العفو يا سارة، يومج سعيد.', 'العفو، يومج سعيد.'] } },
    garage: { ch: 'wa', start: ['hybrid', 'book', 'unk', 'hours'],
      en: { n: 'Arfaj Auto Care', g: 'Hi, I’m the Arfaj Auto Care assistant (sample). I answer from information the garage has approved. What does your car need?', as: 'Reply as the garage', team: 'Waiting for the Arfaj Auto Care team', who: 'Khalid · Service desk (sample)', took: 'Khalid took over',
        i: { hybrid: ['Do you service hybrid cars?', 'Yes, we do routine servicing for hybrid cars. For hybrid battery work, the team checks the car first.', 'Services', ['book', 'unk', 'bye']], hours: ['What are your hours?', 'We’re open Saturday to Thursday, 8 AM to 7 PM, and closed on Friday.', 'Opening hours', ['book', 'bye']] },
        b: { t: 'Book a service', src: 'Booking rules', s: [['Sure. What does the car need?', [['Routine service', 'a routine service'], ['AC check', 'an AC check'], ['Tyres or battery', 'tyres or battery']]], ['Which day suits you?', [['Tomorrow', 'tomorrow'], ['Saturday', 'on Saturday'], ['Next week', 'next week']]], ['Morning or afternoon drop-off?', [['Morning', 'morning'], ['Afternoon', 'afternoon']]]], ask: 'Can I take your name and number so the garage can confirm?', done: 'Thanks, Sara. I’ve sent a request for {0}, {2} drop-off {1}. The garage will message you to confirm.', no: 'No problem. You can message the garage here whenever you’re ready.', sv: '{0}', w: '{1} · {2} drop-off' },
        u: { unk: ['Will servicing here affect my dealer warranty?', 'Warranty terms depend on your dealer and your car, so I won’t guess. I’m passing your question to the service desk now.', 'Warranty question, not on the approved list', 'Hi Sara, this is Khalid from the service desk. Send me your car’s model and year and I’ll look into it for you.'], talk: ['', 'Of course. I’m passing you to the service desk now.', 'Customer asked for a person', 'Hi Sara, this is Khalid. How can I help with your car?'] },
        bye: ['You’re welcome, Sara. Drive safe.', 'You’re welcome. Drive safe.'] },
      ar: { n: 'عرفج لصيانة السيارات', g: 'هلا، معاج مساعد عرفج لصيانة السيارات (نموذج). أجاوب من المعلومات اللي اعتمدها الكراج. شو تحتاج سيارتج؟', as: 'رد باسم الكراج', team: 'بانتظار فريق عرفج', who: 'خالد · مكتب الخدمة (نموذج)', took: 'خالد استلم المحادثة',
        i: { hybrid: ['تصلحون سيارات هايبرد؟', 'إي نعم، نسوي الصيانة الدورية لسيارات الهايبرد. أما شغل بطارية الهايبرد، فالفريق يفحص السيارة أول.', 'الخدمات', ['book', 'unk', 'bye']], hours: ['متى أوقات الدوام؟', 'نفتح من السبت إلى الخميس، من 8 الصبح إلى 7 المسا، ويوم الجمعة مسكرين.', 'أوقات الدوام', ['book', 'bye']] },
        b: { t: 'أبا أحجز صيانة', src: 'قواعد الحجز', s: [['أكيد. شو تحتاج السيارة؟', [['صيانة دورية', 'صيانة دورية'], ['فحص مكيف', 'فحص مكيف'], ['تواير أو بطارية', 'تواير أو بطارية']]], ['أي يوم يناسبج؟', [['باكر', 'باكر'], ['السبت', 'يوم السبت'], ['الأسبوع الياي', 'الأسبوع الياي']]], ['تسلّمين السيارة الصبح ولا العصر؟', [['الصبح', 'الصبح'], ['العصر', 'العصر']]]], ask: 'ممكن اسمج ورقمج عشان الكراج يأكد وياج الموعد؟', done: 'مشكورة يا سارة. أرسلت طلب {0}، تسليم {2} {1}، والكراج بيراسلج يأكد الموعد.', no: 'ولا يهمج. تقدرين تراسلين الكراج هني وقت ما تبين.', sv: '{0}', w: '{1} · تسليم {2}' },
        u: { unk: ['الصيانة عندكم تأثر على ضمان الوكالة؟', 'شروط الضمان تختلف حسب الوكالة والسيارة، فما بخمّن. بحوّل سؤالج لمكتب الخدمة الحين.', 'سؤال عن الضمان، مو ضمن المعلومات المعتمدة', 'هلا سارة، معاج خالد من مكتب الخدمة. أرسلي لي موديل السيارة وسنة الصنع وأشيك لج.'], talk: ['', 'أكيد. بحوّلج لمكتب الخدمة الحين.', 'الزبونة طلبت موظف', 'هلا سارة، معاج خالد. شو أقدر أسوي لج؟'] },
        bye: ['العفو يا سارة، الله يحفظج في الطريق.', 'العفو، الله يحفظج في الطريق.'] } },
    home: { ch: 'web', start: ['areas', 'book', 'unk', 'hours'],
      en: { n: 'Markh Home Care', g: 'Hi, I’m the Markh Home Care assistant (sample). I answer from information the company has approved. How can I help at home?', as: 'Reply as Markh', team: 'Waiting for the Markh Home Care team', who: 'Rania · Bookings (sample)', took: 'Rania took over',
        i: { areas: ['Which areas do you cover?', 'We cover Dubai and Sharjah.', 'Areas', ['book', 'unk', 'bye']], hours: ['What are your hours?', 'We work every day, 8 AM to 8 PM.', 'Opening hours', ['book', 'bye']] },
        b: { t: 'Book an AC service', src: 'Booking rules', s: [['Sure. How many AC units?', [['1 or 2', '1 or 2'], ['3 or more', '3 or more']]], ['Which day suits you?', [['Tomorrow', 'tomorrow'], ['Saturday', 'on Saturday'], ['Next week', 'next week']]], ['Morning, afternoon or evening?', [['Morning', 'morning'], ['Afternoon', 'afternoon'], ['Evening', 'evening']]]], ask: 'Can I take your name and number so the team can confirm the visit?', done: 'Thanks, Sara. I’ve sent a request for an AC service ({0} units), {2} visit {1}. The team will message you to confirm the time.', no: 'No problem. You can message the team here whenever you’re ready.', sv: 'AC service · {0} units', w: '{1} · {2}' },
        u: { unk: ['The leak is from my building’s main pipe. Can you fix it?', 'Work on a pipe shared with the building depends on your building’s rules, so I won’t guess. I’m passing this to the bookings team now.', 'Shared building pipe, not on the approved list', 'Hi Sara, this is Rania from bookings. Can you send a photo of the leak and your building’s name? I’ll check with the technician.'], talk: ['', 'Of course. I’m passing you to the bookings team now.', 'Customer asked for a person', 'Hi Sara, this is Rania. How can I help?'] },
        bye: ['You’re welcome, Sara. Have a good day.', 'You’re welcome. Have a good day.'] },
      ar: { n: 'مرخ للعناية بالمنازل', g: 'هلا، معاج مساعد مرخ للعناية بالمنازل (نموذج). أجاوب من المعلومات اللي اعتمدتها الشركة. كيف أقدر أساعدج في البيت؟', as: 'رد باسم مرخ', team: 'بانتظار فريق مرخ', who: 'رانيا · الحجوزات (نموذج)', took: 'رانيا استلمت المحادثة',
        i: { areas: ['وين تغطون؟', 'نغطي دبي والشارقة.', 'المناطق', ['book', 'unk', 'bye']], hours: ['متى أوقات الدوام؟', 'نشتغل كل يوم، من 8 الصبح إلى 8 الليل.', 'أوقات الدوام', ['book', 'bye']] },
        b: { t: 'أبا أحجز صيانة مكيفات', src: 'قواعد الحجز', s: [['أكيد. كم مكيف عندج؟', [['1 أو 2', '1 أو 2'], ['3 أو أكثر', '3 أو أكثر']]], ['أي يوم يناسبج؟', [['باكر', 'باكر'], ['السبت', 'يوم السبت'], ['الأسبوع الياي', 'الأسبوع الياي']]], ['الصبح، العصر ولا المسا؟', [['الصبح', 'الصبح'], ['العصر', 'العصر'], ['المسا', 'المسا']]]], ask: 'ممكن اسمج ورقمج عشان الفريق يأكد وياج الزيارة؟', done: 'مشكورة يا سارة. أرسلت طلب صيانة مكيفات ({0})، {2} {1}، والفريق بيراسلج يأكد الوقت.', no: 'ولا يهمج. تقدرين تراسلين الفريق هني وقت ما تبين.', sv: 'صيانة مكيفات · {0}', w: '{1} · {2}' },
        u: { unk: ['التسريب من الماسورة الرئيسية للبناية، تقدرون تصلحونه؟', 'الشغل على ماسورة مشتركة في البناية يعتمد على أنظمة البناية، فما بخمّن. بحوّل سؤالج لفريق الحجوزات الحين.', 'ماسورة مشتركة في البناية، مو ضمن المعلومات المعتمدة', 'هلا سارة، معاج رانيا من الحجوزات. ممكن ترسلين صورة للتسريب واسم البناية؟ بشيك مع الفني.'], talk: ['', 'أكيد. بحوّلج لفريق الحجوزات الحين.', 'الزبونة طلبت موظف', 'هلا سارة، معاج رانيا. شو أقدر أسوي لج؟'] },
        bye: ['العفو يا سارة، يومج سعيد.', 'العفو، يومج سعيد.'] } }
  };

  var stage = $('#dpStage'); if (!stage) return;
  var log = $('#dpLog'), rep = $('#dpReplies'), lines = $('#dpLines'), strip = $('#dpStrip'), sum = $('#dpSum'), sheet = $('#dpSheet'), copyEl = $('#dpCopy'), back = $('#dpBack'), book = $('#dpBook');
  var S = { biz: 'clinic', lang: plang() === 'ar' ? 'ar' : 'en', run: 0 };
  function d() { return D[S.biz][S.lang]; }
  function u() { return UI[S.lang]; }
  function fill(t, a, k) { return t.replace(/\{(\d)\}/g, function (_, i) { return a[i][k]; }); }
  function phone() { return innerWidth < 1024; }
  function clock() { var m = 41 + S.min; return '09:' + (m < 10 ? '0' : '') + m; }
  function el(tag, cls, h) { var e = document.createElement(tag); if (cls) e.className = cls; if (h != null) e.innerHTML = h; return e; }
  function later(fn, ms) { var r = S.run; setTimeout(function () { if (r === S.run) fn(); }, ms); }
  function bidi(t) { return '<bdi>' + t + '</bdi>'; }

  function flip(side) {
    stage.dataset.side = side; var onCopy = side === 'copy';
    if (phone()) { log.parentNode.inert = onCopy; copyEl.inert = !onCopy; } else { log.parentNode.inert = false; copyEl.inert = false; }
    strip.tabIndex = onCopy ? -1 : 0; back.tabIndex = onCopy ? 0 : -1;
  }
  function bubble(kind, text, who) {
    var b = el('div', 'dp-b dp-b--' + kind, (who ? '<small>' + who + '</small>' : '') + '<span>' + text + '</span>');
    log.appendChild(b); log.scrollTop = log.scrollHeight; return b;
  }
  /* the ruled area scrolls, and always settles on the newest entry */
  var cs = lines.parentNode;
  function copyEnd() { cs.scrollTop = cs.scrollHeight; }
  function count() { return lines.querySelectorAll('.dp-l,.dp-st').length; }
  function setStrip(text, red) {
    strip.classList.toggle('is-red', !!red);
    strip.innerHTML = '<span class="st-a"><b>' + u().copy + '</b><i>' + u().lines(count()) + '</i></span><span class="st-b">' + text + '</span><em aria-hidden="true">' + (red ? '!' : '↑') + '</em>';
    strip.setAttribute('aria-label', u().see + ': ' + strip.querySelector('.st-b').textContent);
    strip.classList.remove('is-new'); void strip.offsetWidth; strip.classList.add('is-new');
  }
  function line(text, cls) { var w = $('.dp-w0', lines); if (w) w.remove(); lines.appendChild(el('div', 'dp-l ' + (cls || ''), '<time>' + clock() + '</time><span>' + text + '</span>')); copyEnd(); setStrip(text); }
  function stamp(kind, title, rows, foot) {
    var s = el('div', 'dp-st dp-st--' + kind, '<b class="stamp' + (kind === 'hand' ? ' stamp--red' : '') + '">' + title + '</b><dl>' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + bidi(r[1]) + '</dd></div>'; }).join('') + '</dl>' + (foot || ''));
    lines.appendChild(s); copyEnd(); setStrip(kind === 'hand' ? u().need + ' · ' + d().as : title + ' · ' + bidi(rows[kind === 'book' ? 1 : 0][1]), kind === 'hand');
  }
  function label(id) { var x = d(); return x.i[id] ? x.i[id][0] : id === 'book' ? x.b.t : id === 'bye' ? u().bye : id === 'share' ? u().share : id === 'no' ? u().no : x.u[id][0]; }
  function options(list) {
    rep.innerHTML = '';
    list.forEach(function (o) { var b = el('button', 'dp-r', o.t || label(o)); b.type = 'button'; b.addEventListener('click', function () { pick(o); }); rep.appendChild(b); });
    if (!S.person) { var t = el('button', 'dp-talk', u().talk); t.type = 'button'; t.addEventListener('click', function () { pick('talk'); }); rep.appendChild(t); }
    log.scrollTop = log.scrollHeight;
  }
  function next(ids) { return ids.filter(function (i) { return !S.used[i]; }); }
  function answer(text, then) {
    rep.innerHTML = ''; var ty;
    later(function () { ty = bubble('type', '<i></i><i></i><i></i>'); ty.setAttribute('aria-label', u().typing); }, 500);
    later(function () { ty.remove(); bubble('ai', text); then(); }, 1400);
  }
  function pick(o) {
    var x = d(), id = o.t ? null : o, text = o.t || (o === 'talk' ? u().talk : label(o));
    if (id === 'share') bubble('me', bidi(u().sara) + ' · ' + bidi('050 000 0000')); else bubble('me', text);
    if (S.min || S.started) S.min++; S.started = true;
    if (id) S.used[id] = 1;
    if (id !== 'share' && id !== 'no' && id !== 'bye' && !o.t) line(u().cust + ': ' + text);
    if (x.i[id]) return answer(x.i[id][1], function () { line(u().ans + ' · ' + u().from + ': ' + x.i[id][2], 'is-ok'); options(next(x.i[id][3])); });
    if (id === 'book') { S.pick = []; return answer(x.b.s[0][0], function () { line(u().started + ' · ' + u().from + ': ' + x.b.src, 'is-ok'); options(x.b.s[0][1].map(function (q) { return { t: q[0], v: q }; })); }); }
    if (o.t) {
      S.pick.push(o.v); var st = x.b.s[S.pick.length];
      return answer(st ? st[0] : x.b.ask, function () { options(st ? st[1].map(function (q) { return { t: q[0], v: q }; }) : ['share', 'no']); });
    }
    if (id === 'share') return answer(fill(x.b.done, S.pick, 1), function () {
      S.lead = S.bk = 1; var sv = fill(x.b.sv, S.pick, 0);
      stamp('lead', u().lead, [[u().name, u().sara], [u().num, '050 000 0000'], [u().lng, u().english], [u().ch, u()[D[S.biz].ch]], [u().about, sv]]);
      later(function () { stamp('book', u().book, [[u().sv, sv], [u().day, fill(x.b.w, S.pick, 0)]], '<p class="dp-ok"><i></i><span>' + u().ok + '</span></p><div class="dp-act"><button type="button" data-ok="1">' + u().c1 + '</button><button type="button" data-ok="2">' + u().c2 + '</button></div>'); options(next(['unk', 'bye'])); }, 700);
    });
    if (id === 'no') return answer(x.b.no, function () { S.none = 1; line(u().none); options(next(['unk', 'bye'])); });
    if (id === 'bye') return answer(x.bye[S.lead ? 0 : 1], function () { finish(false); });
    /* anything else goes to a person */
    S.person = id; S.used.unk = 1;
    answer(x.u[id][1], function () {
      S.hand = 1; if (id === 'unk') line(u().not);
      stamp('hand', u().hand, [[u().reason, x.u[id][2]], ['', u().att]], '<button type="button" class="dp-as">' + x.as + '</button>');
      log.appendChild(el('p', 'dp-wait', x.team)); rep.innerHTML = '';
      if (phone()) { var g = el('button', 'dp-r dp-r--see', u().see); g.type = 'button'; g.addEventListener('click', function () { flip('copy'); }); rep.appendChild(g); }
      log.scrollTop = log.scrollHeight; $('.dp-as', lines).addEventListener('click', staff);
    });
  }
  function staff() {
    var x = d(), b = $('.dp-as', lines); if (!b || b.disabled) return; b.disabled = true; S.min++;
    if (phone()) flip('chat');
    var w = $('.dp-wait', log); if (w) w.remove();
    later(function () { bubble('staff', x.u[S.person][3], x.who); b.remove(); line(x.took); finish(true); }, phone() ? 650 : 350);
  }
  function finish(handed) {
    rep.innerHTML = '';
    if (!handed) log.appendChild(el('p', 'dp-wait dp-wait--end', u().end));
    summary();
    if (phone()) { var g = el('button', 'dp-r dp-r--see', u().see); g.type = 'button'; g.addEventListener('click', function () { flip('copy'); copyEnd(); }); rep.appendChild(g); }
    var a = el('button', 'dp-talk', window.QD_SERVICE_PAGE_CONTENT.duplicate[S.lang === 'ar' ? 'ar' : plang() === 'ar' ? 'en' : plang()].again); a.type = 'button'; a.lang = S.lang === 'ar' ? 'ar' : html.lang === 'ar' ? 'en' : html.lang; a.addEventListener('click', function () { start(); }); rep.appendChild(a);
    log.scrollTop = log.scrollHeight;
  }
  function summary() {
    var c = []; if (S.lead) c.push(T('cLead')); if (S.bk) c.push(T('cBook')); if (S.hand) c.push(T('cHand')); if (S.none && !S.lead) c.push(T('cNone'));
    if (!c.length) c.push(u().lines(count()));
    sum.hidden = false; S.sum = true;
    $('#sumT').innerHTML = '<b>' + T('sumH') + '</b> ' + c.map(function (x) { return '<span>' + x + '</span>'; }).join(' · ');
    $('#sumWa').href = 'https://wa.me/971504611123?text=' + encodeURIComponent(T('waDemo').replace('{sample}', T(S.biz)));
    copyEnd();
  }
  function start() {
    S.run++; S.min = 0; S.started = false; S.used = {}; S.pick = []; S.person = null; S.lead = S.bk = S.hand = S.none = 0; S.sum = false;
    var x = d(), dir = S.lang === 'ar' ? 'rtl' : 'ltr'; book.dir = dir; book.lang = S.lang; sum.hidden = true; sum.dir = html.dir || 'ltr'; sum.lang = html.lang;
    $$('.dp-n').forEach(function (n) { n.textContent = x.n; }); $$('.dp-tag').forEach(function (n) { n.textContent = u().sample; });
    $('#dpSub').textContent = u().sub; $('#dpCopyT').innerHTML = u().copy + ' · <bdi>No. 0418</bdi>'; back.textContent = '↓ ' + u().back;
    log.innerHTML = ''; lines.innerHTML = '<p class="dp-w0">' + u().wait0 + '</p>'; bubble('ai', x.g); options(D[S.biz].start); setStrip(u().wait0); strip.classList.remove('is-new'); flip('chat'); log.scrollTop = 0;
    $$('[data-biz]').forEach(function (b) { var on = b.dataset.biz === S.biz; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
    $$('[data-cl]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.cl === S.lang); });
  }
  lines.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ok]'); if (!b) return; var s = b.closest('.dp-st');
    $('.dp-ok', s).classList.add('is-done'); $('.dp-ok span', s).textContent = b.dataset.ok === '1' ? u().did1 : u().did2; b.parentNode.outerHTML = '<p class="dp-note" role="status">' + u().note + '</p>';
  });
  strip.addEventListener('click', function () { flip('copy'); copyEnd(); }); back.addEventListener('click', function () { flip('chat'); });
  $$('[data-biz]').forEach(function (b, i, all) {
    b.addEventListener('click', function () { S.biz = b.dataset.biz; start(); });
    b.addEventListener('keydown', function (e) { var k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!k) return; e.preventDefault(); if (html.dir === 'rtl' && /Left|Right/.test(e.key)) k = -k; var n = all[(i + k + all.length) % all.length]; n.focus(); n.click(); });
  });
  $$('[data-cl]').forEach(function (b) { b.addEventListener('click', function () { S.lang = b.dataset.cl; start(); }); });
  $('#sumAgain').addEventListener('click', function () { start(); });
  $('#sumOther').addEventListener('click', function () { var k = Object.keys(D); S.biz = k[(k.indexOf(S.biz) + 1) % k.length]; start(); });
  $('#dpTry').addEventListener('click', function (e) { e.preventDefault(); var t = phone() ? stage : $('#try'); scrollTo({ top: t.getBoundingClientRect().top + scrollY - (phone() ? 58 : 72), behavior: 'smooth' }); });
  var wasPhone = phone(); addEventListener('resize', function () { if (phone() !== wasPhone) { wasPhone = phone(); flip('chat'); } });

  start();
  var lastL = plang();
  function zh() { if (html.lang !== 'zh' || $('#dpZh')) return; var l = document.createElement('link'); l.id = 'dpZh'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;700&display=swap'; document.head.appendChild(l); }
  zh();
  addEventListener('qd:langchange', function () { var l = plang(); if (l !== lastL) { if (l === 'ar') { S.lang = 'ar'; start(); } else if (lastL === 'ar') { S.lang = 'en'; start(); } else { sum.dir = html.dir; sum.lang = l; if (S.sum) summary(); } } lastL = l; zh(); });

  /* the site's own chat panel, fetched only when asked for from the footer */
  var chat = $('#dpChat'), chatOn = false;
  function openChat() { var b = $('.qd-chat-launcher'); if (b) b.click(); }
  if (chat) chat.addEventListener('click', function (e) {
    e.preventDefault(); if (chatOn) return openChat(); chatOn = true;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/chatbot/chatbot.css?v=7'; document.head.appendChild(l);
    var k = document.createElement('script'); k.src = '/chatbot/chatbot.js?v=2'; k.onload = function () { setTimeout(openChat, 150); }; k.onerror = function () { location.href = chat.href; }; document.body.appendChild(k);
  });

  /* ── opening, header, reveals, bar ── */
  function endIntro() { html.classList.remove('dp-intro'); }
  if (html.classList.contains('dp-intro')) { setTimeout(endIntro, 3200); $('#dpSkip').addEventListener('click', endIntro); }
  if ('IntersectionObserver' in window) {
    html.classList.add('dp-js');
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });
    $$('.dp-rv').forEach(function (x) { io.observe(x); });
    var bar = $('#dpBar'); new IntersectionObserver(function (e) { bar.classList.toggle('is-off', e[e.length - 1].isIntersecting); }, { threshold: .3 }).observe($('#service-contact'));
  }
})();
