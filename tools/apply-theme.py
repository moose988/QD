#!/usr/bin/env python3
"""Give every page the homepage header links, footer and the shared theme (assets/brand.css).

Safe to run more than once. Run after editing the footer or nav on index.html:
    python3 tools/apply-theme.py
"""
import re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
THEME = '<link rel="stylesheet" href="/assets/brand.css?v=6">'
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=25.185528%2C55.262111'

SERVICES = [('/website-development', 'build.more.web', 'Website development'),
            ('/ai-automation', 'build.more.ai', 'AI chat &amp; automation'),
            ('/business-dashboards', 'build.more.systems', 'Dashboards &amp; systems'),
            ('/restaurant-nfc', 'build.more.nfc', 'Restaurant NFC'),
            ('/event-management', 'hm.foot.events', 'Event management')]

NAV = ('<a href="/#build" data-i18n="nav.build">What we build</a>'
       '<a href="/#how" data-i18n="home.nav.how">How we work</a>'
       '<a href="/#work" data-i18n="nav.work">Work</a>'
       '<a href="/#contact" data-i18n="nav.contact">Contact</a>')


def footer(current, i18n=True):
    """Homepage footer. Pages without i18n.js get English text only."""
    def a(href, key, text, extra=''):
        cur = ' aria-current="page"' if href == current else ''
        k = f' data-i18n="{key}"' if (i18n and key) else ''
        return f'<a href="{href}"{cur}{k}{extra}>{text}</a>'
    svc = '\n        '.join(a(h, k, t) for h, k, t in SERVICES)
    di = (lambda k: f' data-i18n="{k}"') if i18n else (lambda k: '')
    return f'''<footer class="site-foot">
  <div class="wrap">
    <div class="foot-grid">
      <div><a class="brand" href="/" aria-label="QD Systems home"><img src="/assets/qd-logo.jpeg" alt="" width="34" height="34" loading="lazy" decoding="async"><b>QD SYSTEMS</b></a><p{di('hm.hero.sub')}>One Dubai team designs it, builds it and keeps it running, in English and Arabic.</p></div>
      <nav class="foot-col" aria-label="Services">
        <h4{di('nav.build')}>What we build</h4>
        {svc}
      </nav>
      <div class="foot-col">
        <h4{di('nav.contact')}>Contact</h4>
        <a href="https://wa.me/971504611123" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a href="mailto:contact@qdsystems.ae">contact@qdsystems.ae</a>
        <a href="{MAP}" target="_blank" rel="noopener noreferrer"{di('hm.foot.loc')}>Dubai, UAE · Open in Maps</a>
        <a href="https://instagram.com/qdsystems" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="https://tiktok.com/@qdsystems" target="_blank" rel="noopener noreferrer">TikTok</a>
      </div>
    </div>
    <div class="foot-bottom">
      <span{di('footer.copy')}>© 2026 QD Systems · Built in the UAE</span>
      <nav aria-label="Legal">{a('/privacy', 'footer.privacy', 'Privacy Policy')}{a('/terms', 'footer.terms', 'Terms &amp; Conditions')}</nav>
    </div>
  </div>
</footer>'''


def set_theme_link(s):
    s = re.sub(r'\s*<link rel="stylesheet" href="/assets/brand\.css(\?v=\d+)?">', '', s)
    return s.replace('</head>', THEME + '\n</head>', 1)


def bump_chat(s):
    s = re.sub(r'/chatbot/chatbot\.css(\?v=\d+)?"', '/chatbot/chatbot.css?v=2"', s)
    return re.sub(r'/chatbot/chatbot\.js(\?v=\d+)?"', '/chatbot/chatbot.js?v=2"', s)


def service_page(path, slug):
    s = path.read_text()
    s = re.sub(r'(<div class="qd-nav-links">).*?(</div>)', r'\g<1>' + NAV + r'\g<2>', s, count=1, flags=re.S)
    s = re.sub(r'(<div class="nav-mobile-links">).*?(</div>)', r'\g<1>' + NAV + r'\g<2>', s, count=1, flags=re.S)
    s = re.sub(r'<footer class="(?:qd-foot|site-foot)">.*?</footer>', footer('/' + slug), s, count=1, flags=re.S)
    s = s.replace('/i18n.js"', '/i18n.js?v=3"')
    path.write_text(bump_chat(set_theme_link(s)))


def legal_page(path, current):
    s = path.read_text()
    # starfield effects replaced by the shared background
    s = re.sub(r'\s*<link rel="stylesheet" href="assets/(bg|page)-fx\.css">', '', s)
    s = re.sub(r'\s*<script defer src="assets/(bg|page)-fx\.js"></script>', '', s)
    s = s.replace('<body>', '<body class="legal-page">', 1) if 'class="legal-page"' not in s else s
    s = re.sub(r'<footer[ >].*?</footer>', footer(current, i18n=False), s, count=1, flags=re.S)
    s = s.replace('src="assets/qd-logo.jpeg"', 'src="/assets/qd-logo.jpeg"')
    path.write_text(set_theme_link(s))


for slug in ['website-development', 'ai-automation', 'business-dashboards', 'restaurant-nfc', 'event-management']:
    service_page(ROOT / slug / 'index.html', slug)
for name in ['privacy', 'terms']:
    legal_page(ROOT / f'{name}.html', '/' + name)

# 404 and contact: theme only (contact keeps its own React header for now)
for name in ['404.html', 'contact.html']:
    p = ROOT / name
    s = set_theme_link(p.read_text())
    if name == '404.html' and 'Readex+Pro' not in s:
        s = s.replace('family=Inter:wght@400;500;600&amp;display=swap', 'family=Inter:wght@400;500;600&amp;family=Readex+Pro:wght@400;500;600;700&amp;display=swap')
        s = s.replace('/i18n.js"', '/i18n.js?v=3"')
    p.write_text(bump_chat(s))
print('theme applied')
