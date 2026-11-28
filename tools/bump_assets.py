"""Cache-busting: stamp funnel.js, funnel.css and demos.js references with ?v=<version> in every page.
Run after changing any of those files: python tools/bump_assets.py [version]"""
import re, sys, time
from pathlib import Path
root = Path(__file__).resolve().parent.parent
v = sys.argv[1] if len(sys.argv) > 1 else time.strftime("%Y%m%d%H%M")
for page in ["index.html", "plan.html", "inscriere.html", "confirmare.html", "firma.html", "404.html"]:
    p = root / page; s = p.read_text(encoding="utf-8")
    s2 = re.sub(r'((?:src|href)="/?(?:funnel\.js|funnel\.css|demos\.js))(\?v=[^"]*)?"', lambda m: f'{m.group(1)}?v={v}"', s)
    if s2 != s: p.write_text(s2, encoding="utf-8"); print(page, "stamped", v)
