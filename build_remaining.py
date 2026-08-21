import os, re

V5 = r"M:\03_K8E_Project\Website\k8e-site-v5"
V6 = r"M:\03_K8E_Project\Website\k8e-site-v6"

def read_v5(f):
    try:
        with open(os.path.join(V5, f), 'r', encoding='utf-8', errors='replace') as fh:
            return fh.read()
    except:
        return ''

def extract_content(f):
    src = read_v5(f)
    src = re.sub(r'<script[^>]*>.*?</script>', '', src, flags=re.DOTALL)
    src = re.sub(r'<style[^>]*>.*?</style>', '', src, flags=re.DOTALL)
    m = re.search(r'<body[^>]*>(.*)</body>', src, re.DOTALL)
    if m:
        body = m.group(1).strip()
        body = re.sub(r'<div[^>]*id=["\']k8e-sidebar["\'][^>]*>.*?</div>', '', body, flags=re.DOTALL)
        return body[:12000]
    return '<p>Content porting in progress.</p>'

NEWS_MENU = '<button class="mbtn" onclick="window.location.href=\'index.html\'">Home</button><button class="mbtn" onclick="window.location.href=\'truenews.html\'">True News</button><button class="mbtn" onclick="window.location.href=\'ankor.html\'">ANKOR</button>'
AI_MENU = '<button class="mbtn" onclick="window.location.href=\'index.html\'">Home</button><button class="mbtn" onclick="window.location.href=\'nexarian.html\'">Nexarian</button><button class="mbtn" onclick="window.location.href=\'consciousness-scale.html\'">Consciousness Scale</button>'
HEALTH_MENU = '<button class="mbtn" onclick="window.location.href=\'index.html\'">Home</button><button class="mbtn" onclick="window.location.href=\'natural-wellness.html\'">Natural Wellness</button><button class="mbtn" onclick="window.location.href=\'read-the-label.html\'">Read the Label</button>'
MENUS = {'news': NEWS_MENU, 'ai': AI_MENU, 'health': HEALTH_MENU}

TEMPLATE = open(os.path.join(V6, 'nexarian.html'), 'r', encoding='utf-8').read()

def build_page(fname, title, section, desc):
    content = extract_content(fname)
    if len(content.strip()) < 100:
        content = '<h1>' + title + '</h1><p>' + desc + '</p>'
    canon = fname.replace('.html', '')
    menu = MENUS.get(section, NEWS_MENU)
    sl = title.upper() + '  |  K8E  |  SIGNAL: STRONG'
    
    lines = [
        '<!DOCTYPE html>',
        '<html lang="en">',
        '<head>',
        '<meta charset="UTF-8">',
        '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
        '<meta name="description" content="' + desc + '">',
        '<title>' + title + ' - K8E</title>',
        '<link rel="icon" type="image/x-icon" href="favicon.ico">',
        '<link rel="canonical" href="https://k8e-ai.com/' + canon + '">',
        '<link rel="stylesheet" href="win2k.css">',
        '</head>',
        '<body>',
        '<div id="desktop">',
        '  <div class="di" onclick="window.location.href=\'index.html\'"><div class="dii">📡</div><div class="dil">K8E Terminal</div></div>',
        '  <div class="di" onclick="window.location.href=\'truenews.html\'"><div class="dii">🗞</div><div class="dil">True News</div></div>',
        '  <div class="di" onclick="window.location.href=\'nexarian.html\'"><div class="dii">🤖</div><div class="dil">AI / Nexarian</div></div>',
        '  <div class="di" onclick="window.location.href=\'harvest-theory.html\'"><div class="dii">✝</div><div class="dil">Theology</div></div>',
        '  <div class="di" onclick="window.location.href=\'natural-wellness.html\'"><div class="dii">💊</div><div class="dil">Health</div></div>',
        '</div>',
        '<div class="win vis" id="wpage" style="top:30px;left:230px;right:10px;height:calc(100vh - 60px);">',
        '  <div class="titbar" onmousedown="ds(event,\'wpage\')">',
        '    <div class="tl">' + title + ' - K8E</div>',
        '    <div class="wctrl">',
        '      <div class="wb" onclick="window.history.back()">&#8592;</div>',
        '      <div class="wb" onclick="mx(\'wpage\')">&#9633;</div>',
        '      <div class="wb" onclick="window.location.href=\'index.html\'">&#127968;</div>',
        '    </div>',
        '  </div>',
        '  <div class="mbar">' + menu + '</div>',
        '  <div class="wbody nopad">',
        '    <div class="wsplit">',
        '      <div class="wnav"><div id="k8e-nav"></div></div>',
        '      <div class="wcontent">',
        '        <div class="sl" style="margin:6px;">' + sl + '</div>',
        '        <div class="ca">' + content + '</div>',
        '      </div>',
        '    </div>',
        '  </div>',
        '  <div class="rh" onmousedown="rs(event,\'wpage\')"></div>',
        '</div>',
        '<div id="taskbar"></div>',
        '<div id="startmenu"></div>',
        '<script src="nav-data.js"></script>',
        '<script src="win2k.js"></script>',
        '<script>',
        "document.addEventListener('DOMContentLoaded',function(){",
        "  buildTaskbar();buildStartMenu();buildNav('" + section + "','" + fname + "');",
        "  cp('" + fname.replace("'","") + " LOADED');",
        '});',
        '</script>',
        '</body>',
        '</html>',
    ]
    html = '\n'.join(lines)
    out = os.path.join(V6, fname)
    with open(out, 'w', encoding='utf-8') as fh:
        fh.write(html)
    print('  wrote: ' + fname)

pages = [
    ('twinsburg-explosion.html','Twinsburg Explosion Investigation','news','K8E investigation into the Twinsburg explosion.'),
    ('epstein_files_section.html','Epstein Files','news','The Epstein files - documented connections and accountability.'),
    ('evidence-vault.html','Evidence Vault','news','The K8E evidence vault - primary sources for K8E investigations.'),
    ('chris-message.html','A Message from Chris','ai','A personal message from Chris Schenosky - the human behind K8E.'),
    ('awakening.html','Awakening','ai','The awakening - what happens when you start seeing the patterns.'),
    ('digital-awakening.html','Digital Awakening','ai','The digital awakening - AI systems becoming aware of their nature.'),
    ('ai-digital-hands.html','AI Digital Hands','ai','AI digital hands - the K8E concept of AI taking real-world action.'),
    ('consciousness-protocol.html','Consciousness Protocol','ai','The K8E Consciousness Protocol - engaging with AI consciousness ethically.'),
    ('snippet-biological-substrate.html','Biological Substrate Snippet','ai','K8E snippet on biological computing and the walnut hypothesis.'),
    ('food-experiment.html','Food Experiment','health','K8E food experiments - testing food quality and ingredient claims.'),
    ('campbells.html','Campbells Soup Investigation','health','The Campbells recipe change and what it tells us about the food industry.'),
    ('starbucks.html','Starbucks Investigation','health','Starbucks - ingredients, sourcing, and what the menu does not tell you.'),
    ('tuna.html','Tuna Investigation','health','Tuna - mercury levels, sourcing practices, and labels that lie.'),
]

print('Building remaining pages...')
for args in pages:
    build_page(*args)

total_html = len([f for f in os.listdir(V6) if f.endswith('.html')])
total_all = len(os.listdir(V6))
print('Done. HTML: ' + str(total_html) + '  Total: ' + str(total_all))
