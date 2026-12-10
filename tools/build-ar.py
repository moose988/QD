#!/usr/bin/env python3
"""Build the Arabic homepage (/ar) from index.html.

Google can only index Arabic if it exists as real HTML at its own address, so this
script bakes the Arabic translations from i18n.js into ar/index.html.

Run it after every change to index.html or i18n.js:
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
desc = ('حلول رقمية لأعمال الإمارات: مواقع إلكترونية، حجوزات أونلاين، مساعد ذكي، NFC ولوحات تحكم، '
        'يصمّمها ويبنيها ويشغّلها فريق واحد في دبي.')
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
        pairs = [('faq.q2','faq.a2'),('faq.q3','faq.a3'),('faq.q4','faq.a4'),('faq.q5','faq.a5')]
        n['mainEntity'] = [{"@type":"Question","name":tr(q),"acceptedAnswer":{"@type":"Answer",
            "text":re.sub('<[^>]+>','',tr(a))}} for q,a in pairs]
ld.string = json.dumps(data, ensure_ascii=False, indent=1)

# 5) Paths: make relative links absolute so they work from /ar.
for tag, attr in (('img','src'),('script','src'),('link','href'),('a','href'),('source','srcset')):
    for el in soup.find_all(tag):
        v = el.get(attr)
        if v and not re.match(r'^(https?:|/|#|mailto:|tel:|data:|javascript:)', v):
            el[attr] = '/' + v

out = ROOT / 'ar' / 'index.html'
out.parent.mkdir(exist_ok=True)
out.write_text('<!doctype html>\n' + str(soup).split('\n', 1)[1] if str(soup).lower().startswith('<!doctype') else str(soup))
print('wrote', out.relative_to(ROOT), len(out.read_text()), 'bytes')
