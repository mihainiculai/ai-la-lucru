# Funnel review 2: visual / art direction

Evidence: `shots/funnel3/*`, compared with round 1 (`reviews/funnel1_visual.md`).

## Score: 7.8 / 10 (round 1: 7.4)

| Criterion | R1 | R2 |
|---|---|---|
| Hierarchy | 7 | 7.5 |
| Typography | 8 | 8 |
| Colour / palette discipline | 6.5 | 8.5 |
| Spacing (4/8 grid) | 7.5 | 8 |
| Alignment / centring | 6.5 | 7 |
| Consistency with index.html | 7.5 | 8 |
| Phone rendering | 7 | 6.5 (two regressions) |
| Desktop rendering | 7 | 7.5 |

**Fixed and good:**
- The palette is fixed: white cards and fields, pale petrol fills, and sand only in the firma hero.
- The firma builder is fixed: the heading spans both columns, the column tops line up, and the fields are sticky.
- Stacked buttons are full width on phones.
- Inputs are 48px.
- The confirmare spacing on phones is fixed.

**Not done:** two regressions appeared on phones, and four round-1 blockers were not touched (plan hero, dialog, lab CTA, headings).

---

## Remaining blockers for 9

### 1. plan.html, phone: the whole task grid overflows to the right (new regression)
In `phone_plan_avocat_01–03` and `phone_plan_contabil_02`, every task card and the rule card run past the 390px viewport. Their right edge and the end of each line are cut off; `body { overflow-x: clip }` hides the scrollbar but not the damage.

The cause is `.lesson-tag { white-space: nowrap }`, which now holds long lesson titles ("La curs: lecția 3, Experiența ta, transformată în rețete"). The `.tasks` grid track is a plain `1fr`, so it grows to that min-content width.
```css
.tasks { grid-template-columns: minmax(0, 1fr); }
.lesson-tag { white-space: normal; text-wrap: balance; }
@media (min-width: 900px) { .tasks { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
```

### 2. inscriere.html, phone: the radio dot is orphaned on its own row (new regression)
In `phone_inscriere_rate_00/01`, adding `flex-wrap: wrap` to `.choice` lets the text span drop below the dot. "În 2 rate", "Card" and "Transfer bancar" now start flush left under a lonely dot, while "Integral" stays inline. Let the text span shrink instead of wrap:
```css
/* funnel.css */
.choice > span:not(.dot):not(.side) { flex: 1 1 0; min-width: 0; }
```
Keep the existing phone rule (`.side { order: 3; flex-basis: 100%; margin-left: calc(20px + var(--sp-3)); }`). With the line above, only the price drops to its own row, aligned under the text.

### 3. plan.html, desktop: the hero still has an empty left column (round-1 B5)
`desk_plan_avocat_00`: the H1 and lede end at y≈380, and the card runs to y≈830. Fill the column with an index of the five tasks, linked to the cards:
```html
<ol class="toc" id="toc" aria-label="Ce găsești în plan"></ol>   <!-- after #planLede -->
```
```css
.toc { display: grid; margin-top: var(--sp-4); counter-reset: t; }
.toc a { display: grid; grid-template-columns: 32px 1fr; gap: var(--sp-3); align-items: baseline; padding: var(--sp-3) 0; border-top: 1px solid var(--line); text-decoration: none; font-size: var(--fs-s); font-weight: 600; transition: color var(--d-hover) var(--ease-standard); }
.toc li:last-child a { border-bottom: 1px solid var(--line); }
.toc a::before { counter-increment: t; content: counter(t); font-family: var(--font-display); font-size: var(--fs-l); color: var(--accent); font-variant-numeric: tabular-nums; }
.toc a:hover { color: var(--accent); }
@media (max-width: 899px) { .toc { display: none; } }
```
JS: add `id="t{i}"` to each `.task`, and append `<li><a href="#t{i}">{title}</a></li>` to `#toc`.

### 4. plan.html, desktop: the rule card stretches to task 5's height
In `desk_plan_avocat_02`, the rule card is about 540px tall with text only in its top 160px. It looks like a blank card, not a rule. Stop the stretch and give it its own tone:
```css
.rule-cell { align-self: start; }
.rule { background: color-mix(in srgb, var(--main) 6%, #FFFFFF); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--main) 18%, transparent); }
```

### 5. Lead dialog: cropped focus ring and cramped padding (round-1 I5, unchanged)
`dlg_lab_desk` and `dlg_lab_phone` still open with a 3px petrol ring around `.dlg-x`, which is cropped by the dialog's corner. The side padding is still 20px in a 480px modal.
```css
.dlg-x { top: var(--sp-3); right: var(--sp-3); }
.dlg-x:focus-visible { outline-offset: -3px; }
@media (min-width: 600px) { .plan-form { padding: var(--sp-8); } }
```
JS: `<h2 id="planDlgTitle" tabindex="-1">`, then call `planDlgTitle.focus()` right after `showModal()`.

### 6. index lab CTA, desktop: the button wraps and the link touches the pill's edge (round-1 I6, unchanged)
In `lab_cta_desk`, "Primește gratuit planul pentru / contabili" wraps to two lines inside a pill, and "sau rezervă-ți direct locul" sits 8px from the pill's right edge.
```css
.lab-actions { flex: none; }
.lab-actions .btn { white-space: nowrap; }
.lab-cta { padding-right: var(--sp-6); }
.lab-cta p { min-width: 0; }
```

### 7. firma.html, desktop: the stacked actions have different widths
In `desk_firma_00`, "Copiază e‑mailul" (about 185px) sits over "Deschide în aplicația de e‑mail" (about 295px), left-aligned in the 340px column. That is the same ragged look that was fixed on phones.
```css
.builder-fields .cluster > .btn { flex: 1 1 100%; }
```

### 8. confirmare.html, phone: the primary button label wraps to two lines
In `phone_confirmare_00`, the button reads "Adaugă în calendar (iPhone, / Outlook)". The paragraph above already says "Pe iPhone și în Outlook…", so shorten the label to **"Adaugă în calendar"**. If the platform hint must stay, put it under the button as `<span class="tiny muted">pentru iPhone și Outlook</span>`.

### 9. Heading system and highlight colour are still inconsistent (round-1 I9, I11)
- firma "Cere proforma" and plan "Ai o întrebare înainte să te hotărăști?" are still 18–21px sans `h3` section titles, while every other section uses the display serif. Use `class="display h2"` and move the firma title out of the card, above it.
- Placeholders in plan's prompt are grey (`.prompt mark` is petrol at 22%), while firma's are brass. Use one colour:
```css
.prompt mark { background: var(--hl); }   /* plan.html */
```

---

Blockers 1–2 are regressions, and on phones (85% of traffic) they are the most urgent. With 1–7 fixed I expect about 9.
