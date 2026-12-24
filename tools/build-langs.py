#!/usr/bin/env python3
"""Build the Arabic, Russian and Chinese pages (/ar, /ru, /zh and their services) from the English ones,
then write sitemap.xml.

Google can only index a language if it exists as real HTML at its own address, so this script bakes the
translations (i18n.js and each page's own copy file) into ar/, ru/ and zh/.

Run it after every change to index.html, a service page, i18n.js or a copy file:
    python3 -I tools/build-langs.py
Needs: python3 with beautifulsoup4, and node.
"""
import datetime, json, re, subprocess, pathlib
from bs4 import BeautifulSoup

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://www.qdsystems.ae'

COPY_FILES = {'website-development': 'web-bench-copy.js', 'restaurant-nfc': 'nfc-table-copy.js', 'business-dashboards': 'line-board-copy.js',
              'ai-automation': 'ai-copy-text.js', 'event-management': 'event-management-copy.js'}
LANGS = {
    'ar': {'dir': 'rtl', 'locale': 'ar_AE', 'skip': 'انتقل إلى المحتوى',
        'desc': 'QD Systems فريق في دبي لتصميم المواقع الإلكترونية وشات بوت واتساب الذكي وأنظمة الحجز ومنيو NFC ولوحات التحكم والدعوات الإلكترونية في كل الإمارات.',
        'names': {'website-development': 'تصميم وتطوير المواقع الإلكترونية', 'restaurant-nfc': 'منيو إلكتروني ووسوم NFC للمطاعم', 'business-dashboards': 'داشبورد وأنظمة إدارة أعمال مخصصة',
                  'ai-automation': 'شات بوت ذكي وواتساب وأتمتة الأعمال', 'event-management': 'دعوات زواج ومناسبات إلكترونية وإدارة الضيوف'}},
    'ru': {'dir': 'ltr', 'locale': 'ru_RU', 'skip': 'Перейти к содержанию',
        'desc': 'QD Systems, команда в Дубае: разработка сайтов, чат-боты WhatsApp с ИИ, системы записи, NFC-меню, дашборды и электронные приглашения по всем ОАЭ.',
        'names': {'website-development': 'Разработка сайтов и веб-дизайн', 'restaurant-nfc': 'NFC-меню и электронное меню для ресторанов', 'business-dashboards': 'Дашборды и бизнес-системы на заказ',
                  'ai-automation': 'Чат-боты WhatsApp с ИИ и автоматизация бизнеса', 'event-management': 'Электронные приглашения на свадьбу и мероприятия'}},
    'zh': {'dir': 'ltr', 'locale': 'zh_CN', 'skip': '跳到主要内容',
        'desc': 'QD Systems 是迪拜的数字团队，为阿联酋企业提供网站开发、AI 与 WhatsApp 聊天机器人、预约系统、餐厅 NFC 菜单、企业仪表盘和电子请柬。',
        'names': {'website-development': '网站开发与网页设计', 'restaurant-nfc': '餐厅 NFC 菜单与电子菜单', 'business-dashboards': '企业仪表盘与业务系统定制',
                  'ai-automation': 'WhatsApp 与 AI 聊天机器人及业务自动化', 'event-management': '电子婚礼请柬与活动邀请函'}},
}

# 1) Read the dictionary out of i18n.js (it lives inside a closure, so expose it for this run only).
src = (ROOT / 'i18n.js').read_text()
src = src.replace('  var DICT = {', '  var DICT = globalThis.__DICT = {', 1)
js = """
const doc={documentElement:{getAttribute:()=>null,setAttribute(){},classList:{add(){},toggle(){}}},
 querySelectorAll:()=>[],getElementById:()=>null,addEventListener(){},readyState:'loading',querySelector:()=>null};
globalThis.window=globalThis;globalThis.document=doc;globalThis.navigator={language:'en'};
globalThis.localStorage={getItem:()=>null,setItem(){}};globalThis.addEventListener=()=>{};
globalThis.CustomEvent=function(){};globalThis.location={pathname:'/'};
""" + src + "\nprocess.stdout.write(JSON.stringify(globalThis.__DICT));"
DICT = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)

def tr(key):
    e = DICT.get(key)
    if not e: return None
    return (e.get(LANG) or e.get('en')).replace('{year}', '2026')

for LANG, C in LANGS.items():
    HOME = SITE + '/' + LANG
    page = (ROOT / 'index.html').read_text()
    soup = BeautifulSoup(page, 'html.parser')
    H = soup.html
    H['lang'] = LANG; H['dir'] = C['dir']; H['data-force-lang'] = LANG

    # 2) Swap every translatable string.
    for el in soup.select('[data-i18n]'):
        v = tr(el['data-i18n'])
        if v is not None: el.string = v
    for el in soup.select('[data-i18n-html]'):
        v = tr(el['data-i18n-html'])
        if v is not None:
            el.clear(); el.append(BeautifulSoup(v, 'html.parser'))
            el['data-i18n-applied'] = LANG + ':' + el['data-i18n-html']
    for el in soup.select('[data-i18n-ph]'):
        v = tr(el['data-i18n-ph'])
        if v is not None: el['placeholder'] = v
    for el in soup.select('[data-i18n-aria]'):
        v = tr(el['data-i18n-aria'])
        if v is not None: el['aria-label'] = v

    # Homepage-only strings live in the inline T object of index.html.
    m = re.search(r"var T=(\{.*?\n  \});", page, re.S)
    T = {k: v[LANG] for k, v in json.loads(subprocess.run(['node', '-e', 'process.stdout.write(JSON.stringify((' + m.group(1) + ')))'],
        capture_output=True, text=True, check=True).stdout).items()}
    for el in soup.select('[data-home-t]'):
        if el['data-home-t'] in T: el.string = T[el['data-home-t']]

    # Strings without a dictionary key.
    skip = soup.select_one('a.skip')
    if skip: skip.string = C['skip']
    done = soup.find(id='bDoneMsg')
    if done and tr('book.done.msg'): done.string = tr('book.done.msg').replace(' {email}', '').replace('{email}', '')
    # The early language script must not switch this page to another language.
    for sc in soup.find_all('script'):
        if sc.string and "localStorage.getItem('qd_lang')" in sc.string and 'supported' in sc.string:
            sc.string = sc.string.replace("var l=localStorage.getItem('qd_lang');", "var l='%s';" % LANG)

    # 3) Head: title, description, canonical, hreflang, social tags.
    title = T.get('title', 'QD Systems')
    desc = C['desc']
    soup.title.string = title
    def meta(attr, name, val):
        t = soup.find('meta', attrs={attr: name})
        if t: t['content'] = val
    meta('name', 'description', desc)
    meta('property', 'og:title', title); meta('name', 'twitter:title', title)
    meta('property', 'og:description', desc); meta('name', 'twitter:description', desc)
    meta('property', 'og:url', HOME); meta('property', 'og:locale', C['locale'])
    soup.find('link', rel='canonical')['href'] = HOME

    # 4) Structured data: same business, FAQ that matches the visible answers.
    ld = soup.find('script', type='application/ld+json')
    data = json.loads(ld.string)
    for n in data['@graph']:
        if n['@type'] == 'FAQPage':
            n['@id'] = HOME + '#faq'; n['inLanguage'] = LANG
            pairs = [('faq.q%d' % i, 'faq.a%d' % i) for i in (6, 2, 3, 4, 5, 7)]
            n['mainEntity'] = [{"@type":"Question","name":tr(q),"acceptedAnswer":{"@type":"Answer",
                "text":re.sub('<[^>]+>','',tr(a))}} for q,a in pairs]
        if n['@type'] == 'WebPage':
            n.update({'@id': HOME + '#webpage', 'url': HOME, 'name': title, 'description': desc, 'inLanguage': LANG})
    ld.string = json.dumps(data, ensure_ascii=False, indent=1)

    # 5) Paths: make relative links absolute so they work from /ar, /ru and /zh.
    for tag, attr in (('img','src'),('script','src'),('link','href'),('a','href'),('source','srcset')):
        for el in soup.find_all(tag):
            v = el.get(attr)
            if v and not re.match(r'^(https?:|/|#|mailto:|tel:|data:|javascript:)', v):
                el[attr] = '/' + v

    def local_links(soup):
        """Inside a translated page, link to the same language's version of each page."""
        for a in soup.find_all('a', href=True):
            if a.has_attr('data-lang'): continue  # the language menu
            if a['href'] == '/': a['href'] = '/' + LANG
            elif a['href'].strip('/') in COPY_FILES: a['href'] = '/' + LANG + '/' + a['href'].strip('/')
    local_links(soup)

    out = ROOT / LANG / 'index.html'
    out.parent.mkdir(exist_ok=True)
    out.write_text('<!doctype html>\n' + str(soup).split('\n', 1)[1] if str(soup).lower().startswith('<!doctype') else str(soup))
    print('wrote', out.relative_to(ROOT), len(out.read_text()), 'bytes')


    # 6) The service pages.
    sp = (ROOT / 'assets/service-page.js').read_text()
    COMMON = json.loads(subprocess.run(['node', '-e', 'process.stdout.write(JSON.stringify((' +
        re.search(r"var COMMON = (\{.*?\n  \});", sp, re.S).group(1) + ')[%s]))' % json.dumps(LANG)], capture_output=True, text=True, check=True).stdout)
    for slug, copy_file in COPY_FILES.items():
        service_name = C['names'][slug]
        copy = json.loads(subprocess.run(['node', '-e', "global.window={};require('%s');process.stdout.write(JSON.stringify(Object.values(window.QD_SERVICE_PAGE_CONTENT)[0].%s))"
            % (ROOT / 'assets' / copy_file, LANG)], capture_output=True, text=True, check=True).stdout)
        get = lambda k: copy.get(k, COMMON.get(k))
        soup = BeautifulSoup((ROOT / slug / 'index.html').read_text(), 'html.parser')
        H = soup.html; H['lang'] = LANG; H['dir'] = C['dir']; H['data-force-lang'] = LANG
        for el in soup.select('[data-service-copy]'):
            k = el['data-service-copy']
            if k == '_': continue
            v = get(k)
            if v is None: raise SystemExit('%s: no %s for %s' % (slug, LANG, k))
            el.string = v
        for attr, target in (('data-service-aria', 'aria-label'), ('data-service-href', 'href'), ('data-service-copy-alt', 'alt'), ('data-service-copy-title', 'title')):
            for el in soup.select('[%s]' % attr):
                v = get(el[attr])
                if v is not None: el[target] = v
        for el in soup.select('[data-i18n]'):
            v = tr(el['data-i18n'])
            if v is not None: el.string = v
        for sc in soup.find_all('script'):
            if sc.string and 'qd_lang' in sc.string:
                sc.string = re.sub(r"""localStorage\.getItem\(['"]qd_lang['"]\)""", "'%s'" % LANG, sc.string)
        url = '%s/%s' % (HOME, slug)
        og, ogd = copy.get('ogTitle') or copy['title'], copy.get('ogDescription') or copy['description']
        soup.title.string = copy['title']
        meta('name', 'description', copy['description'])
        meta('property', 'og:title', og); meta('name', 'twitter:title', og)
        meta('property', 'og:description', ogd); meta('name', 'twitter:description', ogd)
        meta('property', 'og:url', url); meta('property', 'og:locale', C['locale']); meta('property', 'og:image:alt', service_name + ' - QD Systems')
        for a, n in (('property', 'og:image'), ('name', 'twitter:image')): meta(a, n, '%s/assets/og/%s-%s.jpg' % (SITE, slug, LANG))
        soup.find('link', rel='canonical')['href'] = url
        ld = soup.find('script', type='application/ld+json'); data = json.loads(ld.string)
        for n in data['@graph']:
            t = n['@type']
            if t == 'WebPage': n.update({'@id': url + '#webpage', 'url': url, 'name': copy['title'], 'description': copy['description'], 'inLanguage': LANG, 'breadcrumb': {'@id': url + '#breadcrumb'}}); n['primaryImageOfPage']['url'] = '%s/assets/og/%s-%s.jpg' % (SITE, slug, LANG)
            elif t == 'Service': n.update({'name': service_name, 'description': copy['description']})
            elif t == 'BreadcrumbList':
                n['@id'] = url + '#breadcrumb'; n['itemListElement'][0]['item'] = HOME; n['itemListElement'][1].update({'name': copy['breadcrumb'], 'item': url})
            elif t == 'FAQPage':
                n.update({'@id': url + '#faq', 'inLanguage': LANG, 'mainEntity': [{'@type': 'Question', 'name': copy['q%d' % i], 'acceptedAnswer': {'@type': 'Answer', 'text': copy['a%d' % i]}} for i in range(1, len(n['mainEntity']) + 1)]})
        ld.string = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
        local_links(soup)
        out = ROOT / LANG / slug / 'index.html'
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(str(soup))
        print('wrote', out.relative_to(ROOT), len(out.read_text()), 'bytes')


# 7) sitemap.xml: every page in every language, each pointing at its siblings.
today = datetime.date.today().isoformat()
rows = []
for slug in [''] + list(COPY_FILES):
    t = '/' + slug if slug else ''
    alts = [('en', SITE + (t or '/'))] + [(l, SITE + '/' + l + t) for l in LANGS]
    links = ''.join('<xhtml:link rel="alternate" hreflang="%s" href="%s"/>' % a for a in alts + [('x-default', alts[0][1])])
    rows += ['  <url><loc>%s</loc><lastmod>%s</lastmod>%s</url>' % (u, today, links) for _, u in alts]
rows.append('  <url><loc>%s/privacy</loc></url>' % SITE)
(ROOT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + '\n'.join(rows) + '\n</urlset>\n')
print('wrote sitemap.xml', len(rows), 'pages')
