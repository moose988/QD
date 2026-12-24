/* Restaurant NFC page, "Table Seven": the tag, the tap, the working sample
   phone, the floor plan, the layered tag and the mobile bar. No dependencies.
   Nothing in the sample phone leaves the page. */
(function () {
  'use strict';
  var html = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var EASE = 'cubic-bezier(.2,.7,.2,1)';
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };

  /* ── sample restaurant copy ── */
  var L = {
    en: { sample: 'Sample', table: 'Table 7', brand: 'Sumac & Salt', url: 'Sample page · Table 7', hi: 'Welcome to', menu: 'Menu', order: 'Order', call: 'Call waiter', loyal: 'Loyalty card', review: 'Leave a review', book: 'Book a table', back: 'Back', reset: 'Back to the table', cats: ['Mezze', 'Mains', 'Sweets', 'Drinks'], veg: 'Vegetarian', nonut: 'No nuts', nuts: 'Contains nuts', cur: 'AED', add: 'Add to order', view: 'View order', empty: 'Your order is empty.', see: 'See the menu', total: 'Total', note: 'A note for the kitchen', send: 'Send to kitchen', sent: 'Sent. Your order is with the kitchen.', sentp: 'Nothing was really sent. This is a sample.', callq: 'What do you need?', c: ['Water', 'The bill', 'Help'], coming: 'A waiter is on the way to Table 7.', stamps: 'of 8 stamps', again: 'Tap again on your next visit.', stampbtn: 'Tap for a stamp', full: 'Card full. This visit’s karak is on us.', rq: 'How was your visit?', good: 'Thank you. Share it on Google?', share: 'Open the review page', shared: 'On your page, this opens your real reviews.', bad: 'Tell us what to fix.', badph: 'What went wrong?', sendfix: 'Send to the manager', fixed: 'Thank you. Sample only, nothing was sent.', when: 'Choose a day and time', held: 'Your table is held. Sample only.', hold: 'Hold my table', less: 'Less', more: 'More', none: 'Nothing matches.' },
    ar: { sample: 'تجريبي', table: 'طاولة 7', brand: 'سماق وملح', url: 'صفحة تجريبية · طاولة 7', hi: 'أهلاً بكم في', menu: 'القائمة', order: 'الطلب', call: 'نداء النادل', loyal: 'بطاقة الولاء', review: 'قيّم زيارتك', book: 'احجز طاولة', back: 'رجوع', reset: 'العودة إلى الطاولة', cats: ['مقبلات', 'أطباق رئيسية', 'حلويات', 'مشروبات'], veg: 'نباتي', nonut: 'بدون مكسرات', nuts: 'يحتوي على مكسرات', cur: 'درهم', add: 'أضف إلى الطلب', view: 'عرض الطلب', empty: 'طلبك فارغ.', see: 'شاهد القائمة', total: 'المجموع', note: 'ملاحظة للمطبخ', send: 'أرسل إلى المطبخ', sent: 'تم الإرسال. طلبك وصل إلى المطبخ.', sentp: 'لم يُرسل شيء فعلياً. هذا مثال فقط.', callq: 'ماذا تحتاج؟', c: ['ماء', 'الحساب', 'مساعدة'], coming: 'النادل في الطريق إلى طاولة 7.', stamps: 'من 8 أختام', again: 'قرّب هاتفك مرة أخرى في زيارتك القادمة.', stampbtn: 'المس لإضافة ختم', full: 'اكتملت البطاقة. الكرك علينا هذه المرة.', rq: 'كيف كانت زيارتك؟', good: 'شكراً لك. هل تشاركها على Google؟', share: 'افتح صفحة التقييم', shared: 'في صفحتك، يفتح هذا الزر تقييماتك الحقيقية.', bad: 'أخبرنا بما يجب تحسينه.', badph: 'ما الذي حدث؟', sendfix: 'أرسل إلى المدير', fixed: 'شكراً لك. هذا مثال ولم يُرسل شيء.', when: 'اختر اليوم والوقت', held: 'تم حجز طاولتك. هذا مثال فقط.', hold: 'احجز طاولتي', less: 'أقل', more: 'أكثر', none: 'لا توجد نتائج.' },
    zh: { sample: '示例', table: '7 号桌', brand: 'Sumac & Salt', url: '示例页面 · 7 号桌', hi: '欢迎光临', menu: '菜单', order: '点单', call: '呼叫服务员', loyal: '会员卡', review: '写评价', book: '预订餐桌', back: '返回', reset: '回到餐桌', cats: ['前菜', '主菜', '甜点', '饮品'], veg: '素食', nonut: '不含坚果', nuts: '含坚果', cur: 'AED', add: '加入订单', view: '查看订单', empty: '订单为空。', see: '查看菜单', total: '合计', note: '给厨房的备注', send: '发送到厨房', sent: '已发送，厨房已收到订单。', sentp: '这只是示例，并未真正发送。', callq: '需要什么？', c: ['加水', '结账', '帮助'], coming: '服务员正前往 7 号桌。', stamps: '/ 8 枚印章', again: '下次到店请再次轻触。', stampbtn: '轻触集章', full: '已集满，本次红茶免费。', rq: '用餐体验如何？', good: '谢谢！愿意分享到 Google 吗？', share: '打开评价页面', shared: '在你的页面上，这里会打开真实评价。', bad: '请告诉我们如何改进。', badph: '哪里不满意？', sendfix: '发送给经理', fixed: '谢谢。仅为示例，并未发送。', when: '选择日期和时间', held: '已为你留位，仅为示例。', hold: '为我留位', less: '减少', more: '增加', none: '没有符合的菜品。' },
    ru: { sample: 'Пример', table: 'Стол 7', brand: 'Sumac & Salt', url: 'Пример страницы · Стол 7', hi: 'Добро пожаловать в', menu: 'Меню', order: 'Заказ', call: 'Официант', loyal: 'Карта гостя', review: 'Оставить отзыв', book: 'Забронировать стол', back: 'Назад', reset: 'Вернуться к столу', cats: ['Мезе', 'Горячее', 'Десерты', 'Напитки'], veg: 'Вегетарианское', nonut: 'Без орехов', nuts: 'Есть орехи', cur: 'AED', add: 'В заказ', view: 'Мой заказ', empty: 'Заказ пуст.', see: 'Открыть меню', total: 'Итого', note: 'Пожелание кухне', send: 'Отправить на кухню', sent: 'Отправлено. Заказ на кухне.', sentp: 'На самом деле ничего не отправлено. Это пример.', callq: 'Что нужно?', c: ['Вода', 'Счёт', 'Помощь'], coming: 'Официант идёт к столу 7.', stamps: 'из 8 штампов', again: 'Коснитесь снова в следующий визит.', stampbtn: 'Получить штамп', full: 'Карта заполнена. Карак за наш счёт.', rq: 'Как прошёл визит?', good: 'Спасибо! Поделитесь в Google?', share: 'Открыть отзывы', shared: 'На вашей странице здесь откроются настоящие отзывы.', bad: 'Расскажите, что исправить.', badph: 'Что пошло не так?', sendfix: 'Отправить менеджеру', fixed: 'Спасибо. Это пример, ничего не отправлено.', when: 'Выберите день и время', held: 'Стол забронирован. Это пример.', hold: 'Забронировать', less: 'Меньше', more: 'Больше', none: 'Ничего не найдено.' }
  };
  /* id, category, sample price, vegetarian, nuts, then name + line in en/ar/zh/ru */
  var M = [
    ['hummus', 0, 28, 1, 0, 'Hummus, sumac oil', 'Chickpeas, tahini and warm pita.', 'حمص بزيت السماق', 'حمص وطحينة مع خبز دافئ.', '漆树油鹰嘴豆泥', '鹰嘴豆、芝麻酱配热皮塔饼。', 'Хумус с сумаком', 'Нут, тахини и тёплая пита.'],
    ['halloumi', 0, 34, 1, 0, 'Halloumi, honey and thyme', 'Grilled, with wild thyme honey.', 'حلوم بالعسل والزعتر', 'مشوي مع عسل الزعتر.', '蜂蜜百里香哈罗米', '炙烤，配野生百里香蜜。', 'Халлуми с мёдом', 'На гриле, с тимьяновым мёдом.'],
    ['fattoush', 0, 32, 1, 0, 'Fattoush, pomegranate', 'Crisp bread, herbs and pomegranate.', 'فتوش بالرمان', 'خبز مقرمش وأعشاب ورمان.', '石榴法图什沙拉', '脆饼、香草与石榴。', 'Фаттуш с гранатом', 'Хрустящий хлеб, зелень и гранат.'],
    ['manakish', 0, 26, 1, 0, 'Za’atar manakish, labneh', 'Fresh from the oven.', 'منقوشة زعتر ولبنة', 'طازجة من الفرن.', '扎阿塔烤饼配浓酸奶', '新鲜出炉。', 'Манакиш с заатаром', 'Прямо из печи, с лабне.'],
    ['machboos', 1, 58, 0, 0, 'Chicken machboos', 'Spiced rice, loomi and crispy onions.', 'مكبوس دجاج', 'أرز بالبهارات واللومي والبصل المقرمش.', '鸡肉马赫布斯', '香料饭、干青柠与脆洋葱。', 'Мачбус с курицей', 'Пряный рис, лууми и хрустящий лук.'],
    ['ouzi', 1, 85, 0, 1, 'Lamb ouzi', 'Slow-cooked lamb with nuts and raisins.', 'أوزي لحم', 'لحم مطهو ببطء مع المكسرات والزبيب.', '慢炖羊肉饭', '慢炖羊肉配坚果与葡萄干。', 'Узи с ягнёнком', 'Томлёный ягнёнок, орехи и изюм.'],
    ['hammour', 1, 78, 0, 0, 'Grilled hammour', 'Saffron rice, lemon and herbs.', 'هامور مشوي', 'أرز بالزعفران مع الليمون والأعشاب.', '炙烤石斑鱼', '藏红花饭、柠檬与香草。', 'Хаммур на гриле', 'Шафрановый рис, лимон и зелень.'],
    ['freekeh', 1, 52, 1, 0, 'Mushroom freekeh', 'Smoked wheat, mushrooms and yoghurt.', 'فريكة بالفطر', 'قمح مدخن مع الفطر واللبن.', '蘑菇青麦饭', '烟熏青麦、蘑菇与酸奶。', 'Фрике с грибами', 'Копчёная пшеница, грибы и йогурт.'],
    ['luqaimat', 2, 24, 1, 0, 'Luqaimat, date syrup', 'Six warm dumplings with sesame.', 'لقيمات بدبس التمر', 'ست لقيمات دافئة بالسمسم.', '椰枣糖浆炸甜球', '六颗热甜球撒芝麻。', 'Лукаймат с финиками', 'Шесть тёплых пончиков с кунжутом.'],
    ['milkcake', 2, 30, 0, 1, 'Saffron milk cake', 'Soft sponge, saffron cream, pistachio.', 'كيكة الحليب بالزعفران', 'كيك إسفنجي بكريمة الزعفران والفستق.', '藏红花牛奶蛋糕', '松软蛋糕、藏红花奶油与开心果。', 'Молочный торт', 'Бисквит, шафрановый крем и фисташки.'],
    ['karak', 3, 9, 0, 0, 'Karak chai', 'Strong tea with cardamom and milk.', 'شاي كرك', 'شاي ثقيل بالهيل والحليب.', '卡拉克奶茶', '浓茶配豆蔻与牛奶。', 'Чай карак', 'Крепкий чай с кардамоном и молоком.'],
    ['lemonade', 3, 18, 1, 0, 'Mint lemonade', 'Fresh lemon, mint and crushed ice.', 'ليمون ونعناع', 'ليمون طازج ونعناع وثلج مجروش.', '薄荷柠檬水', '鲜柠檬、薄荷与碎冰。', 'Мятный лимонад', 'Свежий лимон, мята и лёд.']
  ];
  var LI = { en: 5, ar: 7, zh: 9, ru: 11 };
  function pageLang() { return L[html.lang] ? html.lang : 'en'; }

  /* ── phone state ── */
  var phone = $('#tsPhone'), scr = $('#tsScreen'), tag = $('#tsTag'), stage = $('#tsStage');
  var st = { on: false, view: 'home', dl: pageLang(), cat: 0, veg: false, nonut: false, dish: 0, qty: 1, cart: {}, note: '', called: -1, stamps: 3, stars: 0, done: '', day: 0, time: 1, name: '' };
  var from = 'home';
  function t() { return L[st.dl]; }
  function nm(i) { return M[i][LI[st.dl]]; }
  function ln(i) { return M[i][LI[st.dl] + 1]; }
  function money(n) { return st.dl === 'ar' ? n + ' ' + t().cur : t().cur + ' ' + n; }
  function img(i, c) { return '<img class="' + c + '" src="/assets/nfc/dishes/' + M[i][0] + '.webp" alt="" width="480" height="480" decoding="async">'; }
  function brand() { return st.name || t().brand; }
  function count() { return Object.keys(st.cart).reduce(function (a, k) { return a + st.cart[k]; }, 0); }
  function sum() { return Object.keys(st.cart).reduce(function (a, k) { return a + st.cart[k] * M[k][2]; }, 0); }
  var CH = '<svg class="ph-ch" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  var TICK = '<span class="ph-tick" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>';
  function lines() { return Object.keys(st.cart).map(function (k) { return '<li><b>' + st.cart[k] + '×</b><span>' + nm(k) + '</span><i>' + st.cart[k] * M[k][2] + '</i></li>'; }).join(''); }
  function row(go, label, extra) { return '<button type="button" class="ph-row" data-go="' + go + '"><span>' + label + '</span>' + (extra || '') + CH + '</button>'; }

  var V = {
    home: function () {
      var x = t();
      return '<div class="ph-hero">' + img(4, 'ph-hero-a') + img(2, 'ph-hero-b') + '</div><div class="ph-hi"><small>' + x.hi + '</small><h4>' + esc(brand()) + '</h4><em>' + x.table + '</em></div>' +
        '<div class="ph-rows">' + row('menu', x.menu) + row('order', x.order, count() ? '<b class="ph-n">' + count() + '</b>' : '') + row('call', x.call) + row('loyal', x.loyal) + row('review', x.review) + row('book', x.book) + '</div>';
    },
    menu: function () {
      var x = t(), items = M.map(function (m, i) { return i; }).filter(function (i) { return M[i][1] === st.cat && (!st.veg || M[i][3]) && (!st.nonut || !M[i][4]); });
      return '<div class="ph-tabs" role="group">' + x.cats.map(function (c, i) { return '<button type="button" data-cat="' + i + '" aria-pressed="' + (i === st.cat) + '">' + c + '</button>'; }).join('') + '</div>' +
        '<div class="ph-chips"><button type="button" data-f="veg" aria-pressed="' + st.veg + '">' + x.veg + '</button><button type="button" data-f="nonut" aria-pressed="' + st.nonut + '">' + x.nonut + '</button></div>' +
        '<div class="ph-list">' + (items.length ? items.map(function (i) {
          return '<button type="button" class="ph-item" data-dish="' + i + '">' + img(i, 'ph-th') + '<span class="ph-it"><b>' + nm(i) + '</b><small>' + ln(i) + '</small><em>' + money(M[i][2]) + '</em></span></button>';
        }).join('') : '<p class="ph-none">' + x.none + '</p>') + '</div>';
    },
    dish: function () {
      var x = t(), i = st.dish, m = M[i];
      return '<div class="ph-big">' + img(i, 'ph-bigimg') + '</div><div class="ph-pad"><h4>' + nm(i) + '</h4><p>' + ln(i) + '</p><div class="ph-tags">' + (m[3] ? '<span>' + x.veg + '</span>' : '') + (m[4] ? '<span>' + x.nuts + '</span>' : '') + '</div>' +
        '<div class="ph-buy"><div class="ph-step"><button type="button" data-q="-1" aria-label="' + x.less + '">−</button><b aria-live="polite">' + st.qty + '</b><button type="button" data-q="1" aria-label="' + x.more + '">+</button></div><strong>' + money(m[2] * st.qty) + '</strong></div><button type="button" class="ph-cta" data-act="add">' + x.add + '</button></div>';
    },
    order: function () {
      var x = t(), ks = Object.keys(st.cart);
      if (!ks.length) return '<div class="ph-mid"><h4>' + x.empty + '</h4><button type="button" class="ph-cta" data-go="menu">' + x.see + '</button></div>';
      return '<div class="ph-pad"><h4>' + x.order + '</h4>' + ks.map(function (k) { return '<div class="ph-ol">' + img(k, 'ph-th') + '<span><b>' + nm(k) + '</b><em>' + money(M[k][2] * st.cart[k]) + '</em></span><div class="ph-step"><button type="button" data-c="' + k + '" data-d="-1" aria-label="' + x.less + '">−</button><b>' + st.cart[k] + '</b><button type="button" data-c="' + k + '" data-d="1" aria-label="' + x.more + '">+</button></div></div>'; }).join('') +
        '<input class="ph-in" id="phNote" type="text" maxlength="80" autocomplete="off" placeholder="' + x.note + '" aria-label="' + x.note + '" value="' + esc(st.note) + '"><div class="ph-tot"><span>' + x.total + '</span><b>' + money(sum()) + '</b></div><button type="button" class="ph-cta" data-act="send">' + x.send + '</button></div>';
    },
    sent: function () {
      var x = t();
      return '<div class="ph-pad ph-sent">' + TICK + '<h4>' + x.sent + '</h4><div class="ph-ticket"><div><b>T·07</b><span>' + esc(brand()) + '</span></div><ul>' + st.last + '</ul></div><p>' + x.sentp + '</p></div>';
    },
    call: function () {
      var x = t();
      if (st.called >= 0) return '<div class="ph-mid ph-pulse">' + TICK + '<h4>' + x.coming + '</h4><p>' + x.c[st.called] + '</p></div>';
      return '<div class="ph-pad"><h4>' + x.callq + '</h4><div class="ph-rows ph-rows--in">' + x.c.map(function (c, i) { return '<button type="button" class="ph-row" data-call="' + i + '"><span>' + c + '</span>' + CH + '</button>'; }).join('') + '</div></div>';
    },
    loyal: function () {
      var x = t(), s = '';
      for (var i = 0; i < 8; i++) s += '<i class="' + (i < st.stamps ? 'on' : '') + (i === st.stamps - 1 ? ' new' : '') + '"></i>';
      return '<div class="ph-pad"><div class="ph-card"><b>' + esc(brand()) + '</b><div class="ph-stamps" aria-hidden="true">' + s + '</div><span>' + st.stamps + ' ' + x.stamps + '</span></div><p>' + (st.stamps >= 8 ? x.full : x.again) + '</p><button type="button" class="ph-cta" data-act="stamp"' + (st.stamps >= 8 ? ' disabled' : '') + '>' + x.stampbtn + '</button></div>';
    },
    review: function () {
      var x = t(), s = '';
      for (var i = 1; i < 6; i++) s += '<button type="button" data-star="' + i + '" aria-label="' + i + '/5" aria-pressed="' + (i <= st.stars) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.500l6.400-.8z"/></svg></button>';
      var after = '';
      if (st.done) after = TICK + '<p>' + (st.done === 'good' ? x.shared : x.fixed) + '</p>';
      else if (st.stars >= 4) after = '<p>' + x.good + '</p><button type="button" class="ph-cta" data-act="share">' + x.share + '</button>';
      else if (st.stars) after = '<p>' + x.bad + '</p><textarea class="ph-in" rows="3" maxlength="160" placeholder="' + x.badph + '" aria-label="' + x.badph + '"></textarea><button type="button" class="ph-cta" data-act="fix">' + x.sendfix + '</button>';
      return '<div class="ph-pad ph-rev"><h4>' + x.rq + '</h4><div class="ph-stars">' + s + '</div>' + after + '</div>';
    },
    book: function () {
      var x = t();
      if (st.done === 'held') return '<div class="ph-mid">' + TICK + '<h4>' + x.held + '</h4><p>' + dayName(st.day) + ' · <bdi>' + ['19:00', '20:00', '21:00'][st.time] + '</bdi></p></div>';
      return '<div class="ph-pad"><h4>' + x.when + '</h4><div class="ph-pick">' + [0, 1, 2].map(function (i) { return '<button type="button" data-day="' + i + '" aria-pressed="' + (i === st.day) + '">' + dayName(i) + '</button>'; }).join('') + '</div><div class="ph-pick">' + ['19:00', '20:00', '21:00'].map(function (h, i) { return '<button type="button" data-time="' + i + '" aria-pressed="' + (i === st.time) + '"><bdi>' + h + '</bdi></button>'; }).join('') + '</div><button type="button" class="ph-cta" data-act="hold">' + x.hold + '</button></div>';
    }
  };
  function dayName(i) {
    var d = new Date(); d.setDate(d.getDate() + i + 1);
    try { return new Intl.DateTimeFormat({ en: 'en-GB', ar: 'ar-AE-u-nu-latn', zh: 'zh-CN', ru: 'ru-RU' }[st.dl], { weekday: 'short', day: 'numeric' }).format(d); } catch (_) { return d.getDate() + '/' + (d.getMonth() + 1); }
  }
  function draw(keep) {
    if (!scr) return;
    var x = t(), body = $('.ph-body', scr), top = keep && body ? body.scrollTop : 0;
    scr.dir = st.dl === 'ar' ? 'rtl' : 'ltr'; scr.lang = st.dl;
    phone.classList.toggle('is-on', st.on);
    if (!st.on) { scr.innerHTML = '<button type="button" class="ph-off" data-act="tap"><span class="ph-off-w" aria-hidden="true"><i></i><i></i><i></i></span><b>' + esc(copy('hint', 'Tap the tag')) + '</b></button>'; return; }
    var tray = count() && (st.view === 'menu' || st.view === 'dish') ? '<button type="button" class="ph-tray" data-go="order"><b>' + count() + '</b><span>' + x.view + '</span><em>' + money(sum()) + '</em></button>' : '';
    scr.innerHTML = '<div class="ph-url"><span>' + x.url + '</span></div><div class="ph-top">' +
      (st.view === 'home' ? '<b class="ph-smp">' + x.sample + '</b>' : '<button type="button" class="ph-back" data-act="back">' + CH + x.back + '</button><b class="ph-smp">' + x.sample + '</b>') +
      '<div class="ph-langs" dir="ltr">' + [['en', 'EN'], ['ar', 'ع'], ['zh', '中'], ['ru', 'RU']].map(function (l) { return '<button type="button" data-dl="' + l[0] + '" lang="' + l[0] + '" aria-pressed="' + (l[0] === st.dl) + '">' + l[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="ph-body' + (keep ? '' : ' ph-in-anim') + '" data-view="' + st.view + '" tabindex="0">' + V[st.view]() + '</div>' + tray +
      (st.view === 'home' ? '' : '<button type="button" class="ph-reset" data-act="reset">' + x.reset + '</button>');
    if (top) $('.ph-body', scr).scrollTop = top;
  }
  function go(v) {
    if (v === 'call') st.called = -1;
    if (v === 'review') st.stars = 0;
    st.done = '';
    from = v === 'dish' ? 'menu' : v === 'order' && (st.view === 'menu' || st.view === 'dish') ? 'menu' : 'home';
    st.view = v; draw();
  }
  if (scr) scr.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var d = b.dataset, note = $('#phNote', scr); if (note) st.note = note.value;
    if (d.go) return go(d.go);
    if (d.dl) { st.dl = d.dl; return draw(true); }
    if (d.cat) { st.cat = +d.cat; draw(true); $('.ph-body', scr).scrollTop = 0; return; }
    if (d.f) { st[d.f] = !st[d.f]; return draw(true); }
    if (d.dish) { st.dish = +d.dish; st.qty = 1; return go('dish'); }
    if (d.q) { st.qty = Math.max(1, Math.min(9, st.qty + +d.q)); return draw(true); }
    if (d.c) { var q = st.cart[d.c] + +d.d; if (q < 1) delete st.cart[d.c]; else st.cart[d.c] = Math.min(9, q); return draw(true); }
    if (d.call) { st.called = +d.call; return draw(); }
    if (d.star) { st.stars = +d.star; st.done = ''; return draw(true); }
    if (d.day) { st.day = +d.day; return draw(true); }
    if (d.time) { st.time = +d.time; return draw(true); }
    switch (d.act) {
      case 'tap': return tap();
      case 'back': return go(from);
      case 'reset': st.on = false; st.cart = {}; st.note = ''; st.stamps = 3; draw(); if (innerWidth < 1000) scrollTo({ top: Math.max(0, tag.getBoundingClientRect().top + scrollY - 160), behavior: 'smooth' }); return;
      case 'add': st.cart[st.dish] = Math.min(9, (st.cart[st.dish] || 0) + st.qty); st.cat = M[st.dish][1]; go('menu'); $('.ph-tray', scr).classList.add('is-new'); return;
      case 'send': st.last = lines(); st.cart = {}; st.note = ''; return go('sent');
      case 'stamp': st.stamps = Math.min(8, st.stamps + 1); return draw(true);
      case 'share': st.done = 'good'; return draw(true);
      case 'fix': st.done = 'fix'; return draw(true);
      case 'hold': st.done = 'held'; return draw();
    }
  });

  /* ── the tap: the phone slides onto the tag, copper rings, the screen lights ── */
  var busy = false;
  function reach() {
    var a = tag.getBoundingClientRect(), p = phone.getBoundingClientRect();
    return [a.left + a.width / 2 - (p.left + p.width / 2), a.top + a.height * .62 - p.top];
  }
  function rings() { stage.classList.remove('is-ring'); void stage.offsetWidth; stage.classList.add('is-ring'); }
  function centre() {
    if (innerWidth >= 1000) return;
    var p = phone.parentNode.getBoundingClientRect(), h = phone.offsetHeight;
    scrollTo({ top: p.top + scrollY - Math.max(8, (innerHeight - h) / 2), behavior: 'smooth' });
  }
  function tap(view, opening) {
    if (busy || !phone) return; busy = true; stage.classList.add('is-touched');
    st.on = false; draw();
    var o = reach(), rest = 'translate(0,0) rotate(0deg)', on = 'translate(' + o[0] + 'px,' + o[1] + 'px) rotate(-3deg)';
    var start = opening ? 'translate(' + o[0] * .6 + 'px,' + (innerHeight * .5) + 'px) rotate(3deg)' : rest;
    var inn = opening ? 560 : 420;
    var lit = function () { rings(); try { navigator.userActivation && navigator.userActivation.hasBeenActive && navigator.vibrate && navigator.vibrate(20); } catch (_) {} setTimeout(function () { st.on = true; go(view || 'home'); }, 180); };
    var end = function () { busy = false; };
    if (!phone.animate) { lit(); return end(); }
    phone.classList.add('is-moving');
    phone.animate([{ transform: start }, { transform: on }], { duration: inn, easing: EASE, fill: 'forwards' }).onfinish = function () {
      lit();
      setTimeout(function () {
        var b = phone.animate([{ transform: on }, { transform: rest }], { duration: 700, easing: EASE });
        phone.getAnimations().forEach(function (x) { if (x !== b) x.cancel(); });
        b.onfinish = function () { phone.classList.remove('is-moving'); end(); };
        if (!opening) centre();
      }, 420);
    };
  }
  if (tag) tag.addEventListener('click', function () { tap(); });
  $$('[data-try]').forEach(function (b) {
    b.addEventListener('click', function () {
      var r = phone.getBoundingClientRect();
      scrollTo({ top: Math.max(0, (innerWidth < 1000 ? tag.getBoundingClientRect().top + scrollY - 90 : 0)), behavior: 'smooth' });
      setTimeout(function () { tap(b.getAttribute('data-try')); }, 750);
    });
  });
  var form = $('#tsName');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault(); var i = $('input', form); st.name = i.value.trim().slice(0, 28); i.blur(); st.on = true; go('home'); centre();
  });

  /* ── opening ── */
  function endIntro() { html.classList.remove('ts-intro'); }
  if (html.classList.contains('ts-intro') && scrollY < 40) {
    draw(); phone.style.opacity = 0;
    var skipped = false;
    var skip = $('#tsSkip');
    var t1 = setTimeout(function () { phone.style.opacity = ''; tap('home', true); }, 950);
    var t2 = setTimeout(endIntro, 3300);
    if (skip) skip.addEventListener('click', function () {
      skipped = true; clearTimeout(t1); clearTimeout(t2); phone.style.opacity = '';
      endIntro(); st.on = true; go('home');
    });
  } else { endIntro(); if (scr) { st.on = true; draw(true); } }

  addEventListener("qd:langchange", function () { st.dl = pageLang(); if (scr) draw(true); zhFont(); ph(); });
  function copy(k, fb) { try { return window.QD_SERVICE_PAGE_CONTENT.nfctable[pageLang()][k] || fb; } catch (_) { return fb; } }
  function zhFont() {
    if (html.lang !== 'zh' || $('#tsZh')) return;
    var l = document.createElement('link'); l.id = 'tsZh'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@300;400&family=Noto+Sans+SC:wght@400;500&display=swap'; document.head.appendChild(l);
  }
  zhFont();
  function ph() { var i = $("#tsNameIn"); if (i) i.placeholder = copy("namePh", i.placeholder); }
  ph();

  /* ── header, reveals ── */
  var head = $('#tsHead'), hero = $('#demo');
  /* the header steps away while the table is in use, and returns once past it */
  function onScroll() {
    var past = scrollY > hero.offsetHeight - 90;
    head.classList.toggle('is-solid', past); head.classList.toggle('is-away', !past && scrollY > 24 && !$('#langSwitch').classList.contains('open'));
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var rv = $$('.ts-rv');
  if ('IntersectionObserver' in window) {
    html.classList.add('ts-js');
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { (e.target.__rv || e.target).classList.add('is-in'); io.unobserve(e.target); } }); }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });
    /* the ticket waits hidden behind its slot, so watch the slot, not the ticket */
    rv.forEach(function (el) { var w = el.closest('.ts-slot') || el; w.__rv = el; io.observe(w); });
  }

  /* floor plan + layers share one pattern: a list of buttons lights a part */
  function lighter(root) {
    if (!root) return;
    var bs = $$('[data-pick]', root), ps = $$('[data-part]', root);
    function set(k) { bs.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.pick === k); }); ps.forEach(function (p) { p.classList.toggle('is-lit', p.dataset.part === k); }); }
    bs.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.pick); }); });
    ps.forEach(function (p) { p.addEventListener('click', function () { set(p.dataset.part); }); });
    set(bs[0].dataset.pick);
  }
  lighter($('#tsPlan')); lighter($('#tsLayers'));

  /* ── mobile bar: away while the phone fills the screen and at the closing call ── */
  var bar = $('#tsBar'), end = $('#service-contact');
  if (bar && 'IntersectionObserver' in window) {
    var a = false, z = false, upd = function () { bar.classList.toggle('is-off', a || z); };
    new IntersectionObserver(function (e) { a = e[e.length - 1].intersectionRatio > .8; upd(); }, { threshold: [0, .7, .8, .9, 1] }).observe(phone);
    new IntersectionObserver(function (e) { z = e[e.length - 1].isIntersecting; upd(); }, { threshold: .25 }).observe(end);
  }
})();
