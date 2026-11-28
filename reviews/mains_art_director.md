# Main colour review (art director)

## 1. Why the petrol feels "off"

The coordinator's hypothesis is right, but the cause is more specific than "between blue and green".

- **It is a saturated cyan, pushed dark.** `#134E5E` is HSL ≈ 193°, 66%, 22%. The other mains sit at about 40–45% saturation. At 66% saturation and that hue it reads as **teal**, the colour of fintech dashboards, pharma, and hospital scrubs. That is the "techy" register the brief asked to avoid. People can't name it, but they feel it as "clinical".
- **It sits nearly opposite the warm palette.** Cream, sand and brass are all around 40°; petrol is about 150° away. Big dark petrol bands next to sand and brass vibrate cold-against-warm instead of harmonising. That is the "murky" feeling.
- **It contaminates the neutrals.** The mist tint (`color-mix` of the main into white) becomes a blue-grey wash, which makes the cream next to it look slightly dirty. The fixed ink (`#0F1C24`) and body text (`#0F1C24` / `#4C5A63`) are also teal-tinted. So the whole page carries a faint cyan cast, even where no petrol is used.

## 2. Ranking for this audience (premium, calm, trustworthy, not techy)

1. **Bottle green `#1E4A3B`: winner.** Green, cream and brass is the classic heritage combination: law library, banker's lamp, a good notebook cover. It reads as established, calm and adult, with zero tech connotation. It harmonises with sand and brass instead of fighting them. In the screenshots it is the only main where the dark bands, the sand founders band and the brass buttons look like one family. It also suits a "learn a craft" course better than a corporate blue.
2. **Midnight navy `#1B2C45`.** Trustworthy and safe, but generic: bank, insurer, consultancy. And it is too close to the ink pricing band (same hue family, L 19% vs 10%), so pricing and the petrol-slot bands start to merge into "dark blue everywhere".
3. **Petrol `#134E5E`.** Distinctive, but has the problems above.
4. **Oxblood `#5A2130`.** Rich and premium, but it is **functionally wrong** for this site. The brand colour would sit in the same red family as the "AI was wrong" signal: the red underlines in the mistake demo, "Diferență de 90 de lei", and the error states. The core teaching metaphor loses its colour. Its derived mist also turns a pinkish grey. Wine-bar or luxury register, not a course.

### Tweak the winner

The green should be a touch deeper and warmer:
- **Main `#1F4637`** (157°, 39%, 20%). Contrast: white on it 10.6:1, brass on it 5.6:1, on cream 9.5:1.
- If the client still finds it "cool", test **`#24473A`**, nudged further toward olive.

### Derived colours that must change with it

- **Mist:** stop mixing the main into white. Use a hand-picked warm sage, **`#E4E9DF`**, or `color-mix(in srgb, var(--main) 10%, #F7F3EC)` (mixing into cream, not white). Body text on it stays at 5.9:1 or better.
- **Ink (pricing band and footer):** derive it from the main so it doesn't carry a blue cast next to green. Use **`#111C17`** (green-black). Brass on it is 9.2:1. Against the main it is 1.65:1, the same separation the bands have today, so keep a hairline between closing and footer.
- **Text neutrals:** change `--text` `#0F1C24` → **`#16201C`** and `--text-2` `#4C5A63` → **`#4F5A55`** (6.5:1 on cream, 5.8:1 on sand). That removes the last blue-grey cast. Do the same for `--band-text-2` on dark bands.
- **Navy fallback:** if navy is chosen instead, the ink band must **not** be blue-black. Make pricing warm charcoal `#1C1A17`, or put pricing on the navy itself and make the closing sand with a navy button.

## 3. Blockers

None. One functional rule: **never choose a red-family main** (oxblood), because red is reserved for "the AI got this wrong".
