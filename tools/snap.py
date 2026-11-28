"""Usage: python snap.py OUTDIR name=path,WxH[,scrollToId] ...
Takes headless Edge screenshots through an iframe wrapper (Edge can't go below ~500px wide).
If a #id is given, the iframe page is scrolled so that section sits right under the 64px nav."""
import subprocess, sys, tempfile
from pathlib import Path
from PIL import Image

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
HERE = Path(__file__).resolve().parent
out = Path(sys.argv[1]).resolve(); out.mkdir(parents=True, exist_ok=True)
for spec in sys.argv[2:]:
    name, rest = spec.split("=", 1)
    parts = rest.split(",")
    src, size = parts[0], parts[1]
    w, h = map(int, size.split("x"))
    wrap = HERE / f"_snap_{name}.html"
    wrap.write_text(f'<!doctype html><html><body style="margin:0"><iframe id="f" src="{src}" width="{w}" height="{h}" style="border:0;display:block"></iframe><script>const f=document.getElementById("f");f.addEventListener("load",()=>{{const d=f.contentDocument,w=f.contentWindow;d.documentElement.style.scrollBehavior="auto";const id=(f.getAttribute("src").split("#")[1]||"");const el=id&&d.getElementById(id);if(el)w.scrollTo(0,el.getBoundingClientRect().top+w.scrollY-(parseFloat(w.getComputedStyle(d.documentElement).scrollPaddingTop)||0));}});</script></body></html>', encoding="utf-8")
    dst = out / f"{name}.png"
    prof = tempfile.mkdtemp(prefix='edgeshot_')
    subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={prof}",
                    f"--window-size={max(w + 40, 600)},{h + 40}", "--virtual-time-budget=9000", f"--screenshot={dst}",
                    f"http://127.0.0.1:5180/tools/{wrap.name}"], check=True, timeout=180, capture_output=True)
    __import__('shutil').rmtree(prof, ignore_errors=True)
    Image.open(dst).convert("RGB").crop((0, 0, w, h)).save(dst)
    wrap.unlink()
    print(dst)
    __import__("time").sleep(2)
