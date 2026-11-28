"""Syntax-check every inline script (node --check), every JSON-LD block and the plan JSON files."""
import json, re, subprocess, tempfile
from pathlib import Path
root = Path(__file__).resolve().parent.parent
ok = True
for page in ["index.html", "plan.html", "inscriere.html", "confirmare.html", "firma.html"]:
    t = (root / page).read_text(encoding="utf-8")
    for ld in re.findall(r'<script type="application/ld\+json">(.*?)</script>', t, flags=re.S): json.loads(ld)
    js = "\n;\n".join(re.findall(r"<script>(.*?)</script>", t, flags=re.S))
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as f: f.write(js); name = f.name
    r = subprocess.run(["node", "--check", name], capture_output=True, text=True); Path(name).unlink()
    print(page, "ok" if r.returncode == 0 else r.stderr[:400]); ok &= r.returncode == 0
for js in ["demos.js", "funnel.js"]:
    r = subprocess.run(["node", "--check", str(root / js)], capture_output=True, text=True); print(js, "ok" if r.returncode == 0 else r.stderr[:400]); ok &= r.returncode == 0
for f in (root / "funnel" / "plans").glob("*.json"): json.loads(f.read_text(encoding="utf-8"))
print("plans ok\nALL OK" if ok else "FAILURES")
