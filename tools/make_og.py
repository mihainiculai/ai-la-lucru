"""Builds og.png (1200x630 social preview) and the favicons in the site root. Re-run after changing the headline."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
root = Path(__file__).resolve().parent.parent
F = "C:/Windows/Fonts/"
PETROL, BRASS, CREAM, MUTED = (27, 70, 81), (227, 181, 102), (244, 239, 230), (196, 210, 212)

W, H = 1200, 630
im = Image.new("RGB", (W, H), PETROL); d = ImageDraw.Draw(im)
# logo mark: rounded square with the brass bar, then the wordmark
x0, y0, s = 80, 72, 56
d.rounded_rectangle((x0, y0, x0 + s, y0 + s), radius=12, fill=CREAM)
d.rounded_rectangle((x0 + s * 12 / 28, y0 + s * 8 / 28, x0 + s * 20 / 28, y0 + s * 20 / 28), radius=4, fill=BRASS)
d.text((x0 + s + 20, y0 + s / 2), "AI la lucru", font=ImageFont.truetype(F + "georgiab.ttf", 40), fill=CREAM, anchor="lm")
# headline, wrapped by hand
head = ImageFont.truetype(F + "georgia.ttf", 72)
lines = ["Învață să lucrezi cu AI,", "alături de doi ingineri", "de la Adobe."]
y = 210
for ln in lines:
    d.text((80, y), ln, font=head, fill=CREAM); y += 88
# underline accent under "de la Adobe."
w = d.textlength(lines[-1], font=head)
d.rectangle((80, y + 4, 80 + w, y + 10), fill=BRASS)
d.text((80, H - 70), "Curs live în română: 10 sesiuni, din 2 februarie 2027", font=ImageFont.truetype(F + "segoeui.ttf", 30), fill=MUTED, anchor="lm")
im.save(root / "og.png", optimize=True)

# favicons (PNG fallback + apple touch icon); favicon.svg is hand-written
for size, name in [(32, "favicon-32.png"), (180, "apple-touch-icon.png")]:
    f = Image.new("RGBA", (size, size), (0, 0, 0, 0)); g = ImageDraw.Draw(f)
    r = size * 6 / 28 if name.startswith("favicon") else 0
    g.rounded_rectangle((0, 0, size - 1, size - 1), radius=r, fill=PETROL)
    g.rounded_rectangle((size * 12 / 28, size * 8 / 28, size * 20 / 28, size * 20 / 28), radius=max(1, size * 2 / 28), fill=BRASS)
    f.save(root / name)
print("ok")
