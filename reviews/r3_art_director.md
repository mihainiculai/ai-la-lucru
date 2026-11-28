# Design board review, round 3 (art director)

## SCORE: 7.5/10

This now looks like a studio made it. The desktop board is client-ready. Hero C, the three demos, Pricing A with the guarantee block, and the Curriculum B journey are all strong. Mobile at 390px is finally real: proper gutters, and no clipping in the price band.

One mobile issue still hides the payoff of a demo, and a handful of polish items remain. Fix Blocker 1 and this is an **8: show it to the client**.

---

## Round-2 blockers: status

| # | R2 blocker | Status |
|---|---|---|
| 1 | Pricing A overflows and is clipped on mobile | **Fixed.** At 390px the price line wraps, the button is full width, and the guarantee block sits above the card. Nothing is clipped. |
| 2 | `.pad` container query never matched | **Fixed.** Moving the container to `.variant` worked. Mobile gutters are 20px, and the Hero A headline is 3 lines on a phone. |
| 3 | Context letter ends as a yellow slab | **Fixed.** Only the latest paragraph is highlighted and it fades. The end state is a clean, readable letter. |

**On P6:** it is no longer a blocker. The ruled lines now sit at the text's line pitch, only behind the Hero C document, and they read as real notebook paper. My curation advice is below; it is the client's call.

---

## BLOCKERS

1. **Agent demo on mobile: the payoff column is off-screen.** At 390px, `.sheet{min-width:320px}` plus `white-space:nowrap` makes the result table scroll sideways inside `.sheet-wrap`. The header reads "Furnizor · Factură · Plătit · Star|".
   - The column that gets cut is **Stare**, the one with "Diferență 90 lei" and "Nu apare în extras". That is the entire point of the demo.
   - A phone user sees two pink-tinted rows, has no hint that they can scroll sideways, and never sees why the rows are pink.
   - **Fix:** use a stacked layout under 460px. Hide the "Plătit" column: `@container (max-width:460px){.sheet th:nth-child(3),.sheet td:nth-child(3){display:none}}`. Then let Stare wrap: `.sheet td:last-child{white-space:normal}`.
   - Alternatively, render each row as two lines ("Dedeman · 2.340,00" over "**Diferență 90 lei**") on narrow containers. The status must be visible without horizontal scrolling.

---

## SHOULD FIX

1. **Romanian hyphenated words break at the hyphen.** Words joined with a hyphen ("l-a", "e-mail", "AI-ul", "s-a") are splitting across lines. Seen on mobile and desktop:
   - "cel care l- / a parcurs" (Founders B)
   - "Ne scrii un e- / mail" (Pricing A guarantee)
   - "face AI- / ul și le reduci" (Curriculum B, lesson 5)
   - "și le- / am marcat" (Hero B)

   This looks careless to native readers. **Fix:** use U+2011 non-breaking hyphens in these words, or wrap them with `.nw{white-space:nowrap}`. A one-line pass over the copy works: replace `/(\p{L})-(\p{L})/gu` with `$1‑$2` in the `.stage` text nodes.

2. **The Closing A signature is invisible when the reveal doesn't fire.** `.signature path{stroke-dashoffset:900}` is not gated on `.js`, so if JavaScript or the scroll trigger doesn't run, the signature never appears. The full-page desktop capture shows exactly that: the "Ștefan și [numele colegului]" caption sits under an empty gap. **Fix:** `.js .signature:not(.draw) path{stroke-dashoffset:900}` and drop the default offset. Also bring Caveat back on `.sig-caption` (it reverted to the body font): it signals "signed by hand".

3. **Agent demo, desktop empty state.** The skeleton bars are still left-aligned under the right-aligned "Factură/Plătit" headers. "Plătit" and "Stare" also sit about 16px apart (in both the empty and the filled state).
   - **Fix:** `.sheet .r .skel{margin-left:auto}` and `th:last-child,td:last-child{padding-left:var(--sp-6)}`.
   - Also, the 8 invoice chips turn solid teal when read. All eight together make the loudest block on the page, louder than the "Rezervă-ți locul" button. Use `color-mix(accent 18%, card)`, accent-coloured text and a small check instead.

4. **Pricing A line break.** "(3.000 / lei în total)" breaks between the number and its unit. Use `3.000&nbsp;lei`. Apply the same rule everywhere a number is followed by a unit: "1.000 lei", "20 de dolari", "5 zile".

5. **Profession picker A is still untouched.** On desktop, "Altceva" is still alone on row 2. B fills its 3-column grid with an empty sixth slot. Mobile B is now 2 columns, which is good. **Fix (desktop):** in A, use `padding-inline:var(--sp-4)` on `.chip` so all five fit on one row. In B, use `repeat(5,minmax(0,1fr))` at ≥1100px.

6. **Testimonials.**
   - In A, the attributions are now indented about 12px from the quote's left edge. This is a leftover gap from the removed avatar. Set `.quote .by{padding-left:0; gap:0}`.
   - B (the marquee) is still on the board for the third round. It is moving text that people must read, on `linear` timing. Cut it, or at least note "not recommended" in the variant label so the client doesn't pick it.

7. **Format B legend.** The "Feedback" swatch (`accent-2` at 14% on white) is nearly invisible at 12px. Give each swatch a `1px` border in `color-mix(text 20%)`, or make the swatches 16px.

8. **"Unde a greșit AI-ul?" explanation panel.** Before any tap, it reserves about 90px for one line of hint text, so it reads as an empty box. Reduce `min-height` to the hint's height. Let the panel grow when an explanation appears, with a `--d-panel` height transition on `grid-template-rows`.

9. **Hero B.** The macOS traffic-light dots are still there (three rounds). They are the one remaining "tech product" cliché in an otherwise calm board. Replace them with a document name or nothing.

10. **Footer.**
    - The ANPC block shows two text chips ("ANPC" and "Soluționarea alternativă a litigiilor (SAL)"). Use the official ANPC SAL pictogram linking to the ANPC SAL page, and have the lawyer confirm the exact requirements.
    - "Nu este afiliat la Adobe Inc." is good. The Founders A footnote now says "nu este susținut de Adobe" as well. Keep that wording identical in both places.

---

## PALETTE VERDICTS

- **P3 Sage & mint (default):** solid and calm, and the phase labels in `--text-2` fixed the ochre problem. `--band-accent #5CC7B4` is still slightly mint-pharmacy on the dark band, but acceptable. **Keep.**
- **P2 Voroneț blue:** navy plus apricot band button. The safest option for lawyers and accountants. **Keep.**
- **P5 Petrol & brass:** still the most premium. Petrol on cream for light sections, brass only on the band. My recommendation to the client. **Keep.**
- **P6 Notebook & marker:** the ruled paper behind Hero C is now well executed and genuinely charming. It is no longer a blocker. But it is still a cream background (`#FFF9EC`) with a serif, which is the template tell, and its royal blue `#2340B8` overlaps P2's job. My advice is still to show three palettes. If the client is meant to judge, label P6 on the board as "the most playful option" so it isn't read as a peer of P5.

---

## What's genuinely good

- **Hero C** is finished: anchored pen corrections, a believable hand font, a balanced 3-line headline. It is the signature of the site.
- **Pricing A** with the guarantee as a shield-marked block in the left column now argues the price, instead of just stating it. Disclosing the instalment total and the Claude Pro cost (with the lei figure) is unusually honest, and this audience will notice.
- **Agent at work** ends on a quantified, credible payoff: "2 probleme găsite în 40 de secunde… la 200 de facturi pe lună, înseamnă ore întregi."
- **Mobile Curriculum B** is excellent on a phone: the spine, numbered dots, and "La final ai:" outcomes.
- **Copy discipline:** "Who it's for / isn't", the demos' fictional-data note, the non-affiliation lines and the placeholders are all clearly marked. The board earns trust the way the site should.
