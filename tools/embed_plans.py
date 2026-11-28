"""Re-embed funnel/plans/*.json into plan.html (the page has no fetch, so it works from any host)."""
from pathlib import Path
import json, re
root = Path(__file__).resolve().parent.parent
plans = {k: json.loads((root / "funnel" / "plans" / f"{k}.json").read_text(encoding="utf-8")) for k in ["avocat", "contabil", "marketing", "antreprenor", "hr", "vanzari", "manager", "consultant", "achizitii", "financiar", "imobiliare", "profesor", "altceva"]}
p = root / "plan.html"; s = p.read_text(encoding="utf-8")
m = re.search(r"  const PLAN = \{.*?\};\n", s, flags=re.S)
assert m, "PLAN not found"
s = s.replace(m.group(0), "  const PLAN = " + json.dumps(plans, ensure_ascii=False) + ";\n", 1)
p.write_text(s, encoding="utf-8")
print("embedded", {k: len(v["tasks"]) for k, v in plans.items()}, "course fields:", sum(1 for v in plans.values() for t in v["tasks"] if t.get("course")))
