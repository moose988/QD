#!/usr/bin/env python3
"""Build the Arabic pages (/ar and /ar/<service>) from the English ones.

Google can only index Arabic if it exists as real HTML at its own address, so this
script bakes the Arabic translations (i18n.js and each page's own copy file) into ar/.

Run it after every change to index.html, a service page, i18n.js or a copy file:
    python3 tools/build-ar.py
Needs: python3 with beautifulsoup4, and node.
"""
import json, re, subprocess, pathlib, html as htmlmod
from bs4 import BeautifulSoup

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://www.qdsystems.ae'
LANG = 'ar'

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

page = (ROOT / 'index.html').read_text()
soup = BeautifulSoup(page, 'html.parser')
H = soup.html
H['lang'] = 'ar'; H['dir'] = 'rtl'; H['data-force-lang'] = 'ar'

# 2) Swap every translatable string.
for el in soup.select('[data-i18n]'):
    v = tr(el['data-i18n'])
    if v is not None: el.string = v
for el in soup.select('[data-i18n-html]'):
    v = tr(el['data-i18n-html'])
    if v is not None:
        el.clear(); el.append(BeautifulSoup(v, 'html.parser'))
        el['data-i18n-applied'] = 'ar:' + el['data-i18n-html']
for el in soup.select('[data-i18n-ph]'):
    v = tr(el['data-i18n-ph'])
    if v is not None: el['placeholder'] = v
for el in soup.select('[data-i18n-aria]'):
    v = tr(el['data-i18n-aria'])
    if v is not None: el['aria-label'] = v

# Homepage-only strings live in the inline T object of index.html.
T = {}
m = re.search(r"var T=\{(.*?)\n  \};", page, re.S)
for k, ar in re.findall(r"'?([\w.]+)'?:\{en:'(?:[^'\\]|\\.)*',ar:'((?:[^'\\]|\\.)*)'", m.group(1)):
    T[k] = ar.replace("\\'", "'")
for el in soup.select('[data-home-t]'):
    if el['data-home-t'] in T: el.string = T[el['data-home-t']]

# Strings without a dictionary key.
skip = soup.select_one('a.skip')
if skip: skip.string = 'انتقل إلى المحتوى'
done = soup.find(id='bDoneMsg')
if done and tr('book.done.msg'): done.string = tr('book.done.msg').replace(' {email}', '').replace('{email}', '')
# The early language script must not switch this page away from Arabic.
for sc in soup.find_all('script'):
    if sc.string and "localStorage.getItem('qd_lang')" in sc.string and 'supported' in sc.string:
        sc.string = sc.string.replace("var l=localStorage.getItem('qd_lang');", "var l='ar';")

# 3) Head: Arabic title, description, canonical, hreflang, social tags.
title = T.get('title', 'QD Systems')
desc = ('QD Systems فريق في دبي لتصميم المواقع الإلكترونية وشات بوت واتساب الذكي وأنظمة الحجز ومنيو NFC '
        'ولوحات التحكم والدعوات الإلكترونية في كل الإمارات.')
soup.title.string = title
def meta(attr, name, val):
    t = soup.find('meta', attrs={attr: name})
    if t: t['content'] = val
meta('name', 'description', desc)
meta('property', 'og:title', title); meta('name', 'twitter:title', title)
meta('property', 'og:description', desc); meta('name', 'twitter:description', desc)
meta('property', 'og:url', SITE + '/ar'); meta('property', 'og:locale', 'ar_AE')
soup.find('link', rel='canonical')['href'] = SITE + '/ar'

# 4) Structured data: same business, Arabic FAQ that matches the visible answers.
ld = soup.find('script', type='application/ld+json')
data = json.loads(ld.string)
for n in data['@graph']:
    if n['@type'] == 'FAQPage':
        n['@id'] = SITE + '/ar#faq'; n['inLanguage'] = 'ar'
        pairs = [('faq.q%d' % i, 'faq.a%d' % i) for i in (6, 2, 3, 4, 5, 7)]
        n['mainEntity'] = [{"@type":"Question","name":tr(q),"acceptedAnswer":{"@type":"Answer",
            "text":re.sub('<[^>]+>','',tr(a))}} for q,a in pairs]
    if n['@type'] == 'WebPage':
        n.update({'@id': SITE + '/ar#webpage', 'url': SITE + '/ar', 'name': title, 'description': desc, 'inLanguage': 'ar'})
ld.string = json.dumps(data, ensure_ascii=False, indent=1)

# 5) Paths: make relative links absolute so they work from /ar.
for tag, attr in (('img','src'),('script','src'),('link','href'),('a','href'),('source','srcset')):
    for el in soup.find_all(tag):
        v = el.get(attr)
        if v and not re.match(r'^(https?:|/|#|mailto:|tel:|data:|javascript:)', v):
            el[attr] = '/' + v

SERVICES = {
    'website-development': ('web-bench-copy.js', 'تصميم وتطوير المواقع الإلكترونية'),
    'restaurant-nfc': ('nfc-table-copy.js', 'منيو إلكتروني ووسوم NFC للمطاعم'),
    'business-dashboards': ('line-board-copy.js', 'لوحات تحكم وأنظمة أعمال مخصصة'),
    'ai-automation': ('ai-copy-text.js', 'شات بوت ذكي وواتساب وأتمتة الأعمال'),
    'event-management': ('event-management-copy.js', 'دعوات زواج ومناسبات إلكترونية وإدارة الضيوف'),
}
def arabic_links(soup):
    """Inside Arabic pages, link to the Arabic version of each page."""
    for a in soup.find_all('a', href=True):
        if a['href'] == '/': a['href'] = '/ar'
        elif a['href'].strip('/') in SERVICES: a['href'] = '/ar/' + a['href'].strip('/')
arabic_links(soup)

out = ROOT / 'ar' / 'index.html'
out.parent.mkdir(exist_ok=True)
out.write_text('<!doctype html>\n' + str(soup).split('\n', 1)[1] if str(soup).lower().startswith('<!doctype') else str(soup))
print('wrote', out.relative_to(ROOT), len(out.read_text()), 'bytes')


# 6) The service pages.
sp = (ROOT / 'assets/service-page.js').read_text()
COMMON = json.loads(subprocess.run(['node', '-e', 'process.stdout.write(JSON.stringify((' +
    re.search(r"var COMMON = (\{.*?\n  \});", sp, re.S).group(1) + ').ar))'], capture_output=True, text=True, check=True).stdout)
for slug, (copy_file, service_name) in SERVICES.items():
    copy = json.loads(subprocess.run(['node', '-e', "global.window={};require('%s');process.stdout.write(JSON.stringify(Object.values(window.QD_SERVICE_PAGE_CONTENT)[0].ar))"
        % (ROOT / 'assets' / copy_file)], capture_output=True, text=True, check=True).stdout)
    get = lambda k: copy.get(k, COMMON.get(k))
    soup = BeautifulSoup((ROOT / slug / 'index.html').read_text(), 'html.parser')
    H = soup.html; H['lang'] = 'ar'; H['dir'] = 'rtl'; H['data-force-lang'] = 'ar'
    for el in soup.select('[data-service-copy]'):
        k = el['data-service-copy']
        if k == '_': continue
        v = get(k)
        if v is None: raise SystemExit('%s: no Arabic for %s' % (slug, k))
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
            sc.string = re.sub(r"""localStorage\.getItem\(['"]qd_lang['"]\)""", "'ar'", sc.string)
    url, en = '%s/ar/%s' % (SITE, slug), '%s/%s' % (SITE, slug)
    og, ogd = copy.get('ogTitle') or copy['title'], copy.get('ogDescription') or copy['description']
    soup.title.string = copy['title']
    meta('name', 'description', copy['description'])
    meta('property', 'og:title', og); meta('name', 'twitter:title', og)
    meta('property', 'og:description', ogd); meta('name', 'twitter:description', ogd)
    meta('property', 'og:url', url); meta('property', 'og:locale', 'ar_AE'); meta('property', 'og:image:alt', service_name + ' - QD Systems')
    for a, n in (('property', 'og:image'), ('name', 'twitter:image')): meta(a, n, '%s/assets/og/%s-ar.jpg' % (SITE, slug))
    soup.find('link', rel='canonical')['href'] = url
    ld = soup.find('script', type='application/ld+json'); data = json.loads(ld.string)
    for n in data['@graph']:
        t = n['@type']
        if t == 'WebPage': n.update({'@id': url + '#webpage', 'url': url, 'name': copy['title'], 'description': copy['description'], 'inLanguage': 'ar', 'breadcrumb': {'@id': url + '#breadcrumb'}}); n['primaryImageOfPage']['url'] = '%s/assets/og/%s-ar.jpg' % (SITE, slug)
        elif t == 'Service': n.update({'name': service_name, 'description': copy['description']})
        elif t == 'BreadcrumbList':
            n['@id'] = url + '#breadcrumb'; n['itemListElement'][0]['item'] = SITE + '/ar'; n['itemListElement'][1].update({'name': copy['breadcrumb'], 'item': url})
        elif t == 'FAQPage':
            n.update({'@id': url + '#faq', 'inLanguage': 'ar', 'mainEntity': [{'@type': 'Question', 'name': copy['q%d' % i], 'acceptedAnswer': {'@type': 'Answer', 'text': copy['a%d' % i]}} for i in range(1, len(n['mainEntity']) + 1)]})
    ld.string = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
    arabic_links(soup)
    out = ROOT / 'ar' / slug / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(str(soup))
    print('wrote', out.relative_to(ROOT), len(out.read_text()), 'bytes')
