# Round 1 visual review: art director

Scope: index.html, plan.html, inscriere.html, confirmare.html, firma.html, funnel.css. I used the screenshots in shots/review1 and checked the CSS and markup. I did not edit any files.

## 1. Overall: 7.0 / 10

This is a disciplined, calm and readable site. It does not read as a template, and it is clearly better than most course landing pages. Petrol and brass on cream and sand works well, Newsreader is set well, and the funnel is coherent. It is not yet a premium editorial product, for four reasons:
- The hero's right half and every "photo" are initial-letter placeholders.
- The price section, the most important screen, is two-thirds empty petrol beside an over-stuffed card.
- Body type has no real scale. 13, 14, 15, 16 and 17px all sit next to each other, so cards feel grey and even.
- The funnel pages repeat small component inconsistencies: footer mark, contact cards, number badges and CTA placement.

## 2. Scores

| Criterion | Score |
|---|---|
| Hierarchy | 7 |
| Typography | 7 |
| Colour | 7.5 |
| Spacing and grid | 7 |
| Consistency across pages | 6.5 |
| Polish and craft | 6.5 |
| Mobile visual quality | 7 |

## 3. Issues, ranked

### Blockers for a 9

**B1. index.html, #pret, desktop. Dead left column and overloaded card.**
- `.price-grid { align-items: center }` floats the H2 and lede in the middle of a column about 680px tall. About 60% of the screen is empty petrol.
- The card carries the price, a sub-line, 4 checks, the CTA, the guarantee and 3 paragraphs of small print at 15–16px. That gives 7 vertical text blocks.
- Fix:
  - Set `.price-grid { align-items: start }`.
  - In the left column, put the H2, the lede, and the guarantee as a large statement, with the shield icon at 24px and `font: 500 clamp(22px,2vw,26px)/1.25 var(--font-display)`. This is the strongest reassurance on the page, and it is buried at 17px inside the card.
  - Leave the card with only the price, the instalment line, the checks and the CTA.
  - Merge the start date, the early-bird bonus and the Claude Pro note into one `<ul class="tiny muted">` under the grid, spanning both columns. Alternatively, keep only the early-bird line in the card, as a brass `.hl` pill above the price.

**B2. Every "photo" is a placeholder: hero (2× 260×325), #echipa, the FAQ avatar, the checkout summary, mini avatars.**
- A large tinted box with a serif initial is the single strongest "unfinished / AI-template" signal. On desktop it takes half the hero.
- Fix: commission two matching portraits before anything else, with the same light, background and crop (4:5, chest-up, warm sand backdrop). Grade them in a light duotone toward petrol (`filter: grayscale(1) sepia(.25)` on a `mix-blend-mode: multiply` petrol tint layer) so they belong to the palette.
- Until then, also fix the founder order: hero is Ș then M, #echipa is M then Ș. Pick one order and use it everywhere: hero, team, checkout avatars and the signature "Ștefan și Mihai".
- Remove the visible "Ștefan [Nume]" before any review build.

**B3. index.html, hero, desktop. Credentials compete with the H1.**
- Each figcaption has a name and 3 two-line credentials at 16px/600 with a left rule. That is 14 lines of small bold-ish text beside the headline.
- The same credentials repeat two screens later in #echipa.
- Fix: the hero figcaption should be the name plus one line: `<b>Mihai Niculae</b><span>Inginer AI, Adobe</span>`. Delete `.creds` from `.hero-photos`. Set `.hero-photos figcaption { font-weight: 400; color: var(--text-2) }`. The full credentials live in #echipa only.

**B4. Body type has no scale (index.html and funnel.css).**
- The literals are 12, 13, 14, 15, 16, 17, 18, 19, 20, 21 and 22px. The 15/16/17 cluster appears inside single components: the price card, `.opt`, `.founders-mini`, `.sheet`.
- Steps that small give no hierarchy, only noise.
- Fix: add tokens and map every literal to one of them.

  ```css
  --fs-xs: 14px;  --fs-s: 16px;  --fs-m: 18px;  --fs-l: clamp(19px,1.6vw,21px);
  ```

  Delete 12, 13, 15, 17, 19 and 22 in body copy. Keep 22 only for `.logo`.
  - `.cell` at 12px becomes `--fs-xs` with shorter labels (see I7).
  - `.lesson-tag` at 13px becomes `--fs-xs`.
  - `.founders-mini small` at 15px becomes `--fs-xs`.
  - `.step-block h2` at 19px becomes `--fs-l`.

### Important

**I1. index.html, phone hero. The H1 is too timid.**
- `.h1 { clamp(32px, 4.6vw, 56px) }` resolves to 32px at 390. The hero H1 then has almost the same weight as every H2, which is 26–30px.
- Fix: `.hero .h1 { font-size: clamp(40px, 7vw + 12px, 64px); line-height: 1.0; letter-spacing: -0.035em }`.
- The hero has room: there is about 60px of slack under the founders on a 390×844 screen.

**I2. funnel.css, footer logo mark on every funnel page.**
- `.logo-mark { background: var(--main) }` paints a petrol square on the ink footer. Its `::after` then takes `--sec-bg`, so the mark is almost invisible.
- The landing footer shows a brass mark, because there `background: var(--accent)`.
- Fix: in funnel.css line 97, `.logo-mark { background: var(--accent) }`. This matches index.html line 172.

**I3. firma.html, hero. CTAs detached from the copy.**
- `.hero { grid-template-columns: 1fr 420px; align-items: end }` pushes the two buttons to the far right, bottom-aligned. They float about 160px away from the lede.
- On phone the buttons are auto-width. Every other hero on the site uses full-width stacked buttons on mobile.
- Fix: drop the 2-column hero. Use `<div class="stack" style="--gap:var(--sp-6)">` with the H1, the lede and `.cluster` buttons, and `@media (max-width:899px){ .hero .btn { width:100% } }`.

**I4. All pages. "e-mail" breaks at the hyphen.**
- The firma hero (desktop and phone) breaks as "un e- / mail gata scris".
- Fix: replace `e-mail` with `e&#8209;mail` (non-breaking hyphen) site-wide, or wrap it in `<span class="nw">`.

**I5. plan.html, `.task-top`. The number badge is misaligned.**
- `transform: translateY(6px)` with `align-items: baseline` drops the circle below the title's cap height on desktop.
- On phone the lesson chip squeezes the title into 3 lines: "Răspunsuri / la întrebările / clienților".
- Fix:

  ```css
  .task-top { align-items: flex-start; flex-wrap: wrap; }
  .task-top .n { transform: none; }
  .task-top h3 { line-height: 32px; } /* first line centres on the 32px badge */
  @media (max-width: 899px) { .task-top .lesson-tag { order: -1; flex-basis: 100%; width: max-content; } }
  ```

  Better still, make the chip an eyebrow above the H3 on all breakpoints.

**I6. plan.html, "Ai o întrebare…" contact cards are two different components.**
- Both use `.card.pad.cluster`. The long title wraps into a stacked layout. The short one sits inline, with the description beside the title.
- Fix: change both to `class="card pad stack" style="--gap:var(--sp-1)"`. Add a trailing chevron or arrow (`margin-left:auto`) so they read as links.

**I7. index.html, #cum planner.**
- On desktop, "Feedback" overflows its cell and touches both edges (12px, `padding: 0 2px`).
- On phone the cells are unlabelled colour blocks, so the meaning relies on colour alone.
- Mobile uses `gap: 2px; padding: 2px`, which is off the 4px grid.
- Fix:
  - Rename the chip to "Note" or "Corectură", or use a short glyph.
  - Set `.cell { padding: 0 var(--sp-1) }`.
  - On phone, show a 1-letter label in each cell (L, T, G, F) plus a legend row under the grid: `.legend { display:flex; gap: var(--sp-3); font-size: var(--fs-xs) }`.
  - Change `gap: 2px` to `var(--sp-1)`.

**I8. index.html, #pret "pe firmă" link and other flex list items.**
- The `.incl li` is a flex row, so the text node and the `<a>` become separate flex items. The `gap` then shows up as a visible double space: "pe tine sau   pe firmă".
- Fix: wrap the li content after the svg in one `<span>`: `<span>Factură pe tine sau <a …>pe firmă</a></span>`.

**I9. Ragged, narrow 3-line paragraphs on phone: index #cum step 1, confirmare `.next` steps 3–4.**
- "Câte 90 de minute de exemple / și întrebări…" wraps at about 60% of the column while its siblings fill it. This is `text-wrap: pretty` rebalancing short paragraphs.
- Fix: `.step p, .next p { text-wrap: wrap; }`. Keep `pretty` only on `.lede` and long prose blocks.

**I10. The ink sections (demo, footer) are neutral grey-black (#1B1D1C, cards #2A2D2B).**
- Everything else on the site is warm or petrol, so the demo reads like a generic dark-mode widget pasted in.
- Keep the ink section, but tint it into the family:

  ```css
  html[data-main="petrol-deep"] [data-theme="ink"] {
    --sec-bg: color-mix(in srgb, #1B4651 14%, #141716);
    --surface: color-mix(in srgb, #1B4651 18%, #1E2221);
    --card: color-mix(in srgb, #1B4651 20%, #232827);
  }
  ```

  Mirror this in funnel.css.

**I11. Checkout (inscriere.html) density and alignment.**
- `.step-block + .step-block { margin-top: var(--sp-3) }` gives a 12px gap between big cards, against 24–32px inside them. The cards feel stacked rather than sequenced. Fix: use `var(--sp-5)`.
- In step 4, the guarantee line is left-aligned but the lock/processor line is centred. Fix: left-align both, in a `.stack` with `--gap: var(--sp-2)`.

**I12. firma.html, "Ce rămâne în firmă" uses a 2×2 icon-on-top card grid.**
- Icon, bold title and grey sentence in four white cards is the most recognisable SaaS-template pattern on the site.
- Fix: make it an editorial numbered list on the sand or cream background. Use `ol.gains > li { display:grid; grid-template-columns: 48px 1fr; border-top:1px solid var(--line); padding-block: var(--sp-5) }`, with a Newsreader numeral (`font: 500 32px/1 var(--font-display); color: var(--accent)`). Drop the icons and cards.

**I13. Funnel and landing footers differ.**
- The landing footer has 4 columns and full legal chips: "Soluționarea alternativă a litigiilor (SAL)".
- The funnel footer is one line with "SAL".
- That is acceptable for checkout, but plan.html and firma.html are marketing pages and should carry the full footer.
- Fix: reuse the landing `<footer>` markup on plan and firma. Keep the slim one only on inscriere and confirmare.

### Nits

- **N1. Footer links (index).** Every link is underlined across 4 columns, which looks heavy. Use `.footer a { text-decoration: none; color: var(--text-2) } .footer a:hover { text-decoration: underline; color: var(--text) }`.
- **N2. plan.html hero card.** About 40px of dead space between "Copiază textul" and the footnote. The left column ends at half height. Use `.hero { align-items: center }` and put the footnote directly under the button with `--gap: var(--sp-3)`.
- **N3. firma.html.** The native `<select>` chevron clashes with the rounded inputs. Use `appearance: none; background: var(--card) url(chevron.svg) no-repeat right var(--sp-4) center / 16px;`.
- **N4. Lab (desktop).** Triple numbering: the tabs say "1. Contextul", the inner stepper is 1–3, and the progress bar has 4 labelled segments. Drop the numerals from the tab labels: "Contextul / Greșeala / Agentul".
- **N5. Lab and demo, phone.** The section title sits about 36px under the nav pill. #cum and #echipa sit about 64px under it. Use one `scroll-margin-top`/`padding-top` value for every `[data-screen]` on phone.
- **N6. Mobile sticky bar.** The ink bar plus the white nav pill with its own "Vezi cursul" puts two CTAs and two chrome surfaces on screen at once in #pentru-cine. Hide the nav CTA while the bar is visible: `body.bar-on .nav .btn { visibility: hidden }`.
- **N7. confirmare, phone.** The `.wish` card starts 8px under the last timeline item. Use `.two { gap: var(--sp-8) }`.
- **N8. FAQ card (index, desktop).** The single "Ș" avatar implies only one of the two answers. Use the stacked Ș+M pair, as in checkout.

## 4. What would make this a 9

1. **Real portraits, art-directed into the palette.** This one change moves the hero from "wireframe" to "product", and it fixes the hero, team, FAQ and checkout at once.
2. **Rebuild the price screen as a composition, not a card.** Put a big guarantee statement on the left, a lean card on the right, and the small print below. It is the decision screen and should be the most beautiful one.
3. **A 4-step body type scale**, enforced everywhere, with one display moment per section. Cards then get a clear eyebrow, title and body rhythm instead of shades of grey.
4. **One editorial signature beyond the serif:**
   - Newsreader numerals in brass for every numbered thing (steps, tasks, weeks, firma list).
   - Thin brass hairline rules instead of white cards on sand.
   - One recurring accent element, such as the signature or the logo slot.

   Today numbers are drawn three different ways: petrol circles (40, 32 and 28px) and plain bold.
5. **Component parity across the funnel:**
   - Same footer on marketing pages.
   - Same logo mark.
   - Same number badge size (pick 32px).
   - Same contact-card component.
   - Same CTA placement (stacked under the lede, full-width on phone).
6. **Warm the ink band** toward petrol so all six background colours feel like one family.
