# Round 2 visual review: art director

Sources: shots/review2, plus re-reads of index.html, funnel.css, plan.html, firma.html and inscriere.html.

I have not scored these down: owner decisions (hero credentials, the guarantee kept as one line, the Adobe wording) and pending owner data (portraits, surnames, company identifiers, the payment processor).

## Overall: 7.6 / 10 (round 1: 7.0)

Real progress since round 1:
- The price section now has a composition.
- The phone hero H1 has presence.
- The footer mark, the contact cards, the plan number badges, the team order and the firma CTA placement are all fixed.

What still separates this from a 9:
- The new hero marker renders as broken blocks.
- Body type still has no scale.
- One page breaks the grid.
- The firma page still uses the SaaS icon-card trope.
- Some small component inconsistencies remain.

| Criterion | R1 | R2 |
|---|---|---|
| Hierarchy | 7 | 7.5 |
| Typography | 7 | 7 |
| Colour | 7.5 | 7.5 |
| Spacing and grid | 7 | 7.5 |
| Consistency across pages | 6.5 | 7.5 |
| Polish and craft | 6.5 | 7 |
| Mobile visual quality | 7 | 7.5 |

## Remaining blockers for a 9

### 1. index.html hero: the brass marker breaks into per-word blocks
The gradient is on each `.word` (`display: inline-block`), so the spaces between "doi / ingineri / de / la / Adobe." stay unmarked. It reads as five separate tan chips, not one underline. The colour, `--hl #F1DDB4`, also sits almost on the sand background (#F2E5CC), so it looks muddy rather than brass.

Fix: wrap the highlighted words in one inline span inside the split script, and move the background to that span.

```html
<!-- split output -->
… alături de <span class="mark"><span class="word" style="--w:5">doi</span> <span class="word" style="--w:6">ingineri</span> … <span class="word">Adobe.</span></span>
```
```css
.split .mark { background: linear-gradient(color-mix(in srgb, var(--fill) 70%, transparent), color-mix(in srgb, var(--fill) 70%, transparent)) no-repeat 0 90% / 0% 0.22em; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.split.is-in .mark { background-size: 100% 0.22em; transition: background-size var(--d-page) var(--ease-standard) calc(var(--d-hero) + 5 * var(--stagger)); }
.split .word.hl { background: none; } /* remove the per-word rule (index.html line 200-201) */
```

### 2. No body type scale (all pages)
The literals are still 12 (×4), 13 (×7), 14 (×19), 15 (×29), 16 (×49), 17 (×15), 18, 19, 20, 21 and 22px across index.html, funnel.css and the page styles. Cards mix 15, 16 and 17 in one block: the price card, `.opt`, the checkout summary, `.lesson-tag` beside the H3. This is the main reason typography didn't move.

Fix: add the tokens to both `:root` blocks.

```css
--fs-xs: 14px; --fs-s: 16px; --fs-m: 18px; --fs-l: clamp(19px, 1.6vw, 21px);
```

Then map every body font-size to one of them:
- 12 and 13 become `--fs-xs`.
- 15 becomes `--fs-xs` for meta and captions, or `--fs-s` for body.
- 17 becomes `--fs-s` on phone and `--fs-m` on desktop.
- 19, 20 and 21 become `--fs-l`.

Keep the raw px only for `.logo` (22) and display sizes. Grep should then return no `font-size: 1[3579]px` and no `font-size: 12px`.

### 3. firma.html hero is off the grid
`.hero { max-width: 760px }` sits on the `.wrap` element, so `margin-inline: auto` centres the whole block. The H1 starts at x=340, while every other section on every page starts at x=120.

Fix in firma.html, line 31:

```css
@media (min-width: 900px) { .hero { max-width: none; } .hero > * { max-width: 760px; } }
```

### 4. firma.html "Ce rămâne în firmă": the 2×2 icon-on-top card grid
This is the last clearly templated pattern on the site, and the only place the icon set is used this way.

Fix: replace the `.gains` cards with an editorial numbered list.

```css
.gains { display: grid; gap: 0; counter-reset: g; }
.gain { display: grid; grid-template-columns: 48px 1fr; gap: var(--sp-1) var(--sp-4); padding: var(--sp-5) 0; border-top: 1px solid var(--line); background: none; box-shadow: none; border-radius: 0; }
.gain::before { counter-increment: g; content: counter(g); grid-row: span 2; font: 500 32px/1 var(--font-display); color: var(--accent); font-variant-numeric: tabular-nums; }
.gain svg { display: none; }
@media (min-width: 900px) { .gains { grid-template-columns: 1fr 1fr; column-gap: var(--sp-12); } }
```

Also remove `card` from the `.gain` markup.

### 5. Ink sections still neutral grey-black
The demo section, footers and toast use #1B1D1C, #252826 and #2A2D2B. Next to the petrol and sand sections, the demo reads as a generic dark-mode widget rather than part of the palette.

Fix: replace index.html line 104 and funnel.css line 63 (and the toast background) with:

```css
--sec-bg: #141B1C; --surface: #1C2627; --card: #212C2E;
```

That is ink with about 12% petrol. Keep `--text-2: #BEBBB3`.

### 6. index.html #cum planner
- On desktop, "Feedback" overflows its cell and touches both edges (`.cell` is 12px with `padding: 0 2px`).
- On phone the cells are unlabelled colour squares.
- Mobile `gap: 2px; padding: 2px` is off the 4px grid.

Fix:
- Change the Monday chip label to "Note".
- Use `.cell { font-size: var(--fs-xs); padding: 0 var(--sp-1); }`.
- On phone (≤899px), keep the labels: `.cell { font-size: 11px; letter-spacing: -0.01em }`. If they don't fit, show one-letter labels via `data-short` (`.cell::after { content: attr(data-short) }`: L, T, G, N, P) and add a one-row legend under the grid.
- Change `.week { gap: 2px }` and `.lanes, .wday { padding: 2px }` to `var(--sp-1)`.

### 7. plan.html, phone task titles wrap into 3 lines
The `.lesson-tag` chip takes about 110px beside the H3: "Răspunsuri / la întrebările / clienților", "Lista / documentelor / care lipsesc".

Fix: make the chip an eyebrow on every breakpoint.

```css
.task-top { flex-wrap: wrap; row-gap: var(--sp-1); }
.task-top .lesson-tag { order: -1; flex-basis: 100%; width: max-content; margin-left: calc(32px + var(--sp-3)); font-size: var(--fs-xs); }
```

### 8. inscriere.html, step 4 alignment and card rhythm
- Step 4 stacks five text blocks with mixed alignment. The legal note and the guarantee are left-aligned; the WhatsApp link and the lock line are centred.
- `.step-block + .step-block { margin-top: var(--sp-3) }` gives a 12px gap between big cards, against 24–32px inside them.

Fix:
- `.step-block + .step-block { margin-top: var(--sp-5); }`
- Left-align the WhatsApp link and the processor line, and put both in one `<div class="stack" style="--gap: var(--sp-2)">`.
- Move the 14-day legal note under the CTA, after the guarantee, so the checkbox sits directly above the pay button.

### 9. Ragged 3-line paragraphs on phone (index #cum step 1; confirmare `.next`)
`p { text-wrap: pretty }` rebalances short paragraphs, so step 1 wraps at about 60% of its column ("Câte 90 de minute de exemple / și întrebări…") while its siblings fill theirs.

Fix: add `.step p, .next p, .lesson p { text-wrap: wrap; }` in index.html and funnel.css.

### 10. index.html #pret, desktop: the left column is empty below the ticks
The H2, lede and ticks end at about y=390, while the card runs to y=595. About 200px of dead petrol sits under the ticks.

Fix: move the card's small print (the start date, the early-bird line and the Claude Pro line) to the left column, under the ticks, as `<ul class="fine stack" style="--gap: var(--sp-1)">`.

```css
.fine { margin-top: var(--sp-6); padding-top: var(--sp-4); border-top: 1px solid var(--line); font-size: var(--fs-xs); color: var(--text-2); }
```

The card keeps the price, the instalment line, the CTA and the guarantee line, as the owner wants. Both columns then end at about the same height.

## Outside visual scope (flag to copy)
The checkout summary still says "abonamentul Claude Pro, cam 100 de lei pe lună". The landing page now says "cam 200 de lei pe toată durata cursului". Align them.
