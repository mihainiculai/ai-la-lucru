"""Apply reviewer find/replace edits: python tools/apply_edits.py edits.json [--skip i,j,...] [--dry]
Each edit: {"file", "find", "replace", ...}. An edit applies only if `find` occurs exactly once in the file.
Prints a report of applied / missing / ambiguous edits. JSON files are re-validated after editing."""
import json, sys
from pathlib import Path
root = Path(__file__).resolve().parent.parent
src = Path(sys.argv[1]); edits = json.loads(src.read_text(encoding="utf-8"))
skip = set()
if "--skip" in sys.argv: skip = {int(x) for x in sys.argv[sys.argv.index("--skip") + 1].split(",") if x}
dry = "--dry" in sys.argv
texts, report = {}, {"applied": [], "missing": [], "ambiguous": [], "skipped": []}
for i, e in enumerate(edits):
    if i in skip: report["skipped"].append(i); continue
    f = root / e["file"]
    if e["file"] not in texts: texts[e["file"]] = f.read_text(encoding="utf-8")
    t = texts[e["file"]]; n = t.count(e["find"])
    if n == 0: report["missing"].append((i, e["file"], e["find"][:70])); continue
    if n > 1: report["ambiguous"].append((i, e["file"], e["find"][:70])); continue
    texts[e["file"]] = t.replace(e["find"], e["replace"]); report["applied"].append(i)
for name, t in texts.items():
    if name.endswith(".json"): json.loads(t)  # stays valid
    if not dry: (root / name).write_text(t, encoding="utf-8")
print(f"applied {len(report['applied'])}, missing {len(report['missing'])}, ambiguous {len(report['ambiguous'])}, skipped {len(report['skipped'])}")
for k in ("missing", "ambiguous"):
    for r in report[k]: print(k.upper(), r)
