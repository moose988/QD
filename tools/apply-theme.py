#!/usr/bin/env python3
"""Give every page the homepage header links, footer and the shared theme (assets/brand.css).

Safe to run more than once. Run after editing the footer or nav on index.html:
    python3 tools/apply-theme.py
"""
import re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
THEME = '<link rel="stylesheet" href="/assets/brand.css?v=17">'
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=25.185528%2C55.262111'

SERVICES = [('/website-development', 'build.more.web', 'Website development'),
            ('/ai-automation', 'build.more.ai', 'AI chat &amp; automation'),
            ('/business-dashboards', 'build.more.systems', 'Dashboards &amp; systems'),
            ('/restaurant-nfc', 'build.more.nfc', 'Restaurant NFC'),
            ('/event-management', 'hm.foot.events', 'Event management')]

GLOBE = ('<svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" '
         'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/>'
         '<path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>')

NAV = ('<a href="/#build" data-i18n="nav.build">What we build</a>'
       '<a href="/#how" data-i18n="home.nav.how">How we work</a>'
       '<a href="/#work" data-i18n="nav.work">Work</a>'
       '<a href="/#contact" data-i18n="nav.contact">Contact</a>')


IG_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>'
TT_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v3a7 7 0 0 1-3.8-1.2v6.1A5.7 5.7 0 1 1 11 9v3.1a2.7 2.7 0 1 0 2.6 2.7V3h3z"/></svg>'
WA_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1z"/></svg>'
MAIL_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg>'
PIN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
EXT = ' target="_blank" rel="noopener noreferrer"'


def footer(current, i18n=True):
    """Shared footer for every page. Pages without i18n.js get English text only."""
    def a(href, key, text, extra=''):
        cur = ' aria-current="page"' if href == current else ''
        k = f' data-i18n="{key}"' if (i18n and key) else ''
        return f'<a href="{href}"{cur}{k}{extra}>{text}</a>'
    svc = '\n        '.join(a(h, k, t) for h, k, t in SERVICES)
    di = (lambda k: f' data-i18n="{k}"') if i18n else (lambda k: '')
    def soc(name, handle, ig, tt):
        return (f'<div class="foot-soc"><span class="foot-soc-n">{name} <small>@{handle}</small></span>'
                f'<span class="foot-soc-i"><a href="{ig}"{EXT} aria-label="{name} on Instagram (@{handle})">{IG_SVG}</a>'
                f'<a href="{tt}"{EXT} aria-label="{name} on TikTok (@{handle})">{TT_SVG}</a></span></div>')
    return f'''<footer class="site-foot">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand"><a class="brand" href="/" aria-label="QD Systems home"><img src="/assets/qd-logo.jpeg" alt="" width="34" height="34" loading="lazy" decoding="async"><b>QD SYSTEMS</b></a><p{di('hm.hero.sub')}>One Dubai team designs it, builds it and keeps it running, in English and Arabic.</p></div>
      <nav class="foot-col" aria-label="Services">
        <h4{di('nav.build')}>What we build</h4>
        {svc}
      </nav>
      <div class="foot-col foot-contact">
        <h4{di('nav.contact')}>Contact</h4>
        <a href="https://wa.me/971504611123"{EXT}>{WA_SVG}<span>WhatsApp</span></a>
        <a href="mailto:contact@qdsystems.ae">{MAIL_SVG}<span class="ltr">contact@qdsystems.ae</span></a>
        <a href="{MAP}"{EXT}>{PIN_SVG}<span{di('hm.foot.loc')}>Dubai, UAE · Open in Maps</span></a>
      </div>
      <div class="foot-col foot-follow">
        <h4{di('hm.foot.follow')}>Follow us</h4>
        {soc('QD Systems', 'qdsystems', 'https://instagram.com/qdsystems', 'https://tiktok.com/@qdsystems')}
        {soc('QD Events', 'qdevents', 'https://instagram.com/qdevents', 'https://tiktok.com/@qdevents')}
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
    s = re.sub(r'/chatbot/chatbot\.css(\?v=\d+)?"', '/chatbot/chatbot.css?v=4"', s)
    return re.sub(r'/chatbot/chatbot\.js(\?v=\d+)?"', '/chatbot/chatbot.js?v=2"', s)


ACC = (214, 215, 221)      # silver highlight
MUTED = (160, 161, 168)    # muted grey for small counters and notes


def _is_cool(r, g, b):
    return (b > r + 40 and b > g + 10) or (g > 200 and b > 200 and r < 170)


def recolor(text):
    """Turn leftover blue/cyan accents (illustrations, glows, counters) into the brand burgundy family."""
    def rgb(m):
        fn, r, g, b, rest = m.group(1), int(m.group(2)), int(m.group(3)), int(m.group(4)), m.group(5)
        if not _is_cool(r, g, b):
            return m.group(0)
        R, G, B = MUTED if max(r, g, b) < 215 and fn == 'rgb' else ACC
        return f'{fn}({R},{G},{B}{rest}'
    text = re.sub(r'(rgba?)\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*([,)])', rgb, text)
    def hx(m):
        h = m.group(1)
        r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
        return '#D6D7DD' if _is_cool(r, g, b) else m.group(0)
    return re.sub(r'#([0-9a-fA-F]{6})\b', hx, text)


def recolor_body(body):
    # inline style="" attributes and SVG colour attributes only; never touch text or flag icons
    body = re.sub(r'style="([^"]*)"', lambda m: 'style="' + recolor(m.group(1)) + '"', body)
    body = re.sub(r'(stroke|fill|stop-color)="([^"]*)"', lambda m: f'{m.group(1)}="{recolor(m.group(2))}"', body)
    return body


def service_page(path, slug):
    s = path.read_text()
    if slug != 'event-management':
        head, body = s.split('<body', 1)
        s = recolor(head) + '<body' + recolor_body(body)
    else:
        # Events: interface gold becomes brand burgundy; the invitation artwork (--champ: RSVP button, wax seal) stays gold
        s = re.sub(r'rgba\(234,\s*214,\s*172,', 'rgba(217,154,167,', s)
        s = s.replace('#1f1a11', '#2a0f15').replace('#17150f', '#150c0e').replace('#211d14', '#1b0e11').replace('#14120d', '#110a0c').replace('#16140f', '#140b0d')
        s = s.replace('color:#a99c80', 'color:#b0969e')
    s = re.sub(r'(<div class="qd-nav-links">).*?(</div>)', r'\g<1>' + NAV + r'\g<2>', s, count=1, flags=re.S)
    s = re.sub(r'(<div class="nav-mobile-links">).*?(</div>)', r'\g<1>' + NAV + r'\g<2>', s, count=1, flags=re.S)
    s = re.sub(r'<footer class="(?:qd-foot|site-foot)">.*?</footer>', footer('/' + slug), s, count=1, flags=re.S)
    s = s.replace('/i18n.js"', '/i18n.js?v=3"')
    s = s.replace('>Book a Free Call →<', '>Book a free call<').replace('>Book a Free Call<', '>Book a free call<')
    s = s.replace('<span id="langCur">EN</span>⌄', GLOBE + '<span class="lang-cur" id="langCur">EN</span>')
    s = re.sub(r'/assets/(service-page|event-management-copy)\.js(\?v=\d+)?"', r'/assets/\1.js?v=2"', s)
    # mobile booking bar: same short label as the homepage pill
    s = re.sub(r'(<div class="(?:wd|ai|bd|nf)-bar" id="\w+Bar">\s*<a [^>]*?)\s*data-service-copy="book">[^<]*</a>',
               r'\g<1> data-i18n="hm.cta.short">Book a call</a>', s)
    s = re.sub(r'(<div class="ev-mbar" id="evBar">\s*<a [^>]*?)\s*data-service-copy="primary">[^<]*</a>',
               r'\g<1> data-i18n="hm.cta.short">Book a call</a>', s)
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
home = ROOT / 'index.html'
h = home.read_text()
home.write_text(re.sub(r'<footer class="site-foot">.*?</footer>', footer(None), h, count=1, flags=re.S))

# 404 and contact: theme only (contact keeps its own React header for now)
for name in ['404.html', 'contact.html']:
    p = ROOT / name
    s = set_theme_link(p.read_text())
    if name == '404.html' and 'Readex+Pro' not in s:
        s = s.replace('family=Inter:wght@400;500;600&amp;display=swap', 'family=Inter:wght@400;500;600&amp;family=Readex+Pro:wght@400;500;600;700&amp;display=swap')
        s = s.replace('/i18n.js"', '/i18n.js?v=3"')
    p.write_text(bump_chat(s))
print('theme applied')
