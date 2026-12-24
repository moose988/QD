/* ============================================================================
   QD Systems — homepage internationalization (EN / AR / ZH-Hans / RU)
   - Human-written translations (no machine translation).
   - Engine swaps [data-i18n] text, [data-i18n-html] markup, [data-i18n-ph]
     placeholders; sets <html lang/dir>; wires the language switcher; persists
     the choice; and broadcasts `qd:langchange` so the React work section and the
     demo chat can re-render.
   ========================================================================== */
(function () {
  'use strict';

  var SUPPORTED = ['en', 'ar', 'zh', 'ru'];
  var STORAGE_KEY = 'qd_lang';
  var FLAGS = { en: '🇬🇧', ar: '🇦🇪', zh: '🇨🇳', ru: '🇷🇺' };
  var FLAG_ICONS = { en: 'gb', ar: 'ae', zh: 'cn', ru: 'ru' };
  var FLAG_SVGS = {
    gb: '<svg viewBox="0 0 60 45" focusable="false"><rect width="60" height="45" fill="#012169"/><path d="M0 0l60 45M60 0L0 45" stroke="#fff" stroke-width="9"/><path d="M0 0l60 45M60 0L0 45" stroke="#c8102e" stroke-width="5"/><path d="M30 0v45M0 22.5h60" stroke="#fff" stroke-width="15"/><path d="M30 0v45M0 22.5h60" stroke="#c8102e" stroke-width="9"/></svg>',
    ae: '<svg viewBox="0 0 60 45" focusable="false"><rect width="60" height="45" fill="#fff"/><rect width="15" height="45" fill="#ce1126"/><rect x="15" width="45" height="15" fill="#009739"/><rect x="15" y="30" width="45" height="15" fill="#000"/></svg>',
    cn: '<svg viewBox="0 0 60 45" focusable="false"><rect width="60" height="45" fill="#de2910"/><path d="M14 8l1.8 5.5h5.8l-4.7 3.4 1.8 5.5L14 19l-4.7 3.4 1.8-5.5-4.7-3.4h5.8z" fill="#ffde00"/></svg>',
    ru: '<svg viewBox="0 0 60 45" focusable="false"><rect width="60" height="45" fill="#fff"/><rect y="15" width="60" height="15" fill="#0039a6"/><rect y="30" width="60" height="15" fill="#d52b1e"/></svg>'
  };
  var CODES = { en: 'EN', ar: 'AR', zh: '中文', ru: 'RU' };

  /* ----------------------------------------------------------------------- */
  /* Dictionary                                                              */
  /* ----------------------------------------------------------------------- */
  var DICT = {
    /* nav */
    'nav.work':       { en: 'Work', ar: 'الأعمال', zh: '作品', ru: 'Работы' },
    'nav.demo':       { en: 'Live demo', ar: 'تجربة مباشرة', zh: '在线演示', ru: 'Демо' },
    'nav.build':      { en: 'What we build', ar: 'ماذا نبني', zh: '我们的服务', ru: 'Что мы создаём' },
    'nav.nfc':        { en: 'NFC', ar: 'NFC', zh: 'NFC', ru: 'NFC' },
    'nav.contact':    { en: 'Contact', ar: 'تواصل', zh: '联系我们', ru: 'Контакты' },
    'nav.navigate':   { en: 'Navigate', ar: 'التنقل', zh: '导航', ru: 'Меню' },

    'cta.book':       { en: 'Book a free call', ar: 'احجز مكالمة مجانية', zh: '预约免费通话', ru: 'Бесплатный звонок' },
    'cta.demo':       { en: 'Try the live demo', ar: 'جرّب النموذج المباشر', zh: '体验在线演示', ru: 'Попробовать демо' },
    'cta.services':   { en: 'Explore our services', ar: 'اكتشف خدماتنا', zh: '了解我们的服务', ru: 'Наши услуги' },

    /* hero */
    'hero.avail':     { en: 'Now booking · we take a limited number of builds at a time',
                        ar: 'نستقبل الحجوزات الآن · نعمل على عدد محدود من المشاريع في آنٍ واحد',
                        zh: '现正接受预约 · 我们同期仅承接有限数量的项目',
                        ru: 'Открыта запись · одновременно берём ограниченное число проектов' },
    'hero.h1':        {
      en: '<span class="metal shine hero-line"><span class="word">Websites</span> <span class="word">that</span> <span class="word">win.</span></span><span class="metal hero-line"><span class="word">Systems</span> <span class="word">that</span> <span class="word">run</span></span><span class="metal hero-line"><span class="word">your</span> <span class="word">business.</span></span>',
      ar: '<span class="metal shine hero-line"><span class="word">مواقع</span> <span class="word">تكسب.</span></span><span class="metal hero-line"><span class="word">وأنظمة</span> <span class="word">تُدير</span> <span class="word">عملك.</span></span>',
      zh: '<span class="metal shine hero-line"><span class="word">致胜的网站。</span></span><span class="metal hero-line"><span class="word">驱动业务的系统。</span></span>',
      ru: '<span class="metal shine hero-line"><span class="word">Сайты,</span> <span class="word">которые</span> <span class="word">побеждают.</span></span><span class="metal hero-line"><span class="word">Системы,</span> <span class="word">которые</span> <span class="word">ведут</span> <span class="word">ваш</span> <span class="word">бизнес.</span></span>'
    },
    'hero.check1':    { en: 'World-class custom websites — and the systems behind them. Never templates.',
                        ar: 'مواقع مخصصة بمستوى عالمي — والأنظمة التي تقف خلفها. بلا قوالب جاهزة.',
                        zh: '世界级的定制网站，以及背后的系统。绝不使用模板。',
                        ru: 'Кастомные сайты мирового класса — и системы за ними. Никаких шаблонов.' },
    'hero.check2':    { en: 'NFC menus, booking, order tracking, automation, AI chat & dashboards.',
                        ar: 'قوائم NFC، حجوزات، تتبع طلبات، أتمتة، محادثة ذكية، ولوحات تحكم.',
                        zh: 'NFC 菜单、预订、订单追踪、自动化、AI 聊天与数据看板。',
                        ru: 'NFC-меню, бронирование, отслеживание заказов, автоматизация, AI-чат и дашборды.' },
    'hero.check3':    { en: 'Bilingual EN / AR, built for the UAE.',
                        ar: 'ثنائي اللغة عربي / إنجليزي، مصمم للسوق الإماراتي.',
                        zh: '支持英语 / 阿拉伯语双语，专为阿联酋打造。',
                        ru: 'Двуязычно (EN / AR), создано для рынка ОАЭ.' },
    'hero.ctanote':   { en: 'Free 15-min call · no obligation · we reply within the hour',
                        ar: 'مكالمة مجانية مدتها ١٥ دقيقة · بلا أي التزام · نرد خلال ساعة',
                        zh: '免费 15 分钟通话 · 无任何义务 · 一小时内回复',
                        ru: 'Бесплатный 15-мин звонок · без обязательств · ответим в течение часа' },
    'hero.trust':     { en: 'Trusted by <b>Al Taj Al Malaki</b> · <b>Evo Creation</b> · live in the UAE',
                        ar: 'يثق بنا <b>التاج الملكي</b> · <b>Evo Creation</b> · نشطان في الإمارات',
                        zh: '信赖之选：<b>Al Taj Al Malaki</b> · <b>Evo Creation</b> · 已在阿联酋上线',
                        ru: 'Нам доверяют <b>Al Taj Al Malaki</b> · <b>Evo Creation</b> · уже работают в ОАЭ' },
    'hero.badge.demo.k': { en: 'Working demo', ar: 'نموذج عملي', zh: '真实演示', ru: 'Рабочее демо' },
    'hero.badge.demo.v': { en: '1–3 hrs', ar: '١–٣ ساعات', zh: '1–3 小时', ru: '1–3 часа' },
    'hero.badge.web.k':  { en: 'Website', ar: 'موقع', zh: '网站', ru: 'Сайт' },
    'hero.badge.web.v':  { en: 'In 24h', ar: 'خلال ٢٤ ساعة', zh: '24 小时内', ru: 'За 24 ч' },
    'hero.badge.sys.k':  { en: 'Full system', ar: 'نظام كامل', zh: '完整系统', ru: 'Полная система' },
    'hero.badge.sys.v':  { en: '1–3 days', ar: '١–٣ أيام', zh: '1–3 天', ru: '1–3 дня' },
    'hero.scroll':    { en: 'Scroll', ar: 'مرّر', zh: '向下滚动', ru: 'Листайте' },

    /* ghost marquee */
    'ghost.track':    {
      en: '<b>Websites</b><b class="fill">Booking systems</b><b>Order tracking</b><b class="fill">Automation</b><b>AI chat</b><b class="fill">Dashboards</b><b>Websites</b><b class="fill">Booking systems</b><b>Order tracking</b><b class="fill">Automation</b><b>AI chat</b><b class="fill">Dashboards</b>',
      ar: '<b>مواقع احترافية</b><b class="fill">أنظمة حجز</b><b>تتبّع الطلبات</b><b class="fill">تشغيل العمليات آليًا</b><b>مساعدات ذكية</b><b class="fill">لوحات متابعة</b><b>مواقع احترافية</b><b class="fill">أنظمة حجز</b><b>تتبّع الطلبات</b><b class="fill">تشغيل العمليات آليًا</b><b>مساعدات ذكية</b><b class="fill">لوحات متابعة</b><b>مواقع احترافية</b><b class="fill">أنظمة حجز</b><b>تتبّع الطلبات</b><b class="fill">تشغيل العمليات آليًا</b><b>مساعدات ذكية</b><b class="fill">لوحات متابعة</b><b>مواقع احترافية</b><b class="fill">أنظمة حجز</b><b>تتبّع الطلبات</b><b class="fill">تشغيل العمليات آليًا</b><b>مساعدات ذكية</b><b class="fill">لوحات متابعة</b>',
      zh: '<b>网站</b><b class="fill">预订系统</b><b>订单追踪</b><b class="fill">自动化</b><b>AI 聊天</b><b class="fill">数据看板</b><b>网站</b><b class="fill">预订系统</b><b>订单追踪</b><b class="fill">自动化</b><b>AI 聊天</b><b class="fill">数据看板</b><b>网站</b><b class="fill">预订系统</b><b>订单追踪</b><b class="fill">自动化</b><b>AI 聊天</b><b class="fill">数据看板</b><b>网站</b><b class="fill">预订系统</b><b>订单追踪</b><b class="fill">自动化</b><b>AI 聊天</b><b class="fill">数据看板</b>',
      ru: '<b>Сайты</b><b class="fill">Бронирование</b><b>Отслеживание заказов</b><b class="fill">Автоматизация</b><b>AI-чат</b><b class="fill">Дашборды</b><b>Сайты</b><b class="fill">Бронирование</b><b>Отслеживание заказов</b><b class="fill">Автоматизация</b><b>AI-чат</b><b class="fill">Дашборды</b><b>Сайты</b><b class="fill">Бронирование</b><b>Отслеживание заказов</b><b class="fill">Автоматизация</b><b>AI-чат</b><b class="fill">Дашборды</b><b>Сайты</b><b class="fill">Бронирование</b><b>Отслеживание заказов</b><b class="fill">Автоматизация</b><b>AI-чат</b><b class="fill">Дашборды</b>'
    },

    /* demo */
    'demo.tag':       { en: 'See it work', ar: 'شاهده يعمل', zh: '实际体验', ru: 'Посмотрите в действии' },
    'demo.h2':        { en: 'An assistant that books while you sleep.',
                        ar: 'مساعد يحجز بينما أنت نائم.',
                        zh: '一个在你睡觉时也能接单的助手。',
                        ru: 'Ассистент, который принимает заявки, пока вы спите.' },
    'demo.lead':      { en: 'Not a screenshot — a live example of the assistant handling a customer request.',
                        ar: 'ليست لقطة شاشة — مثال حي للمساعد وهو يتعامل مع طلب عميل.',
                        zh: '这不是截图，而是助手处理真实客户请求的实时演示。',
                        ru: 'Это не скриншот — живой пример того, как ассистент обрабатывает запрос клиента.' },
    'demo.bartitle':  { en: 'QD Booking Assistant', ar: 'مساعد الحجز QD', zh: 'QD 预订助手', ru: 'QD-ассистент бронирования' },
    'demo.live':      { en: 'LIVE', ar: 'مباشر', zh: '实时', ru: 'LIVE' },
    'demo.footnote':  {
      en: 'Tap a question above to try it. On the live site, this same assistant — bilingual EN/AR, capturing every lead — answers <i>your</i> customers 24/7.',
      ar: 'اضغط على سؤال أعلاه لتجربته. على الموقع المباشر، هذا المساعد نفسه — ثنائي اللغة عربي/إنجليزي، يلتقط كل عميل محتمل — يرد على عملائك على مدار الساعة.',
      zh: '点击上方任意问题即可体验。在正式网站上，这个助手（支持英 / 阿双语、捕获每一条线索）全天候为<i>你的</i>客户解答。',
      ru: 'Нажмите на вопрос выше, чтобы попробовать. На рабочем сайте этот же ассистент — двуязычный (EN/AR), фиксирующий каждую заявку — отвечает <i>вашим</i> клиентам круглосуточно.'
    },

    /* proof */
    'proof.tag':      { en: 'Trusted across the UAE', ar: 'موثوق به في الإمارات', zh: '受阿联酋各地信赖', ru: 'Нам доверяют по всему ОАЭ' },
    'proof.stat1':    { en: 'Brands live in the UAE', ar: 'علامات تجارية تعمل في الإمارات', zh: '已上线的阿联酋品牌', ru: 'Брендов работает в ОАЭ' },
    'proof.stat2':    { en: 'Website turnaround', ar: 'مدة تسليم الموقع', zh: '网站交付时间', ru: 'Срок запуска сайта' },
    'proof.stat3':    { en: 'Custom-built, never templates', ar: 'مبنيّ خصيصاً، بلا قوالب جاهزة', zh: '纯定制，绝无模板', ru: 'Только кастом, без шаблонов' },
    'proof.stat4':    { en: 'Reply time', ar: 'زمن الرد', zh: '回复时间', ru: 'Время ответа' },

    /* build */
    'build.tag':      { en: 'What we build', ar: 'ماذا نبني', zh: '我们的服务', ru: 'Что мы создаём' },
    'build.h2':       { en: 'Websites and systems built for how you work.', ar: 'نبني مواقع وأنظمة تناسب طريقة عملك.', zh: '网站与系统，贴合您的工作方式。', ru: 'Сайты и системы для ваших рабочих процессов.' },
    'nfc.tag': { en: 'QD SYSTEMS · NFC SOLUTIONS', ar: 'QD SYSTEMS · حلول NFC', zh: 'QD SYSTEMS · NFC 解决方案', ru: 'QD SYSTEMS · NFC-РЕШЕНИЯ' },
    'nfc.title': { en: 'One tap.<br><span class="metal">Endless possibilities.</span>', ar: 'لمسة واحدة.<br><span class="metal">إمكانات بلا حدود.</span>', zh: '轻轻一触。<br><span class="metal">开启无限可能。</span>', ru: 'Одно касание.<br><span class="metal">Безграничные возможности.</span>' },
    'nfc.lead': { en: 'Turn any table, counter or space into a digital touchpoint. QD Systems NFC tags connect customers to menus, ordering, loyalty, bookings, reviews and more — with just one tap.', ar: 'حوّل أي طاولة أو منضدة أو مساحة إلى نقطة تواصل رقمية. تربط بطاقات QD Systems NFC العملاء بالقوائم والطلبات والولاء والحجوزات والتقييمات والمزيد — بلمسة واحدة.', zh: '将餐桌、柜台或任何空间变成数字触点。QD Systems NFC 标签让顾客轻触即可访问菜单、下单、会员积分、预约、评价等服务。', ru: 'Превратите стол, стойку или любое пространство в цифровую точку контакта. NFC-метки QD Systems одним касанием открывают меню, заказ, программу лояльности, бронирование, отзывы и многое другое.' },
    'nfc.benefit1': { en: 'Instant tap access', ar: 'وصول فوري بلمسة', zh: '轻触即刻访问', ru: 'Мгновенный доступ касанием' },
    'nfc.benefit2': { en: 'No app required', ar: 'لا حاجة إلى تطبيق', zh: '无需安装应用', ru: 'Приложение не нужно' },
    'nfc.benefit3': { en: 'Fully customizable', ar: 'قابل للتخصيص بالكامل', zh: '完全可定制', ru: 'Полная настройка' },
    'nfc.benefit4': { en: 'Works with modern smartphones', ar: 'يعمل مع الهواتف الذكية الحديثة', zh: '适用于现代智能手机', ru: 'Работает с современными смартфонами' },
    'nfc.cta': { en: 'Explore NFC Solutions →', ar: 'اكتشف حلول NFC ←', zh: '了解 NFC 解决方案 →', ru: 'Решения NFC →' },
    'nfc.secondary': { en: 'See what one tap can do', ar: 'اكتشف ما تتيحه لمسة واحدة', zh: '看看轻触能实现什么', ru: 'Что можно сделать касанием' },
    'nfc.caption': { en: 'ENGINEERED FOR A SIMPLE TAP', ar: 'مصمم لتجربة لمس بسيطة', zh: '为轻触体验精心设计', ru: 'ТЕХНОЛОГИЯ ПРОСТОГО КАСАНИЯ' },
    'nfc.flow1': { en: 'TAP', ar: 'المس', zh: '轻触', ru: 'КАСАНИЕ' },
    'nfc.flow2': { en: 'CONNECT', ar: 'اتصل', zh: '连接', ru: 'СВЯЗЬ' },
    'nfc.flow3': { en: 'INTERACT', ar: 'تفاعل', zh: '互动', ru: 'ДЕЙСТВИЕ' },
    'nfc.actions.tag': { en: 'BUILT AROUND YOUR BUSINESS', ar: 'مصمم لاحتياجات عملك', zh: '围绕您的业务打造', ru: 'ДЛЯ ВАШЕГО БИЗНЕСА' },
    'nfc.actions.title': { en: 'What can one tap do?', ar: 'ماذا تتيح لك لمسة واحدة؟', zh: '轻轻一触，能做什么？', ru: 'Что даёт одно касание?' },
    'nfc.menu.title': { en: 'View menu', ar: 'عرض القائمة', zh: '查看菜单', ru: 'Посмотреть меню' },
    'nfc.menu.copy': { en: 'Open a digital menu instantly.', ar: 'افتح قائمة رقمية فورًا.', zh: '即刻打开电子菜单。', ru: 'Мгновенно открыть цифровое меню.' },
    'nfc.order.title': { en: 'Order', ar: 'الطلب', zh: '下单', ru: 'Заказ' },
    'nfc.order.copy': { en: 'Let customers browse and place orders.', ar: 'دع العملاء يتصفحون ويطلبون.', zh: '让顾客浏览并下单。', ru: 'Позвольте клиентам выбирать и заказывать.' },
    'nfc.loyalty.title': { en: 'Loyalty', ar: 'الولاء', zh: '会员奖励', ru: 'Лояльность' },
    'nfc.loyalty.copy': { en: 'Collect points and reward returning customers.', ar: 'اجمع النقاط وكافئ العملاء العائدين.', zh: '积累积分，奖励回头客。', ru: 'Начисляйте баллы и поощряйте постоянных клиентов.' },
    'nfc.service.title': { en: 'Call waiter', ar: 'طلب الخدمة', zh: '呼叫服务员', ru: 'Вызвать официанта' },
    'nfc.service.copy': { en: 'Let guests request service from their table.', ar: 'اسمح للضيوف بطلب الخدمة من طاولتهم.', zh: '让顾客在餐桌旁即可请求服务。', ru: 'Гости могут вызвать персонал прямо к столику.' },
    'nfc.reviews.title': { en: 'Reviews', ar: 'التقييمات', zh: '评价', ru: 'Отзывы' },
    'nfc.reviews.copy': { en: 'Send customers directly to your review page.', ar: 'وجّه العملاء مباشرة إلى صفحة التقييمات.', zh: '直接引导顾客前往评价页面。', ru: 'Направляйте клиентов сразу на страницу отзывов.' },
    'nfc.custom.title': { en: 'Custom actions', ar: 'إجراءات مخصصة', zh: '自定义操作', ru: 'Свои действия' },
    'nfc.custom.copy': { en: 'Connect the tag to whatever your business needs.', ar: 'اربط البطاقة بما يحتاجه عملك.', zh: '让标签连接到业务所需的任何体验。', ru: 'Свяжите метку с нужными вашему бизнесу действиями.' },
    'build.lead':     { en: 'From a custom website to the workflows around it, we build the tools your customers and team need.',
                        ar: 'من موقع مخصص إلى سير العمل المرتبط به، نبني الأدوات التي يحتاجها عملاؤك وفريقك.',
                        zh: '从定制网站到配套工作流程，为您的客户和团队打造所需工具。',
                        ru: 'От сайта на заказ до связанных процессов — создаём инструменты для ваших клиентов и команды.' },
    'build.o1.h':     { en: 'Custom websites', ar: 'مواقع مخصصة', zh: '定制网站', ru: 'Сайты на заказ' },
    'build.o1.p':     { en: 'Custom-designed pages that explain your offer and make it easy for customers to enquire or book.',
                        ar: 'صفحات مصممة خصيصاً لشرح خدماتك وتسهيل الاستفسار أو الحجز على العملاء.',
                        zh: '定制页面清晰介绍您的服务，方便客户咨询或预约。',
                        ru: 'Страницы на заказ понятно представляют ваше предложение и помогают клиентам оставить заявку или записаться.' },
    'build.o2.h':     { en: 'Business systems & dashboards', ar: 'أنظمة ولوحات تحكم للأعمال', zh: '业务系统与仪表板', ru: 'Бизнес-системы и дашборды' },
    'build.o2.p':     { en: 'Booking, order tracking, portals and dashboards shaped around your business workflow.',
                        ar: 'حجوزات وتتبع طلبات وبوابات ولوحات تحكم مصممة وفق سير العمل في نشاطك.',
                        zh: '围绕业务流程设计预约、订单追踪、门户和数据看板。',
                        ru: 'Бронирование, отслеживание заказов, порталы и дашборды с учётом процессов вашего бизнеса.' },
    'build.o3.h':     { en: 'Restaurant & café NFC', ar: 'حلول NFC للمطاعم والمقاهي', zh: '餐厅与咖啡馆 NFC 体验', ru: 'NFC для ресторанов и кафе' },
    'build.o3.p':     { en: 'Let a tap open a menu, ordering, a staff call or loyalty experience for your guests.',
                        ar: 'تتيح اللمسة للضيوف فتح القائمة أو الطلب أو طلب الخدمة أو الوصول إلى برنامج الولاء.',
                        zh: '顾客轻触即可查看菜单、下单、呼叫服务或使用会员服务。',
                        ru: 'Одно касание открывает меню, заказ, вызов персонала или программу лояльности.' },
    'build.o4.h':     { en: 'Automation & AI chat', ar: 'الأتمتة والمحادثة بالذكاء الاصطناعي', zh: '自动化与 AI 对话', ru: 'Автоматизация и AI-чат' },
    'build.o4.p':     { en: 'Connect lead capture, WhatsApp flows and AI chat to practical customer and team workflows.',
                        ar: 'اربط جمع بيانات العملاء وتدفقات واتساب والمحادثة الذكية بسير عمل عملي للفريق والعملاء.',
                        zh: '将线索收集、WhatsApp 流程和 AI 对话融入客户与团队的实际工作流程。',
                        ru: 'Связывайте сбор заявок, сценарии WhatsApp и AI-чат с рабочими процессами команды и клиентов.' },
    'build.more.web': { en: 'Website development', ar: 'تطوير المواقع', zh: '网站开发', ru: 'Разработка сайтов' },
    'build.more.systems': { en: 'Dashboards & systems', ar: 'لوحات التحكم والأنظمة', zh: '仪表板与系统', ru: 'Дашборды и системы' },
    'build.more.nfc': { en: 'Restaurant NFC', ar: 'NFC للمطاعم', zh: '餐厅 NFC', ru: 'NFC для ресторанов' },
    'build.more.ai': { en: 'AI chat & automation', ar: 'المحادثة الذكية والأتمتة', zh: 'AI 对话与自动化', ru: 'AI-чат и автоматизация' },
    'build.events.tag': { en: 'QD EVENTS · DIGITAL INVITATIONS', ar: 'QD EVENTS · دعوات رقمية', zh: 'QD EVENTS · 数字请柬', ru: 'QD EVENTS · ЦИФРОВЫЕ ПРИГЛАШЕНИЯ' },
    'build.events.h': { en: 'A beautiful invitation, backed by event management.', ar: 'دعوة جميلة تدعمها إدارة متكاملة للمناسبة.', zh: '精美请柬，配合活动管理。', ru: 'Красивое приглашение и управление мероприятием.' },
    'build.events.p': { en: 'Create a personalized digital invitation, follow guest replies, plan seating and prepare for arrivals in one connected event workspace.', ar: 'أنشئ دعوة رقمية مخصصة، وتابع ردود الضيوف، وخطط للمقاعد واستعد للاستقبال ضمن مساحة واحدة لإدارة المناسبة.', zh: '创建个性化电子请柬，跟进宾客回复、安排座位，并在一个活动工作区内做好接待准备。', ru: 'Создайте персональное цифровое приглашение, следите за ответами гостей, планируйте рассадку и готовьтесь к прибытию в едином пространстве.' },
    'build.events.link': { en: 'Explore QD Events', ar: 'اكتشف QD Events', zh: '了解 QD Events', ru: 'О QD Events' },

    /* why / compare */
    'why.tag':        { en: 'Why QD', ar: 'لماذا QD', zh: '为什么选择 QD', ru: 'Почему QD' },
    'why.h2':         { en: 'A pretty page, or a system that earns?',
                        ar: 'صفحة جميلة، أم نظام يربح؟',
                        zh: '是漂亮的页面，还是能赚钱的系统？',
                        ru: 'Красивая страница или система, которая зарабатывает?' },
    'why.lead':       { en: 'Most studios stop at the page. We build what happens after the click.',
                        ar: 'معظم الاستوديوهات تتوقف عند الصفحة. نحن نبني ما يحدث بعد النقرة.',
                        zh: '多数工作室止步于页面。我们打造点击之后真正发生的一切。',
                        ru: 'Большинство студий останавливаются на странице. Мы строим то, что происходит после клика.' },
    'why.them.title': { en: 'A typical studio', ar: 'استوديو تقليدي', zh: '普通工作室', ru: 'Обычная студия' },
    'why.them1':      { en: 'Hands you a page, then disappears', ar: 'يسلّمك صفحة ثم يختفي', zh: '交付页面后便消失', ru: 'Отдаёт страницу и исчезает' },
    'why.them2':      { en: 'Templates dressed up as "custom"', ar: 'قوالب جاهزة تُباع بوصفها "تصميم مخصص"', zh: '把模板包装成"定制"', ru: 'Шаблоны под видом «кастома»' },
    'why.them3':      { en: 'No booking, tracking or automation', ar: 'بلا حجز أو تتبع أو أتمتة', zh: '没有预订、追踪或自动化', ru: 'Без бронирования, отслеживания и автоматизации' },
    'why.them4':      { en: 'Weeks of back-and-forth', ar: 'أسابيع من المراسلات المتكررة', zh: '数周来回沟通', ru: 'Недели переписки' },
    'why.them5':      { en: 'English only', ar: 'إنجليزي فقط', zh: '仅支持英文', ru: 'Только английский' },
    'why.us.badge':   { en: 'You', ar: 'أنت', zh: '你', ru: 'Вы' },
    'why.us1':        { en: 'A site plus the system that runs your business', ar: 'موقع بالإضافة إلى النظام الذي يُدير عملك', zh: '网站，外加驱动你业务的系统', ru: 'Сайт плюс система, которая ведёт ваш бизнес' },
    'why.us2':        { en: '100% custom-coded — never a template', ar: 'مبرمَج خصيصاً ١٠٠٪ — بلا قوالب جاهزة', zh: '100% 纯手工编码——绝无模板', ru: '100% кастомный код — никаких шаблонов' },
    'why.us3':        { en: 'Booking, tracking, automation & AI chat built in', ar: 'حجز وتتبع وأتمتة ومحادثة ذكية مدمجة', zh: '内置预订、追踪、自动化与 AI 聊天', ru: 'Бронирование, отслеживание, автоматизация и AI-чат — в комплекте' },
    'why.us4':        { en: 'Live in days, timeline agreed in writing', ar: 'جاهز خلال أيام، بجدول زمني متفق عليه كتابياً', zh: '数日内上线，时间表书面约定', ru: 'Запуск за дни, сроки зафиксированы письменно' },
    'why.us5':        { en: 'Bilingual EN / AR, built for the UAE', ar: 'ثنائي اللغة عربي/إنجليزي، مصمم للإمارات', zh: '支持英 / 阿双语，专为阿联酋打造', ru: 'Двуязычно (EN / AR), создано для ОАЭ' },

    /* how */
    'how.tag':        { en: 'What happens next', ar: 'ماذا يحدث بعد ذلك', zh: '接下来会怎样', ru: 'Что дальше' },
    'how.h2':         { en: 'From hello to live in four steps.', ar: 'من أول تواصل إلى الإطلاق في أربع خطوات.', zh: '从初次接触到上线，只需四步。', ru: 'От «привет» до запуска за четыре шага.' },
    'how.lead':       { en: 'No mystery, no endless meetings — here\'s exactly how it goes.',
                        ar: 'لا غموض، لا اجتماعات لا تنتهي — إليك بالضبط كيف تسير الأمور.',
                        zh: '没有谜团，没有没完没了的会议——下面就是具体流程。',
                        ru: 'Никаких загадок и бесконечных совещаний — вот как всё проходит.' },
    'how.s1.h':       { en: 'Free call', ar: 'مكالمة مجانية', zh: '免费通话', ru: 'Бесплатный звонок' },
    'how.s1.p':       { en: '15 minutes. You tell us the problem; we tell you straight if we can solve it.',
                        ar: '١٥ دقيقة. تخبرنا بالمشكلة، ونخبرك بصراحة إن كنا نستطيع حلها.',
                        zh: '15 分钟。你说明问题，我们直接告诉你能否解决。',
                        ru: '15 минут. Вы рассказываете о задаче — мы честно говорим, решим ли её.' },
    'how.s2.h':       { en: 'Fixed quote', ar: 'عرض سعر ثابت', zh: '固定报价', ru: 'Фиксированная смета' },
    'how.s2.p':       { en: 'One clear scope and price in writing — no hourly games, no surprises.',
                        ar: 'نطاق وسعر واضح كتابياً — بلا ألاعيب بالساعة، بلا مفاجآت.',
                        zh: '一份清晰的范围和价格，白纸黑字——不按小时玩花样，没有意外。',
                        ru: 'Чёткий объём и цена письменно — без почасовых игр и сюрпризов.' },
    'how.s3.h':       { en: 'We build', ar: 'نبني', zh: '我们开发', ru: 'Мы создаём' },
    'how.s3.p':       { en: 'Demo in hours, site in 24h, full system in 1–3 days. You watch it take shape.',
                        ar: 'نموذج خلال ساعات، موقع خلال ٢٤ ساعة، نظام كامل خلال ١–٣ أيام. تشاهده يتشكّل.',
                        zh: '数小时出演示，24 小时出网站，1–3 天出完整系统。你亲眼见证它成形。',
                        ru: 'Демо за часы, сайт за 24 ч, полная система за 1–3 дня. Вы видите, как всё складывается.' },
    'how.s4.h':       { en: 'Go live', ar: 'الإطلاق', zh: '正式上线', ru: 'Запуск' },
    'how.s4.p':       { en: 'We launch, test and support it. You pay the final invoice only when you\'re happy.',
                        ar: 'نطلق ونختبر وندعم. تدفع الفاتورة النهائية فقط عندما تكون راضياً.',
                        zh: '我们上线、测试并提供支持。只有在你满意时才支付尾款。',
                        ru: 'Мы запускаем, тестируем и поддерживаем. Финальный счёт вы оплачиваете, только когда довольны.' },

    /* faq */
    'faq.tag':        { en: 'Questions', ar: 'أسئلة', zh: '常见问题', ru: 'Вопросы' },
    'faq.h2':         { en: 'Everything owners ask us.', ar: 'كل ما يسألنا عنه أصحاب الأعمال.', zh: '老板们最常问的一切。', ru: 'Всё, о чём спрашивают владельцы.' },
    'faq.q6': { en: 'What is QD Systems?', ar: 'ما هي QD Systems؟', zh: 'QD Systems 是什么？', ru: 'Что такое QD Systems?' },
    'faq.a6': { en: 'QD Systems is a Dubai team that designs, builds and runs websites, AI and WhatsApp chatbots, booking systems, restaurant NFC menus, business dashboards and digital event invitations across the UAE.', ar: 'QD Systems فريق في دبي يصمم ويبني ويشغّل المواقع الإلكترونية، والشات بوت الذكي على واتساب، وأنظمة الحجز، ومنيو NFC للمطاعم، ولوحات تحكم الأعمال، والدعوات الإلكترونية في كل الإمارات.', zh: 'QD Systems 是一支迪拜团队，为整个阿联酋设计、开发并运营网站、AI 与 WhatsApp 聊天机器人、预约系统、餐厅 NFC 菜单、业务仪表盘和数字活动请柬。', ru: 'QD Systems — команда из Дубая, которая проектирует, создаёт и ведёт сайты, ИИ- и WhatsApp-чат-ботов, системы записи, NFC-меню для ресторанов, бизнес-дашборды и цифровые приглашения по всем ОАЭ.' },
    'faq.q7': { en: 'Where are you based, and where do you work?', ar: 'أين مقركم وأين تعملون؟', zh: '你们在哪里？服务哪些地区？', ru: 'Где вы находитесь и где работаете?' },
    'faq.a7': { en: 'Our office is in Dubai and we work across the UAE, including Abu Dhabi and Sharjah. Call or WhatsApp us on +971 50 461 1123.', ar: 'مكتبنا في دبي ونعمل في كل الإمارات، ومنها أبوظبي والشارقة. اتصل بنا أو راسلنا على واتساب: ‎+971 50 461 1123.', zh: '我们的办公室在迪拜，服务整个阿联酋，包括阿布扎比和沙迦。电话或 WhatsApp：+971 50 461 1123。', ru: 'Наш офис в Дубае, мы работаем по всем ОАЭ, включая Абу-Даби и Шарджу. Звоните или пишите в WhatsApp: +971 50 461 1123.' },
    'faq.q1':         { en: 'How fast can you really deliver?', ar: 'كم تستغرقون فعلاً في التسليم؟', zh: '你们到底能多快交付？', ru: 'Насколько быстро вы реально сдаёте?' },
    'faq.a1':         { en: 'A working demo in 1–3 hours, a full website in 24 hours, and a complete system in 1–3 days — depending on scope. We commit to your exact timeline in writing before we start.',
                        ar: 'نموذج عملي خلال ١–٣ ساعات، موقع كامل خلال ٢٤ ساعة، ونظام متكامل خلال ١–٣ أيام — حسب النطاق. نلتزم بجدولك الزمني المحدد موثّقاً كتابياً قبل أن نبدأ.',
                        zh: '视范围而定：1–3 小时出可用演示，24 小时出完整网站，1–3 天出完整系统。开工前，我们会以书面形式承诺你的确切时间表。',
                        ru: 'Рабочее демо за 1–3 часа, полный сайт за 24 часа, готовая система за 1–3 дня — в зависимости от объёма. Перед стартом письменно фиксируем точные сроки.' },
    'faq.q2':         { en: 'What if I don\'t like it?', ar: 'ماذا لو لم يعجبني؟', zh: '如果我不满意怎么办？', ru: 'А если мне не понравится?' },
    'faq.a2':         { en: 'You only pay the final invoice once it\'s live and you\'re happy. We refine until it\'s right.',
                        ar: 'تدفع الفاتورة النهائية فقط بعد الإطلاق وعندما تكون راضياً. نُحسّنه حتى ترضى عنه تماماً.',
                        zh: '只有在上线且你满意之后，才支付尾款。我们会不断打磨，直到做对为止。',
                        ru: 'Финальный счёт вы платите, только когда всё запущено и вы довольны. Дорабатываем, пока не будет идеально.' },
    'faq.q3':         { en: 'Do you build in Arabic?', ar: 'هل تبنون بالعربية؟', zh: '你们做阿拉伯语网站吗？', ru: 'Вы делаете на арабском?' },
    'faq.a3':         { en: 'Yes — every build is bilingual EN/AR with full right-to-left support, made for the UAE market.',
                        ar: 'نعم — كل مشروع ثنائي اللغة عربي/إنجليزي مع دعم كامل للكتابة من اليمين لليسار، مصمم للسوق الإماراتي.',
                        zh: '是的——每个项目都支持英语 / 阿拉伯语双语，并完整支持从右到左排版，专为阿联酋市场打造。',
                        ru: 'Да — каждый проект двуязычный (EN/AR) с полной поддержкой письма справа налево, под рынок ОАЭ.' },
    'faq.q4':         { en: 'Is it really custom, or a template?', ar: 'هل هو مخصص فعلاً أم قالب؟', zh: '真的是定制，还是模板？', ru: 'Это правда кастом или шаблон?' },
    'faq.a4':         { en: '100% custom. We design and code from scratch around your business — no themes, no page builders.',
                        ar: 'مخصص ١٠٠٪. نصمم ونبرمج من الصفر حول عملك — بلا ثيمات، بلا أدوات بناء صفحات.',
                        zh: '100% 定制。我们围绕你的业务从零设计与编码——不用主题，不用页面搭建器。',
                        ru: '100% кастом. Проектируем и пишем код с нуля под ваш бизнес — без тем и конструкторов.' },
    'faq.q5':         { en: 'What does it cost?', ar: 'كم التكلفة؟', zh: '费用是多少？', ru: 'Сколько это стоит?' },
    'faq.a5':         {
      en: 'Every project is different, so we don\'t do one-size-fits-all pricing. You get <b style="color:#e8e8ec">one fixed, itemized quote up front</b> — agreed in writing before we start. No hourly games, no hidden fees, and you only pay the final invoice once you\'re happy. Most quotes go out the same day as your free call.',
      ar: 'كل مشروع مختلف، لذلك لا نعتمد تسعيراً موحداً للجميع. تحصل على <b style="color:#e8e8ec">عرض سعر واحد ثابت ومفصّل مقدماً</b> — متفق عليه كتابياً قبل أن نبدأ. بلا تسعير بالساعة، بلا رسوم خفية، ولا تدفع الفاتورة النهائية إلا عند رضاك. معظم العروض تصدر في نفس يوم مكالمتك المجانية.',
      zh: '每个项目都不一样，所以我们不做一刀切的定价。你会预先收到<b style="color:#e8e8ec">一份固定、逐项列明的报价</b>——在开工前以书面确认。不按小时玩花样，没有隐藏费用，满意后才付尾款。多数报价在免费通话当天即可发出。',
      ru: 'Каждый проект уникален, поэтому у нас нет универсального прайса. Вы заранее получаете <b style="color:#e8e8ec">одну фиксированную детализированную смету</b> — согласованную письменно до старта. Без почасовых игр и скрытых платежей, а финальный счёт вы оплачиваете, только когда довольны. Большинство смет отправляем в день бесплатного звонка.'
    },

    /* contact */
    'contact.h2':     {
      en: 'Tell us the problem.<br>We\'ll build the system.',
      ar: 'أخبرنا بالمشكلة.<br>سنبني النظام.',
      zh: '告诉我们问题，<br>我们来打造系统。',
      ru: 'Расскажите о задаче.<br>Мы построим систему.'
    },
    'contact.sub':    { en: 'One free 15-minute call. You leave with a clear plan, timeline, and price — most quotes go out the same day.',
                        ar: 'مكالمة مجانية واحدة مدتها ١٥ دقيقة. تخرج منها بخطة واضحة وجدول زمني وسعر — ومعظم العروض تصدر في نفس اليوم.',
                        zh: '一次免费的 15 分钟通话。你将获得清晰的方案、时间表和价格——多数报价当天即可发出。',
                        ru: 'Один бесплатный 15-минутный звонок. Вы уходите с понятным планом, сроками и ценой — большинство смет отправляем в тот же день.' },
    'contact.call.title':   { en: 'What happens on the call', ar: 'ماذا سيحدث في المكالمة', zh: '通话时会聊些什么', ru: 'О чём поговорим на звонке' },
    'contact.call.step1':   { en: 'Tell us what you need', ar: 'أخبرنا بما تحتاج إليه', zh: '告诉我们你的需求', ru: 'Расскажите, что вам нужно' },
    'contact.call.detail1': { en: 'Share the problem you want to solve.', ar: 'شاركنا المشكلة التي تريد حلها.', zh: '说说你想解决的问题。', ru: 'Расскажите, какую задачу хотите решить.' },
    'contact.call.step2':   { en: 'Discuss a plan and timeline', ar: 'ناقش الخطة والجدول الزمني', zh: '讨论方案和时间安排', ru: 'Обсудим план и сроки' },
    'contact.call.detail2': { en: 'Leave with a clear plan and agreed timing.', ar: 'تخرج بخطة واضحة وجدول زمني متفق عليه.', zh: '明确方案并商定时间安排。', ru: 'Сформулируем понятный план и согласуем сроки.' },
    'contact.call.step3':   { en: 'Understand the proposed price', ar: 'تعرّف على السعر المقترح', zh: '了解拟议价格', ru: 'Узнайте предлагаемую стоимость' },
    'contact.call.detail3': { en: 'Review the price for the agreed scope.', ar: 'راجع السعر المقترح للنطاق المتفق عليه.', zh: '了解约定范围对应的报价。', ru: 'Обсудим стоимость согласованного объёма работ.' },
    'contact.step1':  { en: 'Book', ar: 'احجز', zh: '预约', ru: 'Запись' },
    'contact.step2':  { en: '15-min call', ar: 'مكالمة ١٥ دقيقة', zh: '15 分钟通话', ru: '15-мин звонок' },
    'contact.step3':  { en: 'Your plan & fixed price', ar: 'خطتك وسعر ثابت', zh: '你的方案与固定价格', ru: 'Ваш план и фикс-цена' },
    'contact.note':   { en: 'Free · no obligation · we reply within the hour',
                        ar: 'مجاناً · دون التزام · نرد خلال ساعة',
                        zh: '免费 · 无义务 · 一小时内回复',
                        ru: 'Бесплатно · без обязательств · ответим в течение часа' },
    'contact.wa':     { en: 'Prefer WhatsApp? Message us →', ar: 'هل تُفضّل واتساب؟ راسلنا ←', zh: '更喜欢 WhatsApp？给我们发消息 →', ru: 'Предпочитаете WhatsApp? Напишите →' },
    'contact.eyebrow':{ en: 'QD SYSTEMS · START A BUILD', ar: 'كيودي سيستمز · ابدأ مشروعك', zh: 'QD SYSTEMS · 开始构建', ru: 'QD SYSTEMS · НАЧАТЬ ПРОЕКТ' },
    'contact.whn':    { en: 'What happens next', ar: 'ماذا يحدث بعد ذلك', zh: '接下来的流程', ru: 'Что происходит дальше' },
    'contact.ts1':    { en: 'Book a free call', ar: 'احجز مكالمة مجانية', zh: '预约免费电话', ru: 'Записаться на звонок' },
    'contact.ts1s':   { en: 'Takes 15 min · free', ar: '١٥ دقيقة فقط · مجانية', zh: '仅需 15 分钟 · 免费', ru: '15 мин · бесплатно' },
    'contact.ts2':    { en: 'We review & quote', ar: 'نراجع ونحدد النطاق', zh: '我们审核并报价', ru: 'Изучаем и делаем оффер' },
    'contact.ts2s':   { en: 'Fixed price in writing', ar: 'عرض سعر ثابت كتابياً', zh: '书面固定报价', ru: 'Фиксированная цена письменно' },
    'contact.ts3':    { en: 'You go live', ar: 'موقعك يذهب للإنترنت', zh: '您的网站上线', ru: 'Вы запускаетесь' },
    'contact.ts3s':   { en: 'Demo in hours', ar: 'ديمو في ساعات', zh: '几小时内演示', ru: 'Демо за несколько часов' },
    'contact.reply':  { en: 'Reply time', ar: 'وقت الرد', zh: '回复时间', ru: 'Время ответа' },

    /* footer */
    'footer.copy':    { en: '© {year} QD Systems · Built in the UAE', ar: '© {year} QD Systems · صُنع في الإمارات', zh: '© {year} QD Systems · 在阿联酋打造', ru: '© {year} QD Systems · Сделано в ОАЭ' },
    '404.eyebrow':   { en: 'ERROR 404', ar: 'خطأ 404', zh: '错误 404', ru: 'ОШИБКА 404' },
    '404.title':     { en: 'This page took a wrong turn.', ar: 'يبدو أن هذه الصفحة ضلّت طريقها.', zh: '这个页面走错了方向。', ru: 'Эта страница свернула не туда.' },
    '404.copy':      { en: 'The address may be incorrect, or the page may have moved. Let’s get you back on track.', ar: 'قد يكون العنوان غير صحيح أو ربما انتقلت الصفحة. لنعد بك إلى الصفحة الرئيسية.', zh: '网址可能有误，或者页面已移动。让我们带你回到首页。', ru: 'Возможно, адрес неверен или страница перемещена. Вернёмся на главную.' },
    '404.home':      { en: 'Back to homepage', ar: 'العودة إلى الصفحة الرئيسية', zh: '返回首页', ru: 'На главную' },
    '404.homeAria':  { en: 'Go to the QD Systems homepage', ar: 'الانتقال إلى الصفحة الرئيسية لكيودي سيستمز', zh: '前往 QD Systems 首页', ru: 'Перейти на главную страницу QD Systems' },
    'footer.privacy': { en: 'Privacy Policy', ar: 'سياسة الخصوصية', zh: '隐私政策', ru: 'Конфиденциальность' },
    'footer.terms':   { en: 'Terms & Conditions', ar: 'الشروط والأحكام', zh: '条款与条件', ru: 'Условия использования' },
    'footer.events':  { en: 'Event management', ar: 'إدارة الفعاليات', zh: '活动管理', ru: 'Управление мероприятиями' },
    'footer.services.aria': { en: 'Services', ar: 'الخدمات', zh: '服务', ru: 'Услуги' },
    'svc.more.details': { en: 'More details', ar: 'مزيد من التفاصيل', zh: '更多详情', ru: 'Подробнее' },

    /* booking modal */
    'book.title':     { en: 'Book your free call', ar: 'احجز مكالمتك المجانية', zh: '预约你的免费通话', ru: 'Запишитесь на бесплатный звонок' },
    'book.sub':       { en: '15 minutes, no obligation. Send your details and we\'ll email to confirm we received your request. Our team will contact you to arrange the call.',
                        ar: '١٥ دقيقة، دون التزام. أرسل بياناتك وسنؤكد عبر البريد استلام طلبك. سيتواصل معك فريقنا لترتيب المكالمة.',
                        zh: '15 分钟，无需承诺。提交信息后，我们会通过邮件确认已收到请求，并由团队联系你安排通话。',
                        ru: '15 минут, без обязательств. Мы подтвердим по почте получение заявки, а наша команда свяжется с вами, чтобы договориться о звонке.' },
    'book.name':      { en: 'Name', ar: 'الاسم', zh: '姓名', ru: 'Имя' },
    'book.name.ph':   { en: 'e.g. Ahmed', ar: 'مثال: أحمد', zh: '例如：Ahmed', ru: 'напр. Ахмед' },
    'book.phone':     { en: 'Phone number', ar: 'رقم الهاتف', zh: '电话号码', ru: 'Телефон' },
    'book.email':     { en: 'Email', ar: 'البريد الإلكتروني', zh: '邮箱', ru: 'Эл. почта' },
    'book.purpose':   { en: 'What\'s it about?', ar: 'ما الموضوع؟', zh: '关于什么？', ru: 'О чём речь?' },
    'book.opt.web': { en: 'A new website', ar: 'موقع جديد', zh: '一个新网站', ru: 'Новый сайт' },
    'book.opt.invite': { en: 'Digital invitations', ar: 'الدعوات الرقمية', zh: '电子请柬', ru: 'Цифровые приглашения' },
    'book.opt.photobucket': { en: 'QD Photo Bucket', ar: 'QD Photo Bucket', zh: 'QD Photo Bucket', ru: 'QD Photo Bucket' },
    'book.opt.ai': { en: 'AI chatbot & automation', ar: 'روبوت محادثة ذكي وأتمتة', zh: 'AI 聊天机器人与自动化', ru: 'AI-чат-бот и автоматизация' },
    'book.opt.booking': { en: 'Online booking system', ar: 'نظام حجز إلكتروني', zh: '在线预约系统', ru: 'Система онлайн-бронирования' },
    'book.opt.nfc': { en: 'NFC solutions (menus, business cards)', ar: 'حلول NFC (قوائم الطعام، بطاقات العمل)', zh: 'NFC 解决方案（菜单、名片）', ru: 'Решения NFC (меню, визитки)' },
    'book.opt.dash': { en: 'Business dashboard & systems', ar: 'لوحة تحكم وأنظمة للأعمال', zh: '业务看板与系统', ru: 'Дашборды и системы для бизнеса' },
    'book.opt.unsure': { en: 'Not sure yet — I\'d like advice', ar: 'لست متأكداً بعد — أريد استشارة', zh: '还不确定——想听听建议', ru: 'Пока не уверен — нужен совет' },
    'book.date':      { en: 'Preferred date', ar: 'التاريخ المفضل', zh: '期望日期', ru: 'Желаемая дата' },
    'book.time':      { en: 'Preferred time', ar: 'الوقت المفضل', zh: '期望时间', ru: 'Желаемое время' },
    'book.submit':    { en: 'Send my request →', ar: 'إرسال طلبي ←', zh: '发送请求 →', ru: 'Отправить запрос →' },
    'book.sending':   { en: 'Sending…', ar: 'جارٍ الإرسال…', zh: '正在发送…', ru: 'Отправка…' },
    'book.hint':      { en: 'Free · no obligation · we\'ll contact you to arrange the call',
                        ar: 'مجاناً · دون التزام · سنتواصل معك لترتيب المكالمة',
                        zh: '免费 · 无需承诺 · 我们会联系你安排通话',
                        ru: 'Бесплатно · без обязательств · мы свяжемся с вами и договоримся о звонке' },
    'book.error':     { en: 'We couldn\'t send your request. Please try again shortly, or contact us on WhatsApp:',
                        ar: 'تعذر إرسال طلبك. يرجى المحاولة مجدداً بعد قليل أو التواصل معنا عبر واتساب:',
                        zh: '暂时无法发送请求。请稍后重试，或通过 WhatsApp 联系我们：',
                        ru: 'Не удалось отправить заявку. Попробуйте ещё раз или свяжитесь с нами в WhatsApp:' },
    'book.done.title':{ en: 'Request received', ar: 'تم استلام طلبك', zh: '已收到请求', ru: 'Заявка получена' },
    'book.done.msg':  { en: 'We sent a confirmation to {email}. Our team will contact you to arrange the call. Your preferred date and time are preferences only, not a confirmed appointment.',
                        ar: 'أرسلنا تأكيداً إلى {email}. سيتواصل معك فريقنا لترتيب المكالمة. التاريخ والوقت اللذان اخترتهما هما تفضيلات فقط وليسا موعداً مؤكداً.',
                        zh: '我们已向 {email} 发送确认邮件。团队会联系你安排通话。你选择的日期和时间仅为偏好，并非已确认的预约。',
                        ru: 'Мы отправили подтверждение на {email}. Наша команда свяжется с вами, чтобы договориться о звонке. Выбранные дата и время — это пожелания, а не подтверждённая запись.' },

    /* homepage — positioning pass ("everything digital, one team") */
    "home.nav.how": { en: "How we work", ar: "طريقة عملنا", zh: "合作方式", ru: "Как мы работаем" },
    "home.hero.kicker": { en: "Digitalize your business · Dubai & UAE", ar: "التحول الرقمي لأعمالك · دبي والإمارات", zh: "企业数字化 · 迪拜与阿联酋", ru: "Цифровизация бизнеса · Дубай и ОАЭ" },
    "home.hero.h1": { en: "<span class=\"metal shine hero-line\"><span class=\"word\">Make</span> <span class=\"word\">your</span> <span class=\"word\">business</span> <span class=\"word\">feel</span> <span class=\"word\">premium.</span></span><span class=\"hero-line hero-line--quiet\"><span class=\"word\">Digitally.</span></span>", ar: "<span class=\"metal shine hero-line\"><span class=\"word\">امنح</span> <span class=\"word\">أعمالك</span> <span class=\"word\">حضوراً</span> <span class=\"word\">أرقى.</span></span><span class=\"hero-line hero-line--quiet\"><span class=\"word\">رقمياً.</span></span>", zh: "<span class=\"metal shine hero-line\"><span class=\"word\">让您的企业</span><span class=\"word\">更显高端。</span></span><span class=\"hero-line hero-line--quiet\"><span class=\"word\">从数字化开始。</span></span>", ru: "<span class=\"metal shine hero-line\"><span class=\"word\">Сделайте</span> <span class=\"word\">свой</span> <span class=\"word\">бизнес</span> <span class=\"word\">премиальным.</span></span><span class=\"hero-line hero-line--quiet\"><span class=\"word\">В</span> <span class=\"word\">цифровом</span> <span class=\"word\">мире.</span></span>" },
    "home.hero.sub": { en: "Your website, bookings, NFC, AI chat and dashboards, all built and looked after by one team. You talk to us; we handle everything digital.", ar: "موقعك الإلكتروني وحجوزاتك وبطاقات NFC والمحادثة الذكية ولوحات التحكم، يبنيها ويرعاها فريق واحد. تحدّث إلينا، ونتولّى نحن كل ما هو رقمي.", zh: "网站、预约、NFC、AI 聊天与数据看板，全部由同一个团队打造并长期维护。您只需和我们沟通，所有数字化事务交给我们。", ru: "Сайт, бронирование, NFC, AI-чат и дашборды — всё создаёт и сопровождает одна команда. Вы говорите с нами, а всё цифровое мы берём на себя." },
    "home.hero.secondary": { en: "See what we build", ar: "تعرّف على ما نبنيه", zh: "看看我们做什么", ru: "Что мы создаём" },
    "home.svc.tag": { en: "What we build", ar: "ماذا نبني", zh: "我们的服务", ru: "Что мы создаём" },
    "home.svc.h2": { en: "One team for everything digital.", ar: "فريق واحد لكل ما هو رقمي.", zh: "一个团队，搞定所有数字化。", ru: "Одна команда для всего цифрового." },
    "home.svc.lead1": { en: "Start with what your business needs most.", ar: "ابدأ بما يحتاجه عملك أولاً.", zh: "先从企业最需要的开始。", ru: "Начните с того, что нужнее всего вашему бизнесу." },
    "home.svc.lead2": { en: "Every piece is built to work with the others, and you only ever deal with us.", ar: "كل جزء نبنيه يتكامل مع البقية، وتتعامل معنا وحدنا من البداية إلى النهاية.", zh: "我们打造的每一部分都能彼此协作，而您始终只需对接我们。", ru: "Каждая часть работает вместе с остальными, а общаетесь вы только с нами." },
    "home.how.lead1": { en: "No jargon and no handovers between agencies.", ar: "بلا مصطلحات معقّدة، ولا تنقّل بين الوكالات.", zh: "没有晦涩术语，也不用在多家机构之间来回对接。", ru: "Без жаргона и без передачи между агентствами." },
    "home.how.lead2": { en: "The same people stay with you from the first call.", ar: "الفريق نفسه يرافقك منذ المكالمة الأولى.", zh: "从第一通电话起，始终是同一批人陪伴您。", ru: "С первого звонка с вами одни и те же люди." },
    "home.proof.lead1": { en: "Everything on this page is something we build for clients.", ar: "كل ما تستخدمه في هذه الصفحة نبنيه لعملائنا أيضاً.", zh: "您在本页面用到的一切，都是我们为客户打造的。", ru: "Всё, чем вы пользуетесь на этой странице, мы делаем и для клиентов." },
    "home.svc.lead": { en: "Start with what your business needs most. Every piece is built to work with the others, and you only ever deal with us.", ar: "ابدأ بما يحتاجه عملك أولاً. كل جزء نبنيه يتكامل مع البقية، وتتعامل معنا وحدنا من البداية إلى النهاية.", zh: "先从企业最需要的开始。我们打造的每一部分都能彼此协作，而您始终只需对接我们。", ru: "Начните с того, что нужнее всего вашему бизнесу. Каждая часть работает вместе с остальными, а общаетесь вы только с нами." },
    "home.svc.web.k": { en: "Website", ar: "المواقع الإلكترونية", zh: "网站", ru: "Сайт" },
    "home.svc.web.h": { en: "Get found and trusted", ar: "حضور يُرى ويُوثق به", zh: "被找到，被信任", ru: "Вас находят и вам доверяют" },
    "home.svc.web.p": { en: "A fast, bilingual website that shows customers how good your business really is.", ar: "موقع سريع بلغتين يُظهر لعملائك المستوى الحقيقي لعملك.", zh: "快速的双语网站，让客户看到您企业真正的水准。", ru: "Быстрый двуязычный сайт, который показывает клиентам реальный уровень вашего бизнеса." },
    "home.svc.web.sr": { en: " about website development", ar: " عن تطوير المواقع الإلكترونية", zh: "：网站开发", ru: " о разработке сайтов" },
    "home.svc.book.k": { en: "Booking & NFC", ar: "الحجوزات وNFC", zh: "预约与 NFC", ru: "Бронирование и NFC" },
    "home.svc.book.h": { en: "Take bookings and orders", ar: "استقبل الحجوزات والطلبات", zh: "接收预约与订单", ru: "Принимайте брони и заказы" },
    "home.svc.book.p": { en: "Online booking, ordering and NFC tags that let customers act with a single tap.", ar: "حجز وطلب عبر الإنترنت وبطاقات NFC تتيح لعملائك إتمام ما يريدون بلمسة واحدة.", zh: "在线预约、点单与 NFC 标签，客户轻轻一碰即可完成。", ru: "Онлайн-бронирование, заказы и NFC-метки: клиенту достаточно одного касания." },
    "home.svc.book.sr": { en: " about booking and restaurant NFC", ar: " عن أنظمة الحجز وحلول NFC للمطاعم", zh: "：预约与餐厅 NFC", ru: " о бронировании и NFC для ресторанов" },
    "home.svc.ai.k": { en: "AI chat & automation", ar: "المحادثة الذكية والأتمتة", zh: "AI 聊天与自动化", ru: "AI-чат и автоматизация" },
    "home.svc.ai.h": { en: "Answer customers 24/7", ar: "ردّ على عملائك على مدار الساعة", zh: "全天候回复客户", ru: "Отвечайте клиентам 24/7" },
    "home.svc.ai.p": { en: "An AI assistant and WhatsApp flows that reply, qualify and book while you’re busy.", ar: "مساعد ذكي ومسارات واتساب تردّ على العملاء وتفرزهم وتحجز لهم بينما أنت منشغل.", zh: "AI 助手与 WhatsApp 流程，在您忙碌时自动回复、筛选并完成预约。", ru: "AI-ассистент и сценарии в WhatsApp отвечают, квалифицируют и бронируют, пока вы заняты." },
    "home.svc.ai.sr": { en: " about AI chatbots and automation", ar: " عن روبوتات المحادثة الذكية والأتمتة", zh: "：AI 聊天机器人与自动化", ru: " об AI-чат-ботах и автоматизации" },
    "home.svc.dash.k": { en: "Dashboards", ar: "لوحات التحكم", zh: "数据看板", ru: "Дашборды" },
    "home.svc.dash.h": { en: "See and run your business", ar: "تابع عملك وأدِره بوضوح", zh: "看清并管理您的业务", ru: "Весь бизнес — перед глазами" },
    "home.svc.dash.p": { en: "Orders, bookings and sales in one clear dashboard you can check from your phone.", ar: "الطلبات والحجوزات والمبيعات في لوحة واحدة واضحة تتابعها من هاتفك.", zh: "订单、预约与销售汇集在一个清晰的看板里，用手机随时查看。", ru: "Заказы, брони и продажи на одном понятном дашборде прямо в вашем телефоне." },
    "home.svc.dash.sr": { en: " about business dashboards", ar: " عن لوحات تحكم الأعمال", zh: "：企业数据看板", ru: " о бизнес-дашбордах" },
    "home.svc.events.k": { en: "Events", ar: "الفعاليات", zh: "活动", ru: "Мероприятия" },
    "home.svc.events.h": { en: "Host events", ar: "نظّم فعالياتك", zh: "举办活动", ru: "Проводите мероприятия" },
    "home.svc.events.p": { en: "Digital invitations with guest replies, seating and arrivals, plus QD Photo Bucket: one QR on every table that gathers your guests' photos into one private album.", ar: "دعوات رقمية مع ردود الضيوف وتوزيع المقاعد وتنظيم الوصول، ومعها QD Photo Bucket: رمز QR على كل طاولة يجمع صور ضيوفك في ألبوم خاص واحد.", zh: "数字邀请函、宾客回复、座位安排与到场管理，另有 QD Photo Bucket：每张桌上一个二维码，把宾客的照片汇集到一个私密相册。", ru: "Цифровые приглашения, ответы гостей, рассадка и встреча гостей, а также QD Photo Bucket: QR-код на каждом столе собирает фото гостей в один закрытый альбом." },
    "hm.mk.pbk": { en: "Photo Bucket", ar: "Photo Bucket", zh: "Photo Bucket", ru: "Photo Bucket" },
    "hm.mk.pbk.n": { en: "photos from guests", ar: "صورة من الضيوف", zh: "张宾客照片", ru: "фото от гостей" },
    "home.svc.events.sr": { en: " about event management", ar: " عن إدارة الفعاليات", zh: "：活动管理", ru: " об управлении мероприятиями" },
    "home.svc.more": { en: "Learn more", ar: "اعرف المزيد", zh: "了解更多", ru: "Подробнее" },
    "home.how.tag": { en: "How we work", ar: "طريقة عملنا", zh: "合作方式", ru: "Как мы работаем" },
    "home.how.h2": { en: "Three steps, one team.", ar: "ثلاث خطوات، وفريق واحد.", zh: "三个步骤，一个团队。", ru: "Три шага, одна команда." },
    "home.how.lead": { en: "No jargon and no handovers between agencies. The same people stay with you from the first call.", ar: "بلا مصطلحات معقّدة، ولا تنقّل بين الوكالات. الفريق نفسه يرافقك منذ المكالمة الأولى.", zh: "没有晦涩术语，也不用在多家机构之间来回对接。从第一通电话起，始终是同一批人陪伴您。", ru: "Без жаргона и без передачи между агентствами. С первого звонка с вами одни и те же люди." },
    "home.how.s1.h": { en: "Understand your business", ar: "نفهم عملك", zh: "了解您的业务", ru: "Понимаем ваш бизнес" },
    "home.how.s1.p": { en: "A free call to learn how you work, who your customers are and where time gets lost.", ar: "مكالمة مجانية نتعرّف فيها على طريقة عملك، ومن هم عملاؤك، وأين يضيع وقتك.", zh: "通过一次免费通话，了解您的运营方式、客户是谁，以及时间都耗在了哪里。", ru: "Бесплатный звонок, чтобы понять, как вы работаете, кто ваши клиенты и где теряется время." },
    "home.how.s2.h": { en: "Build the pieces that fit", ar: "نبني ما يناسبك", zh: "打造合适的部分", ru: "Создаём то, что подходит" },
    "home.how.s2.p": { en: "We design and build only what moves your business forward, in English and Arabic.", ar: "نصمّم ونبني فقط ما يدفع عملك إلى الأمام، بالعربية والإنجليزية.", zh: "我们只设计和开发真正推动业务前进的部分，支持英语和阿拉伯语。", ru: "Проектируем и делаем только то, что двигает бизнес вперёд, — на английском и арабском." },
    "home.how.s3.h": { en: "Run and improve with you", ar: "نشغّله ونطوّره معك", zh: "与您一起运营和改进", ru: "Ведём и улучшаем вместе с вами" },
    "home.how.s3.p": { en: "After launch we stay close: we look after it, see what works and keep making it better.", ar: "بعد الإطلاق نبقى قريبين منك: نعتني به، ونرى ما ينجح، ونواصل تحسينه.", zh: "上线后我们不会走开：持续维护，观察哪些有效，并不断优化。", ru: "После запуска мы рядом: поддерживаем, смотрим, что работает, и продолжаем улучшать." },
    "home.how.note.h": { en: "Start with one thing. Add more later.", ar: "ابدأ بخطوة واحدة، وأضِف المزيد لاحقاً.", zh: "先从一件事开始，以后再扩展。", ru: "Начните с одного. Остальное — потом." },
    "home.how.note.p": { en: "Begin with a website or a booking flow. Everything we build connects, so the next piece slots straight in.", ar: "ابدأ بموقع أو بنظام حجز. كل ما نبنيه مترابط، فيأخذ الجزء التالي مكانه بسلاسة.", zh: "可以先做网站或预约流程。我们打造的一切都能互联，下一部分可以直接接入。", ru: "Начните с сайта или онлайн-записи. Всё, что мы делаем, связано между собой, поэтому следующая часть просто встаёт на место." },
    "home.proof.tag": { en: "Proof, not promises", ar: "دليل لا وعود", zh: "用事实说话", ru: "Доказательства, а не обещания" },
    "home.proof.h2": { en: "This site runs on what we sell.", ar: "هذا الموقع يعمل بما نقدّمه لعملائنا.", zh: "本网站就运行在我们提供的方案之上。", ru: "Этот сайт работает на том, что мы продаём." },
    "home.proof.lead": { en: "Everything you are using on this page is something we build for clients. Try it for yourself.", ar: "كل ما تستخدمه في هذه الصفحة نبنيه لعملائنا أيضاً. جرّبه بنفسك.", zh: "您在本页面用到的一切，都是我们为客户打造的。不妨亲自试试。", ru: "Всё, чем вы пользуетесь на этой странице, мы делаем и для клиентов. Попробуйте сами." },
    "home.proof.live": { en: "Live on this page", ar: "يعمل الآن في هذه الصفحة", zh: "本页面实时运行", ru: "Работает на этой странице" },
    "home.proof.chat.h": { en: "AI assistant", ar: "المساعد الذكي", zh: "AI 助手", ru: "AI-ассистент" },
    "home.proof.chat.p": { en: "Ask it anything about QD. It answers in your language, day or night.", ar: "اسأله ما شئت عن QD، فيجيبك بلغتك ليلاً ونهاراً.", zh: "关于 QD 的任何问题都可以问它。它会用您的语言回答，昼夜不停。", ru: "Спросите его о QD что угодно. Он ответит на вашем языке — днём и ночью." },
    "home.proof.chat.cta": { en: "Open the chat", ar: "افتح المحادثة", zh: "打开聊天", ru: "Открыть чат" },
    "home.proof.book.h": { en: "Online booking", ar: "الحجز الإلكتروني", zh: "在线预约", ru: "Онлайн-запись" },
    "home.proof.book.p": { en: "Request a call in under a minute and get an email receipt straight away.", ar: "اطلب مكالمة في أقل من دقيقة، ويصلك إيصال على بريدك فوراً.", zh: "不到一分钟即可申请通话，并立即收到邮件回执。", ru: "Запросите звонок меньше чем за минуту — письмо о принятой заявке придёт сразу." },
    "hm.proof.work.k": { en: "Live today", ar: "تعمل الآن", zh: "正在运行", ru: "Работают сейчас" },
    "hm.proof.work.h": { en: "Real client websites", ar: "مواقع حقيقية لعملائنا", zh: "真实的客户网站", ru: "Настоящие сайты клиентов" },
    "hm.proof.work.p": { en: "Al Taj Al Malaki and Evo Creation run on sites we designed and built. Open them and look around.", ar: "موقعا التاج الملكي وإيفو كرييشن من تصميمنا وتطويرنا. افتحهما وتصفّحهما بنفسك.", zh: "Al Taj Al Malaki 和 Evo Creation 的网站由我们设计和开发。打开看看吧。", ru: "Сайты Al Taj Al Malaki и Evo Creation спроектированы и сделаны нами. Откройте и посмотрите сами." },
    "hm.proof.work.cta": { en: "See our work", ar: "شاهد أعمالنا", zh: "查看作品", ru: "Наши работы" },
    "hm.foot.follow": { en: "Follow us", ar: "تابعنا", zh: "关注我们", ru: "Мы в соцсетях" },
    "ev.follow": { en: "See our latest events and invitations", ar: "شاهد أحدث مناسباتنا ودعواتنا", zh: "查看我们最新的活动与请柬", ru: "Смотрите наши последние события и приглашения" },
    "hm.foot.loc": { en: "Dubai, UAE · Open in Maps", ar: "دبي، الإمارات · افتح الخريطة", zh: "阿联酋迪拜 · 在地图中打开", ru: "Дубай, ОАЭ · Открыть на карте" },
    "hm.hero.ph.design": { en: "Design", ar: "تصميم", zh: "设计", ru: "Дизайн" },
    "hm.hero.ph.build": { en: "Build", ar: "بناء", zh: "开发", ru: "Разработка" },
    "hm.hero.ph.run": { en: "Run", ar: "تشغيل", zh: "运营", ru: "Поддержка" },
    "hm.hero.ph.live": { en: "Live", ar: "مباشر", zh: "已上线", ru: "Работает" },
    "hm.foot.events": { en: "Event management", ar: "إدارة الفعاليات", zh: "活动管理", ru: "Управление мероприятиями" },
    "home.proof.book.cta": { en: "Try booking", ar: "جرّب الحجز", zh: "试试预约", ru: "Попробовать запись" },
    "home.proof.lang.h": { en: "English, Arabic and more", ar: "العربية والإنجليزية وأكثر", zh: "英语、阿拉伯语及更多", ru: "Английский, арабский и не только" },
    "home.proof.lang.p": { en: "Switch this page to Arabic and every line, layout and direction follows.", ar: "بدّل لغة الصفحة، فيتبعها كل سطر وكل تخطيط واتجاه القراءة.", zh: "把本页面切换为阿拉伯语，每一行文字、版式与阅读方向都会随之改变。", ru: "Переключите страницу на арабский — тексты, вёрстка и направление письма перестроятся." },
    "home.proof.lang.cta": { en: "View in Arabic", ar: "اعرض الصفحة بالإنجليزية", zh: "切换为阿拉伯语", ru: "Открыть на арабском" },
    "home.proof.nfc.k": { en: "In our pockets", ar: "في جيوبنا", zh: "随身携带", ru: "Всегда с собой" },
    "home.proof.nfc.h": { en: "NFC business cards", ar: "بطاقات أعمال NFC", zh: "NFC 名片", ru: "NFC-визитки" },
    "home.proof.nfc.p": { en: "Our own cards are NFC: one tap on a phone opens a digital profile and saves our contact.", ar: "بطاقاتنا نفسها تعمل بتقنية NFC: لمسة واحدة بالهاتف تفتح ملفاً رقمياً وتحفظ بيانات التواصل.", zh: "我们自己的名片就是 NFC：手机轻轻一碰，即可打开数字名片并保存联系方式。", ru: "Наши собственные визитки — NFC: одно касание телефоном открывает цифровой профиль и сохраняет контакт." },
    "home.proof.nfc.cta": { en: "See NFC solutions", ar: "اكتشف حلول NFC", zh: "了解 NFC 方案", ru: "NFC-решения" },
    "home.contact.eyebrow": { en: "Free 15-minute call", ar: "مكالمة مجانية لمدة 15 دقيقة", zh: "免费 15 分钟通话", ru: "Бесплатный звонок на 15 минут" },
    "home.contact.h2": { en: "Tell us about your business.<br>We’ll show you what to fix first.", ar: "أخبرنا عن عملك.<br>ونريك ما يستحق البدء به أولاً.", zh: "跟我们聊聊您的生意。<br>我们告诉您应该先改进什么。", ru: "Расскажите о вашем бизнесе.<br>Мы покажем, с чего начать."},
    "home.contact.sub": { en: "A free 15-minute call with the team that would build it. You leave with a clear first step.", ar: "مكالمة مجانية لمدة 15 دقيقة مع الفريق الذي سيبني مشروعك، وتخرج منها بخطوة أولى واضحة.", zh: "与将为您开发的团队进行 15 分钟免费通话，结束时您会得到清晰的第一步。", ru: "Бесплатный 15-минутный звонок с командой, которая будет всё делать. Вы получите понятный первый шаг."},
    /* homepage redesign (Dec 2026) */
    "hm.hero.h1": { en: "Websites, bookings and AI chat for businesses in the UAE.", ar: "مواقع وحجوزات ومحادثة ذكية لأعمال الإمارات.", zh: "为阿联酋企业打造网站、在线预约与 AI 聊天。", ru: "Сайты, бронирование и AI-чат для бизнеса в ОАЭ." },
    "hm.hero.sub": { en: "One Dubai team designs it, builds it and keeps it running, in English and Arabic. You run your business; we handle the digital side.", ar: "فريق واحد في دبي يصمّمها ويبنيها ويتابع تشغيلها، بالعربية والإنجليزية. أنت تدير عملك، ونحن نتولّى الجانب الرقمي.", zh: "由一支迪拜团队设计、开发并长期维护，支持英语和阿拉伯语。您专心经营，数字化交给我们。", ru: "Одна команда в Дубае проектирует, создаёт и поддерживает всё это на английском и арабском. Вы ведёте бизнес, а цифровую часть берём на себя мы." },
    "hm.cta.book": { en: "Book a free call", ar: "احجز مكالمة مجانية", zh: "预约免费通话", ru: "Бесплатный звонок" },
    "hm.cta.short": { en: "Book a call", ar: "احجز مكالمة", zh: "预约通话", ru: "Звонок" },
    "hm.ph.book.t": { en: "Booking confirmed", ar: "تم تأكيد الحجز", zh: "预约已确认", ru: "Бронь подтверждена" },
    "hm.ph.book.d": { en: "Table for 4, tonight at 8:30 pm", ar: "طاولة لأربعة، الليلة 8:30 مساءً", zh: "4 人桌，今晚 20:30", ru: "Стол на 4, сегодня в 20:30" },
    "hm.ph.chat.q": { en: "Are you open on Friday?", ar: "هل أنتم مفتوحون يوم الجمعة؟", zh: "周五营业吗？", ru: "Вы работаете в пятницу?" },
    "hm.ph.chat.a": { en: "Yes, 10 am to 11 pm. Shall I book you a table?", ar: "نعم، من 10 صباحاً حتى 11 مساءً. هل أحجز لك طاولة؟", zh: "营业，上午 10 点到晚上 11 点。需要帮您订位吗？", ru: "Да, с 10:00 до 23:00. Забронировать вам стол?" },
    "hm.ph.chat.c": { en: "Book Friday 8 pm", ar: "احجز الجمعة 8 مساءً", zh: "预约周五 20:00", ru: "Бронь: пятница 20:00" },
    "hm.ph.nfc.t": { en: "Tap to open the menu", ar: "المس لفتح القائمة", zh: "轻触打开菜单", ru: "Коснитесь, чтобы открыть меню" },
    "hm.ph.menu": { en: "Menu", ar: "القائمة", zh: "菜单", ru: "Меню" },
    "hm.toast.order": { en: "New order: AED 186", ar: "طلب جديد: 186 درهم", zh: "新订单：186 迪拉姆", ru: "Новый заказ: 186 AED" },
    "hm.toast.reply": { en: "Customer answered in 3 seconds", ar: "تم الرد على العميل خلال 3 ثوانٍ", zh: "3 秒内回复了客户", ru: "Клиенту ответили за 3 секунды" },
    "hm.svc.h2": { en: "Pick what your business needs first.", ar: "اختر ما يحتاجه عملك أولاً.", zh: "先选您的企业最需要的。", ru: "Начните с того, что нужнее всего." },
    "hm.svc.lead": { en: "Every piece works with the others, so you can start small and add more later.", ar: "كل جزء يعمل مع الآخر، فابدأ بخطوة صغيرة وأضف المزيد لاحقاً.", zh: "每个模块都能互相配合，可以先从小处做起，之后再逐步添加。", ru: "Все части работают вместе: начните с малого и добавляйте остальное позже." },
    "hm.svc.book.k": { en: "Online booking", ar: "الحجز الإلكتروني", zh: "在线预约", ru: "Онлайн-бронирование" },
    "hm.svc.book.h": { en: "Take bookings while you sleep", ar: "استقبل الحجوزات وأنت نائم", zh: "睡觉时也能接预约", ru: "Принимайте брони даже ночью" },
    "hm.svc.book.p": { en: "Customers pick a time, pay if needed and get a confirmation straight away. No back-and-forth calls.", ar: "يختار العميل الموعد، ويدفع إن لزم، ويستلم التأكيد فوراً. دون اتصالات متكررة.", zh: "客户自选时间、按需付款并立即收到确认，无需来回打电话。", ru: "Клиент выбирает время, при необходимости оплачивает и сразу получает подтверждение. Без лишних звонков." },
    "hm.svc.nfc.k": { en: "NFC tags and cards", ar: "بطاقات وملصقات NFC", zh: "NFC 标签与名片", ru: "NFC-метки и визитки" },
    "hm.svc.nfc.h": { en: "One tap brings them to you", ar: "لمسة واحدة توصلهم إليك", zh: "轻轻一碰，直达您", ru: "Одно касание — и клиент у вас" },
    "hm.svc.nfc.p": { en: "Table tags open your menu, cards save your contact and stands collect Google reviews.", ar: "ملصقات الطاولات تفتح قائمتك، والبطاقات تحفظ رقمك، والحوامل تجمع تقييمات Google.", zh: "桌贴打开菜单，名片保存联系方式，立牌收集 Google 评价。", ru: "Метки на столах открывают меню, визитки сохраняют контакт, подставки собирают отзывы в Google." },
    "hm.mk.time": { en: "Choose a time", ar: "اختر الوقت", zh: "选择时间", ru: "Выберите время" },
    "hm.mk.confirm": { en: "Confirm", ar: "تأكيد", zh: "确认", ru: "Подтвердить" },
    "hm.mk.assistant": { en: "Assistant", ar: "المساعد", zh: "助手", ru: "Ассистент" },
    "hm.mk.online": { en: "Online", ar: "متصل", zh: "在线", ru: "В сети" },
    "hm.mk.sales": { en: "Today's sales", ar: "مبيعات اليوم", zh: "今日销售额", ru: "Продажи сегодня" },
    "hm.mk.bookings": { en: "Bookings", ar: "الحجوزات", zh: "预约", ru: "Брони" },
    "hm.mk.orders": { en: "Orders", ar: "الطلبات", zh: "订单", ru: "Заказы" },
    "hm.mk.rsvp": { en: "Guests attending", ar: "ضيوف أكّدوا الحضور", zh: "确认出席的宾客", ru: "Гостей придут" },
    "hm.mk.attend": { en: "Attending", ar: "سأحضر", zh: "出席", ru: "Приду" },
    "hm.mk.invite": { en: "You are invited", ar: "أنتم مدعوون", zh: "诚邀您出席", ru: "Вы приглашены" },
    "hm.mk.reviews": { en: "Google review", ar: "تقييم Google", zh: "Google 评价", ru: "Отзыв в Google" },
    "hm.work.tag": { en: "Our work", ar: "أعمالنا", zh: "我们的作品", ru: "Наши работы" },
    "hm.work.h2": { en: "Live systems, running in the real world.", ar: "أنظمة حقيقية تعمل الآن.", zh: "正在真实运行的系统。", ru: "Живые системы, которые уже работают." },
    "hm.work.lead": { en: "Client projects you can open right now.", ar: "مشاريع لعملائنا يمكنك فتحها الآن.", zh: "客户项目，现在就能打开看看。", ru: "Проекты клиентов, которые можно открыть прямо сейчас." },
    "hm.work.taj": { en: "Event rentals company: customers browse stock, place orders and track deliveries online.", ar: "شركة تأجير مستلزمات الفعاليات: يتصفح العملاء المخزون ويطلبون ويتابعون التوصيل عبر الإنترنت.", zh: "活动租赁公司：客户在线浏览库存、下单并跟踪配送。", ru: "Аренда для мероприятий: клиенты смотрят наличие, оформляют заказ и отслеживают доставку онлайн." },
    "hm.work.evo": { en: "Luxury events studio: a cinematic site that wins clients before the first call.", ar: "استوديو فعاليات فاخرة: موقع سينمائي يقنع العميل قبل أول مكالمة.", zh: "高端活动工作室：电影感网站，在第一通电话前就打动客户。", ru: "Студия премиальных мероприятий: кинематографичный сайт, который убеждает ещё до звонка." },
    "hm.work.client": { en: "Client", ar: "عميل", zh: "客户", ru: "Клиент" },
    "hm.work.demo": { en: "Demo", ar: "نموذج", zh: "演示", ru: "Демо" },
    "hm.work.rest": { en: "Restaurant with menu, cart and admin", ar: "مطعم مع قائمة وسلة ولوحة إدارة", zh: "带菜单、购物车与后台的餐厅", ru: "Ресторан с меню, корзиной и админкой" },
    "hm.work.vel": { en: "Luxury car showroom", ar: "معرض سيارات فاخرة", zh: "豪华汽车展厅", ru: "Шоурум премиальных авто" },
    "hm.work.eg": { en: "Construction company", ar: "شركة مقاولات", zh: "建筑公司", ru: "Строительная компания" },
    "hm.work.open": { en: "Open live site", ar: "افتح الموقع", zh: "打开网站", ru: "Открыть сайт" },
    "hm.faq.tag": { en: "Questions", ar: "أسئلة", zh: "常见问题", ru: "Вопросы" },

    /* intro */
    'intro.loading':  { en: 'Loading experience', ar: 'جارٍ تحميل التجربة', zh: '正在加载体验', ru: 'Загрузка…' }
  };

  /* ----------------------------------------------------------------------- */
  /* Demo-chat data (consumed by the inline demo script in index.html)       */
  /* ----------------------------------------------------------------------- */
  window.QD_DEMO = {
    en: {
      flows: {
        intro: [{ who: 'them', t: 'Hi! Do you have round tables for 200 guests this weekend?' }, { who: 'us', t: 'Yes — 25 round tables available Sat. Want me to hold them?' }, { who: 'them', t: 'Please. And can someone call me?' }, { who: 'us', t: 'Done ✅ Booked a callback for today 4:00 PM.' }, { book: 'Callback booked automatically — while you were reading this.' }],
        avail: [{ who: 'us', t: 'Which date are you looking at?' }, { who: 'them', t: 'Next Friday evening.' }, { who: 'us', t: 'We have availability Fri evening. Shall I pencil you in and send a quote?' }, { book: 'Slot held for Friday — quote on its way.' }],
        quote: [{ who: 'us', t: 'Tell me the package and guest count and I\'ll price it instantly.' }, { who: 'them', t: 'Gold package, 150 guests.' }, { who: 'us', t: 'Gold · 150 guests → AED 18,500, all-in. Want me to lock it?' }, { book: 'Instant quote delivered — no waiting on email.' }],
        lang: [{ who: 'them', t: 'Can you build the site in Arabic?' }, { who: 'us', t: 'Of course — we build in Arabic and English with full RTL support.' }, { book: 'Bilingual EN / AR — handled natively.' }]
      },
      chips: [{ k: 'avail', t: '📅 Check availability' }, { k: 'quote', t: '💸 Get an instant quote' }, { k: 'lang', t: '🌐 Need it in Arabic?' }],
      bookChip: 'Book a free call →'
    },
    ar: {
      flows: {
        intro: [{ who: 'them', t: 'مرحباً! عندكم طاولات دائرية لـ٢٠٠ ضيف هذا الأسبوع؟' }, { who: 'us', t: 'نعم — ٢٥ طاولة دائرية متاحة السبت. أحجزها لك؟' }, { who: 'them', t: 'تمام. وممكن أحد يتصل فيني؟' }, { who: 'us', t: 'تم ✅ حجزت لك مكالمة اليوم الساعة ٤:٠٠ مساءً.' }, { book: 'تم حجز المكالمة تلقائياً — بينما كنت تقرأ هذا.' }],
        avail: [{ who: 'us', t: 'أي تاريخ تفكر فيه؟' }, { who: 'them', t: 'مساء الجمعة القادمة.' }, { who: 'us', t: 'لدينا توفر مساء الجمعة. أحجز لك مبدئياً وأرسل عرض سعر؟' }, { book: 'تم حجز موعد الجمعة — العرض في الطريق.' }],
        quote: [{ who: 'us', t: 'أخبرني بالباقة وعدد الضيوف وأسعّرها فوراً.' }, { who: 'them', t: 'الباقة الذهبية، ١٥٠ ضيف.' }, { who: 'us', t: 'الذهبية · ١٥٠ ضيف ← ١٨٬٥٠٠ درهم شاملة. أثبّتها؟' }, { book: 'عرض سعر فوري — دون انتظار البريد.' }],
        lang: [{ who: 'them', t: 'تقدرون تسوون الموقع بالعربي؟' }, { who: 'us', t: 'أكيد — نبنيه بالعربي والإنجليزي مع دعم كامل للكتابة من اليمين لليسار.' }, { book: 'ثنائي اللغة عربي/إنجليزي — مدعوم أصلاً.' }]
      },
      chips: [{ k: 'avail', t: '📅 تحقق من التوفر' }, { k: 'quote', t: '💸 احصل على عرض فوري' }, { k: 'lang', t: '🌐 تريده بالعربي؟' }],
      bookChip: 'احجز مكالمة مجانية ←'
    },
    zh: {
      flows: {
        intro: [{ who: 'them', t: '你好！这周末有能坐 200 位客人的圆桌吗？' }, { who: 'us', t: '有的——周六有 25 张圆桌可用。需要我先帮你留着吗？' }, { who: 'them', t: '麻烦了。能安排人给我打电话吗？' }, { who: 'us', t: '搞定 ✅ 已为你预约今天下午 4:00 回电。' }, { book: '回电已自动预约——就在你阅读这段话的时候。' }],
        avail: [{ who: 'us', t: '你看的是哪一天？' }, { who: 'them', t: '下周五晚上。' }, { who: 'us', t: '周五晚上有空档。要我先帮你留位并发报价吗？' }, { book: '周五时段已保留——报价马上送达。' }],
        quote: [{ who: 'us', t: '告诉我套餐和人数，我立刻报价。' }, { who: 'them', t: '黄金套餐，150 位。' }, { who: 'us', t: '黄金套餐 · 150 位 → 全包 18,500 迪拉姆。要锁定吗？' }, { book: '即时报价——无需等待邮件。' }],
        lang: [{ who: 'them', t: '你们能做中文版网站吗？' }, { who: 'us', t: '可以——我们的网站默认支持英语和阿拉伯语双语，中文等其他语言可按需添加。' }, { book: '多语言支持——按需提供。' }]
      },
      chips: [{ k: 'avail', t: '📅 查询空档' }, { k: 'quote', t: '💸 获取即时报价' }, { k: 'lang', t: '🌐 需要中文版？' }],
      bookChip: '预约免费通话 →'
    },
    ru: {
      flows: {
        intro: [{ who: 'them', t: 'Здравствуйте! Есть круглые столы на 200 гостей в эти выходные?' }, { who: 'us', t: 'Да — 25 круглых столов свободны в субботу. Забронировать для вас?' }, { who: 'them', t: 'Да, пожалуйста. И может кто-нибудь позвонить мне?' }, { who: 'us', t: 'Готово ✅ Записал обратный звонок на сегодня в 16:00.' }, { book: 'Обратный звонок забронирован автоматически — пока вы это читали.' }],
        avail: [{ who: 'us', t: 'На какую дату смотрите?' }, { who: 'them', t: 'Следующая пятница, вечер.' }, { who: 'us', t: 'В пятницу вечером есть места. Забронировать и прислать смету?' }, { book: 'Слот на пятницу зарезервирован — смета в пути.' }],
        quote: [{ who: 'us', t: 'Назовите пакет и число гостей — посчитаю мгновенно.' }, { who: 'them', t: 'Золотой пакет, 150 гостей.' }, { who: 'us', t: 'Золотой · 150 гостей → 18 500 AED, всё включено. Зафиксировать?' }, { book: 'Мгновенная смета — без ожидания письма.' }],
        lang: [{ who: 'them', t: 'Вы можете сделать сайт на русском?' }, { who: 'us', t: 'Да — наши сайты по умолчанию двуязычные (английский / арабский), а русский и другие языки добавляем по запросу.' }, { book: 'Мультиязычность — по запросу.' }]
      },
      chips: [{ k: 'avail', t: '📅 Проверить даты' }, { k: 'quote', t: '💸 Мгновенная смета' }, { k: 'lang', t: '🌐 Нужно на русском?' }],
      bookChip: 'Бесплатный звонок →'
    }
  };

  /* ----------------------------------------------------------------------- */
  /* Engine                                                                  */
  /* ----------------------------------------------------------------------- */
  function normalize(l) { return SUPPORTED.indexOf(l) >= 0 ? l : 'en'; }

  // A page can pin its language (e.g. /ar is always Arabic so Google indexes it in Arabic).
  var FORCED = document.documentElement.getAttribute('data-force-lang');
  // Every page in the set has one address per language: /restaurant-nfc, /ar/restaurant-nfc, /ru/..., /zh/...
  // so choosing a language moves to that address.
  var PATH = document.documentElement.getAttribute('data-path');
  function urlFor(lang) { return ((lang === 'en' ? '' : '/' + lang) + (PATH === '/' ? '' : PATH)) || '/'; }

  function currentLang() {
    if (FORCED) return normalize(FORCED);
    var l = window.QD_LANG;
    if (!l) {
      try { l = localStorage.getItem(STORAGE_KEY); } catch (e) {}
      if (!l) { var n = (navigator.language || 'en').toLowerCase(); l = n.indexOf('ar') === 0 ? 'ar' : n.indexOf('zh') === 0 ? 'zh' : n.indexOf('ru') === 0 ? 'ru' : 'en'; }
    }
    return normalize(l);
  }

  // Public string getter for inline scripts (e.g. booking confirmation).
  window.qdT = function (key) {
    var entry = DICT[key];
    return entry ? (entry[currentLang()] || entry.en).replace(/\{year\}/g, String(new Date().getFullYear())) : '';
  };

  function applyTranslations(lang) {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var e = DICT[key];
      if (!e) return;
      var val = (e[lang] || e.en).replace(/\{year\}/g, String(new Date().getFullYear()));
      if (val != null && el.textContent !== val) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      var e = DICT[key];
      if (!e) return;
      var val = (e[lang] || e.en).replace(/\{year\}/g, String(new Date().getFullYear()));
      var stamp = lang + ':' + key;
      if (val != null && el.getAttribute('data-i18n-applied') !== stamp) {
        el.innerHTML = val;
        el.setAttribute('data-i18n-applied', stamp);
      }
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-ph');
      var e = DICT[key];
      if (!e) return;
      var val = e[lang] || e.en;
      if (val != null && el.getAttribute('placeholder') !== val) el.setAttribute('placeholder', val);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      var e = DICT[key];
      if (!e) return;
      var val = (e[lang] || e.en).replace(/\{year\}/g, String(new Date().getFullYear()));
      if (val != null && el.getAttribute('aria-label') !== val) el.setAttribute('aria-label', val);
    });
  }

  function restaggerWords() {
    document.querySelectorAll('.hero .word').forEach(function (w, i) {
      w.style.transitionDelay = (0.05 + i * 0.06) + 's';
    });
  }

  function getLangCode(lang) {
    lang = normalize(lang);
    return CODES[lang] || CODES.en;
  }

  function getLangFlag(lang) {
    lang = normalize(lang);
    return FLAGS[lang] || FLAGS.en;
  }

  function getLangFlagIcon(lang) {
    lang = normalize(lang);
    return FLAG_ICONS[lang] || FLAG_ICONS.en;
  }

  function renderLangFlag(lang) {
    var icon = getLangFlagIcon(lang);
    return '<span class="lang-flag" data-flag-icon="' + icon + '" aria-hidden="true">' + (FLAG_SVGS[icon] || FLAG_SVGS.gb) + '</span>';
  }

  function updateSwitcherUI(lang) {
    lang = normalize(lang);
    var cur = document.getElementById('langCur');
    if (cur) cur.innerHTML = renderLangFlag(lang) + ' ' + getLangCode(lang);
    document.querySelectorAll('#langMenu [data-lang], #navMobileLangs [data-lang]').forEach(function (b) {
      var itemLang = normalize(b.getAttribute('data-lang'));
      b.classList.toggle('active', itemLang === lang);
      b.setAttribute('aria-selected', itemLang === lang ? 'true' : 'false');
    });
  }

  var PAGE_TITLES = {
    en: 'QD Systems · Websites & systems for UAE businesses',
    ar: 'QD Systems · مواقع وأنظمة لأعمال الإمارات',
    zh: 'QD Systems · 为阿联酋企业打造的网站与系统',
    ru: 'QD Systems · Сайты и системы для бизнеса в ОАЭ',
    '404': {
      en: 'Page not found · QD Systems',
      ar: 'الصفحة غير موجودة · QD Systems',
      zh: '页面未找到 · QD Systems',
      ru: 'Страница не найдена · QD Systems'
    }
  };

  function setLang(lang, persist) {
    lang = normalize(lang);
    if (persist && PATH && lang !== normalize(FORCED || 'en')) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
      location.href = urlFor(lang);
      return;
    }
    window.QD_LANG = lang;
    var d = document.documentElement;
    d.lang = lang;
    d.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    var pageTitles = PAGE_TITLES[document.documentElement.getAttribute('data-page')];
    if (pageTitles && pageTitles[lang]) document.title = pageTitles[lang];
    else if (PAGE_TITLES[lang]) document.title = PAGE_TITLES[lang];
    if (persist) { try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {} }
    applyTranslations(lang);
    restaggerWords();
    updateSwitcherUI(lang);
    window.dispatchEvent(new CustomEvent('qd:langchange', { detail: { lang: lang } }));
  }
  window.qdSetLang = function (l) { setLang(l, true); };

  /* ---- switcher wiring ---- */
  function wireSwitcher() {
    var btn = document.getElementById('langBtn');
    var menu = document.getElementById('langMenu');
    var sw = document.getElementById('langSwitch');
    if (btn && menu && sw) {
      var close = function () { sw.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = sw.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      menu.querySelectorAll('[data-lang]').forEach(function (b) {
        b.addEventListener('click', function (e) {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return; // real links: open in a new tab as usual
          e.preventDefault(); setLang(b.getAttribute('data-lang'), true); close();
        });
      });
      document.addEventListener('click', function (e) { if (!sw.contains(e.target)) close(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    }
    var mob = document.getElementById('navMobileLangs');
    if (mob) mob.querySelectorAll('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
    });
  }

  /* ---- injected styles: switcher + RTL + CJK fallback ---- */
  function injectStyles() {
    var css = [
      /* language switcher */
      '.lang-switch{position:relative}',
      '.lang-btn{display:inline-flex;align-items:center;gap:7px;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:rgba(255,255,255,.03);color:var(--muted);font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:background .2s,border-color .2s,color .2s;-webkit-tap-highlight-color:transparent}',
      '.lang-btn:hover{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.22);color:var(--fg)}',
      '.lang-cur{letter-spacing:.04em;display:inline-flex;align-items:center;gap:6px}',
      '.lang-flag{display:inline-flex;align-items:center;justify-content:center;width:1.35em;height:1em;min-width:1.2em;line-height:1;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",system-ui,sans-serif;flex-shrink:0;border-radius:2px;overflow:hidden}',
      '.lang-flag svg{display:block;width:100%;height:100%}',
      '.lang-menu [data-lang],.nav-mobile-langs button{display:flex;align-items:center;gap:10px;white-space:nowrap}',
      '.lang-menu{position:absolute;top:calc(100% + 8px);right:0;min-width:158px;padding:6px;border:1px solid var(--line);border-radius:14px;background:linear-gradient(180deg,rgba(22,22,28,.99),rgba(12,12,14,.99));box-shadow:0 24px 60px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.05);opacity:0;transform:translateY(-8px) scale(.97);pointer-events:none;transition:opacity .2s var(--ease),transform .2s var(--ease);z-index:10001}',
      '[dir="rtl"] .lang-menu{right:auto;left:0}',
      '.lang-switch.open .lang-menu{opacity:1;transform:none;pointer-events:auto}',
      '.lang-menu [data-lang]{text-decoration:none;box-sizing:border-box;width:100%;text-align:left;padding:10px 12px;border:0;border-radius:9px;background:none;color:var(--muted);font-family:inherit;font-size:14px;cursor:pointer;transition:background .15s,color .15s}',
      '[dir="rtl"] .lang-menu [data-lang]{text-align:right}',
      '.lang-menu [data-lang]:hover{background:rgba(255,255,255,.06);color:var(--fg)}',
      '.lang-menu [data-lang].active{color:var(--fg);background:rgba(255,255,255,.04)}',
      '.lang-menu [data-lang].active::after{content:"✓";margin-left:auto;color:var(--live)}',
      '[dir="rtl"] .lang-menu [data-lang].active::after{margin-left:0;margin-right:auto}',
      '@media(max-width:880px){.lang-btn{height:44px;padding:0 10px;border-radius:12px;gap:5px;font-size:12px;background:rgba(255,255,255,.06)}.lang-btn svg{width:15px;height:15px}.lang-menu{min-width:148px}.nav-mobile-langs{display:none}}',
      /* mobile language buttons (inside the mobile menu — hidden; switcher sits in the header) */
      '.nav-mobile-langs{display:flex;flex-wrap:wrap;gap:8px;padding:14px 16px 6px;margin-top:6px;border-top:1px solid var(--line)}',
      '.nav-mobile-langs button{flex:1 1 40%;min-height:44px;padding:0 12px;border:1px solid var(--line);border-radius:11px;background:rgba(255,255,255,.03);color:var(--muted);font-family:inherit;font-size:14px;font-weight:600;cursor:pointer;-webkit-tap-highlight-color:transparent}',
      '.nav-mobile-langs button.active{background:var(--silver);color:#0a0a0b;border-color:transparent}',
      /* CJK fallback so Chinese renders cleanly even though Inter/Space Grotesk lack CJK glyphs */
      'html[lang="zh"] body,html[lang="zh"] h1,html[lang="zh"] h2,html[lang="zh"] h3,html[lang="zh"] .disp{font-family:"Space Grotesk",Inter,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif}',
      /* Cyrillic fallback — Space Grotesk has no Cyrillic, so without this RU headlines drop to a serif (Times) and look broken */
      'html[lang="ru"] h1,html[lang="ru"] h2,html[lang="ru"] h3,html[lang="ru"] .disp,html[lang="ru"] .ghost b,html[lang="ru"] .marquee span,html[lang="ru"] #intro .mk,html[lang="ru"] .stat .n,html[lang="ru"] .badge .v,html[lang="ru"] .brand b,html[lang="ru"] .nav-mobile-links a,html[lang="ru"] .qa button,html[lang="ru"] .col h4,html[lang="ru"] .modal h3,html[lang="ru"] .quote p,html[lang="ru"] .trustrow b{font-family:Inter,system-ui,sans-serif}',
      /* ---- RTL adjustments (Arabic) ---- */
      '[dir="rtl"] .lead,[dir="rtl"] .sub,[dir="rtl"] .check,[dir="rtl"] .offer,[dir="rtl"] .step,[dir="rtl"] .qa button,[dir="rtl"] .qa .ans p,[dir="rtl"] .col li,[dir="rtl"] .col h4,[dir="rtl"] .badge,[dir="rtl"] .modal,[dir="rtl"] .modal label{text-align:right}',
      '[dir="rtl"] .modal .mx{right:auto;left:16px}',
      '[dir="rtl"] .modal select{background-position:18px 19px,13px 19px}',
      '[dir="rtl"] .iwork-result{border-left:0;border-right:2px solid rgba(53,210,126,.45);padding-left:0;padding-right:10px}',
      '[dir="rtl"] .qform{text-align:right}',
      /* Keep the scrolling keyword ribbon LTR in Arabic so its -50% loop stays seamless
         (each Arabic word still renders RTL internally; only the marquee flow is LTR). */
      '[dir="rtl"] .ghost{direction:ltr;text-align:left}',
      '[dir="rtl"] .ghost .track{direction:ltr;animation-duration:22s}',
      '[dir="rtl"] .marquee{direction:ltr;text-align:left}',
      '[dir="rtl"] .marquee .track{direction:ltr}',
      /* Arabic ribbon fix: a 1px outline on connected Arabic script is nearly invisible,
         so every second (stroked) word vanished and the banner looked broken/gappy.
         Give those words a faint solid fill instead, drop the negative letter-spacing
         (it clips Arabic ligatures), and tighten the gap between words. */
      '[dir="rtl"] .ghost b{-webkit-text-stroke:0;color:rgba(244,244,246,.26);letter-spacing:0;margin-right:44px}',
      '[dir="rtl"] .ghost b.fill{color:transparent}',
      '[dir="rtl"] h1,[dir="rtl"] h2,[dir="rtl"] h3,[dir="rtl"] .disp{letter-spacing:0}',
      'html[lang="zh"] .ghost .track{animation-duration:18s}',
      'html[lang="ru"] .ghost .track{animation-duration:27s}',
      /* Hero mirror for Arabic: text anchored on the RIGHT, 3D object on the LEFT,
         readability gradient flipped to sit under the right-hand text. */
      '[dir="rtl"] .hero-col{align-items:flex-start;text-align:right}',
      '[dir="rtl"] .cta-row,[dir="rtl"] .speed,[dir="rtl"] .checks{justify-content:flex-start}',
      '[dir="rtl"] .qd-hero::before{transform:scaleX(-1)}',
      '@media(min-width:981px){[dir="rtl"] #gl{left:auto;right:34vw}}',
      '@media(min-width:981px) and (max-width:1280px){[dir="rtl"] #gl{left:auto;right:52vw}}',
      '@media(min-width:981px) and (max-width:1100px){[dir="rtl"] #gl{left:auto;right:46vw}}'
    ].join('\n');
    var s = document.createElement('style');
    s.id = 'qd-i18n-styles';
    s.textContent = css;
    document.head.appendChild(s);
  }

  /* ---- boot ---- */
  function boot() {
    injectStyles();
    wireSwitcher();
    setLang(currentLang(), false);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
