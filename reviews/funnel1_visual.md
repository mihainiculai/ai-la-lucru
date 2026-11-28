# Funnel review 1: visual / art direction

Reviewer role: art director (premium education). Scope: plan.html, inscriere.html, confirmare.html, firma.html, the lead dialog (+ its two entry points on index.html).
Evidence: `shots/funnel2/*` (taken 11:28–11:30, after the latest edits to every page) plus extra shots in `shots/funnel1_visual/` (plan at 1024, înscriere at 1024 with `?factura=firma`). Two extra headless snaps of firma.html at 800px rendered blank twice, so I judged tablet width from the CSS.

## Score: 7.4 / 10

The funnel has the same typefaces, tokens, petrol/brass voice and calm density as the landing page. Nothing looks like a template. It is not yet a 9, for three reasons:
1. **Beige is still there in the places the owner looks first.** `[data-theme="white"]` still resolves `--card` to `#F7F3EC`. Because of that, the plan hero card sits beige on a beige section and is practically invisible, and every input and the e-mail preview on firma.html are beige on white.
2. **Several layouts leave a column empty or lopsided.** On desktop the plan hero has about 480px of empty space under the lede. In the firma builder, the left column ends about 230px before the preview does. Plan task 5 spans the full width, so its lines run to about 1,100px.
3. **On phones, stacked buttons have different widths and some choice text is squeezed.** This is what reads as "not centred": pills of 250px and 170px stacked left-aligned, and the "În 2 rate" description wrapping at 4–5 words per line.

| Criterion | Score |
|---|---|
| Hierarchy | 7 |
| Typography | 8 |
| Colour / palette discipline | 6.5 |
| Spacing (4/8 grid, rhythm) | 7.5 |
| Alignment / centring | 6.5 |
| Consistency with index.html | 7.5 |
| Phone rendering | 7 |
| Desktop rendering | 7 |

---

## Ranked issues

### B1. Blocker. funnel.css: the white theme still makes beige cards and inputs (the root of the "too many beiges" complaint)
`[data-theme="white"] { … --card: #F7F3EC; … }`. Every `.input`, `.mail-body`, `.choice`, `.chip` and any `.card` inside a white section is therefore beige. Visible on:
- firma: all three builder inputs and the whole e-mail preview are beige on white (`desk_firma_00`, `phone_firma_00/01`);
- plan: the hero `.try` card has `data-theme="white"`, so its background is `#F7F3EC`, the same as the cream section behind it. Only the hairline and shadow give it away (`desk_plan_avocat_00`).

Fix:
```css
/* funnel.css */
[data-theme="white"] { --card: #FFFFFF; }            /* replace #F7F3EC */
```
```html
<!-- plan.html: drop the theme override, so the cream theme gives a white card -->
<div class="card pad try" style="border-radius: var(--r-l)">
```
```css
/* firma.html: the preview becomes a pale petrol "paper", like plan's .prompt */
.mail-body { background: var(--surface); box-shadow: none; }
```
After this change, the only warm tones left are section backgrounds (cream/sand) and brass. Cards and fields are white, and fills are pale petrol. That is the system the owner asked for.

### B2. Blocker. firma.html: too many warm bands in a row
The sequence is sand hero → white → cream → sand (pro forma) → ink, so the page alternates between two beiges with a white band in between. Fix: keep sand only for the hero, as on the landing page:
```html
<section class="section" data-theme="white" aria-labelledby="proTitle">   <!-- was sand -->
```
The white pro forma section then reads as the "action" band. Its card stays white with its hairline and shadow, and its fields become white too (B1).

### B3. Blocker. firma.html desktop: the builder's columns are misaligned and lopsided
- The `h2` sits in the 340px left column, and the small "Previzualizare" label floats 14px lower on the right. Their tops don't line up.
- The fields end at about y=830, while the preview and its buttons run to about y=1,100. That leaves a dead block of about 270px under the fields.

Fix: put the heading row across both columns, align the two columns' tops, and make the fields sticky:
```html
<div class="wrap stack" style="--gap: var(--sp-8)">
  <div class="stack" style="--gap: var(--sp-2)"><h2 class="display h2" id="mailTitle">E‑mailul pentru șef</h2><p class="muted">Completează trei câmpuri. Textul se actualizează pe loc.</p></div>
  <div class="builder"> …fields… …mail… </div>
</div>
```
```css
@media (min-width: 900px) {
  .builder { grid-template-columns: minmax(0, 360px) minmax(0, 1fr); gap: var(--sp-10); align-items: start; }
  .builder-fields { position: sticky; top: calc(var(--nav-h) + var(--sp-6)); }
  .mail-head { min-height: 24px; }          /* the label row lines up with the first field label */
}
```

### B4. Blocker. Phones: stacked pills have different widths (the "not centred" complaint)
Found on firma (hero "Scrie e-mailul…" 250px over "Cere proforma" 170px, and "Copiază" over "Deschide în e-mail"), plan (bridge: "Rezervă-ți locul" over "Vezi programa"), and confirmare ("Descarcă calendarul" over "Adaugă în Google Calendar"). Ragged left-aligned pills look unfinished. Fix once in funnel.css:
```css
@media (max-width: 599px) {
  .cluster > .btn { flex: 1 1 100%; }     /* stacked buttons become one full-width column */
}
```
The plan hero's `.cluster` (button + tiny note) then puts the note on its own line under a full-width button, which is fine.

### B5. Blocker. plan.html desktop: the hero has an empty left column
At 1440 the H1 and lede end at y≈380, but the "Încearcă azi" card runs to y≈860. The same happens at 1024 (`shots/funnel1_visual/plan_1024.png`). Fill the column with useful content: an index of the five tasks, which also previews the value of the lead magnet:
```html
<!-- after #planLede -->
<ol class="toc" id="toc" aria-label="Ce găsești în plan"></ol>
```
```css
.toc { display: grid; gap: 0; margin-top: var(--sp-4); counter-reset: t; }
.toc a { display: grid; grid-template-columns: 32px 1fr; gap: var(--sp-3); align-items: baseline; padding: var(--sp-3) 0; border-top: 1px solid var(--line); text-decoration: none; font-size: var(--fs-s); font-weight: 600; }
.toc li:last-child a { border-bottom: 1px solid var(--line); }
.toc a::before { counter-increment: t; content: counter(t); font-family: var(--font-display); font-size: var(--fs-l); color: var(--accent); font-variant-numeric: tabular-nums; }
.toc a:hover { color: var(--accent); }
@media (max-width: 899px) { .toc { display: none; } }   /* the phone order is already linear */
```
JS: for each task, `toc.insertAdjacentHTML('beforeend', '<li><a href="#t'+i+'">'+title+'</a></li>')` and give each `.task` an `id="t{i}"`.

### I1. Important. plan.html: task 5 spans the full width on desktop (line length about 1,100px)
`.tasks .task:last-child:nth-child(odd) { grid-column: 1 / -1; }` stretches the card, so the pain line and the "Verifici tu" line run past 140 characters. Fix: delete that rule and put the "Regula de bază" card in the free cell next to task 5:
```html
<div class="tasks-grid">
  <ol class="tasks" id="tasks"></ol>
  <div class="card pad rule">…</div>
</div>
```
```css
.tasks-grid { display: grid; gap: var(--sp-3); }
.tasks { display: contents; }
@media (min-width: 900px) { .tasks-grid { grid-template-columns: 1fr 1fr; gap: var(--sp-5); } .rule { align-self: start; } }
```
Optionally give the rule card a petrol tint so it reads as a rule and not a sixth task: `.rule { background: color-mix(in srgb, var(--main) 6%, #FFFFFF); }`.

### I2. Important. inscriere.html phone: the "În 2 rate" choice squeezes its description into a 130px column
The `.side` price takes its own flex column, so "995 de lei acum și 995 de lei peste o lună…" wraps at 4–5 words over 6 lines (`phone_inscriere_00`). Fix: put the description on its own row under the price.
```html
<label class="choice"><input type="radio" name="plan" value="rate"><span class="dot" aria-hidden="true"></span><b>În 2 rate</b><span class="side">2 × 995 lei</span><small>995 de lei acum și …</small></label>
```
```css
.choice { display: grid; grid-template-columns: 20px minmax(0, 1fr) auto; column-gap: var(--sp-3); row-gap: var(--sp-1); align-items: baseline; }
.choice .dot { align-self: start; margin-top: 2px; }
.choice small { grid-column: 2 / -1; }
.choice .side { margin-left: 0; }
```
Apply the same markup to the two payment choices. They have no `.side`, and the grid still works.

### I3. Important. funnel.css: choice cards are too heavy at rest and have no hover state
An unchecked `.choice` uses a 1.5px border at 55% ink, almost as strong as the checked 2px petrol border, so "selected" barely stands out. Also, `.choice:hover` and `.chip:hover` declare exactly the same shadow as the rest state, so hovering does nothing. The radio dot already provides the 3:1 control boundary, so the card outline can be lighter:
```css
.choice { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--text) 20%, transparent); }
.choice:hover { box-shadow: inset 0 0 0 1.5px var(--control-line); }
.chip:hover { background: color-mix(in srgb, var(--accent) 6%, var(--card)); }
.choice:has(input:checked) { background: color-mix(in srgb, var(--accent) 7%, var(--card)); }  /* 5% reads as grey, 7% reads as petrol */
```

### I4. Important. funnel.css: inputs are 52px tall while buttons and selects are 48px, so form rows don't line up
`.input` has `min-height: 48px`, but 12 + 12 padding plus 18px × 1.55 line-height comes to about 52px. Visible on firma, where the CUI input (52px) sits next to the "Câte locuri" select (48px) with different bottom edges, and on înscriere, where the CUI input (52px) sits next to "Caută în ANAF" (44px). Fix:
```css
.input { line-height: 24px; }              /* 12 + 24 + 12 = 48, on the grid */
textarea.input { line-height: 1.5; }       /* confirmare already overrides this; keep it */
.cui-row .btn { min-height: 48px; }
```

### I5. Important. The lead dialog: padding and the close button's focus ring
- On desktop the dialog is 480px wide with only 20px of side padding (`.plan-form { padding: 24px 20px 20px }`), which feels cramped next to the landing page's generous cards. Fix: `@media (min-width: 600px) { .plan-form { padding: var(--sp-8); gap: var(--sp-4); } }`.
- When the dialog opens, focus lands on `.dlg-x`. Its 3px outline with a 3px offset hits the dialog's corner and is cropped by `overflow: auto` (`dlg_lab_desk`, `dlg_out_desk`, `dlg_lab_phone`). It looks like a stray petrol ring. Fix:
```css
.dlg-x { top: var(--sp-3); right: var(--sp-3); }
.dlg-x:focus-visible { outline-offset: -3px; }
```
  Then on open, send initial focus to the title: `<h2 … id="planDlgTitle" tabindex="-1">` and `planDlgTitle.focus()` after `showModal()`. This avoids the ring and does not open the phone keyboard.
- When the dialog opens from outside the lab on a 900px-high desktop, it scrolls internally and "Te-ai hotărât deja?" falls below the fold. At ≥600px, put first name and e-mail side by side: wrap them in `<div class="dlg-row">` with `.dlg-row { display: grid; gap: var(--sp-3); } @media (min-width: 600px) { .dlg-row { grid-template-columns: 1fr 1fr; } }`. This saves about 100px.

### I6. Important. index lab CTA, desktop: the button text wraps inside the pill and the link is pushed against the pill's edge
"Primește gratuit planul pentru / contabili" wraps to two lines inside a brass pill, and "sau rezervă-ți direct locul" sits 8px from the pill's right edge (`lab_cta_desk`). Fix:
```css
.lab-actions { flex: none; }
.lab-actions .btn { white-space: nowrap; }
.lab-cta { padding-right: var(--sp-6); }
.lab-cta p { min-width: 0; }   /* the description wraps, the button doesn't */
```
On phones (`lab_cta_phone`) there is an empty gap of about 100px between the demo card and the CTA. Pull the CTA up so it reads as the demo's conclusion, for example `@media (max-width: 599px) { .lab-cta { margin-top: var(--sp-4); } }`, and check that it isn't the screen-fit min-height adding the gap.

### I7. Important. Footer layout depends on the length of the legal text
`.footer-row` is a wrapping flex row. On plan.html the legal line is longer (it adds the opt-out sentence), so the footer falls into a stacked, left-aligned block, while the other three pages show a one-line row (`desk_plan_avocat_03` against `desk_firma_02`). Make the layout explicit:
```css
.footer-row { display: grid; gap: var(--sp-4); justify-items: start; }
@media (min-width: 900px) { .footer-row { grid-template-columns: auto minmax(0, 1fr) auto; gap: var(--sp-8); align-items: center; } }
```

### I8. Important. confirmare.html phone: the timeline and the side cards run together
`.two` only gets `display: grid; gap` inside the ≥900px query, so on phones the "Ce ai vrea…" card starts 12px below step 4 (`phone_confirmare_00`). Fix:
```css
.two { display: grid; gap: var(--sp-10); }          /* base */
@media (min-width: 900px) { .two { grid-template-columns: minmax(0, 1fr) minmax(0, 420px); gap: var(--sp-12); align-items: start; } }
```

### I9. Important. Heading hierarchy is inconsistent across pages
Some section titles are display serif `h2`, others are 18–21px sans `h3`:
- firma: "Cere proforma" (`h2 class="h3"`) is the only section title on the page that is not in the display serif;
- plan: "Ai o întrebare înainte să te hotărăști?" and "Patru întrebări scurte…" are sans `h3`, while the sections around them use the display `h2`.

Rule: **section title = `.display.h2`; card title = `.h3`.** Fix firma by moving the title out of the card:
```html
<div class="narrow stack" style="--gap: var(--sp-5)">
  <div class="stack" style="--gap: var(--sp-2)"><h2 class="display h2" id="proTitle">Cere proforma</h2><p class="muted">O trimitem pe e‑mail…</p></div>
  <form class="card pad pro" id="proforma" novalidate>…fields…</form>
</div>
```
Do the same for plan's `#talkTitle` and `#qsTitle`.

### I10. Important. plan.html: the "Ai o întrebare" cards don't look clickable
They are two white tiles with bold text, with no icon, arrow or hover state, and about 600px of empty space on their right. Fix:
```css
.talk a { display: grid; grid-template-columns: 1fr auto; align-items: center; column-gap: var(--sp-4); transition: box-shadow var(--d-hover) var(--ease-standard), transform var(--d-press) var(--ease-standard); }
.talk a::after { content: ""; width: 10px; height: 10px; border-top: 2px solid var(--accent); border-right: 2px solid var(--accent); transform: rotate(45deg); grid-column: 2; grid-row: 1 / span 2; }
.talk a:hover { box-shadow: 0 0 0 1.5px var(--accent), 0 12px 28px -18px rgb(20 40 46 / 0.22); }
.talk a:active { transform: scale(0.99); }
```
Also add a 24px leading icon (calendar / chat) to each card, in the same stroke style as firma's `.why` icons.

### I11. Important. Placeholder highlights differ between plan and firma
In plan's `.prompt mark` the highlight is petrol at 22%, which reads as grey "selected text" on the pale petrol box. In firma's `.mail-body .fill` it is brass at 45%. A "fill this in" mark should mean the same thing everywhere, and brass is the landing page's highlight colour (`.split .mark`). Fix:
```css
/* plan.html */
.prompt mark { background: var(--hl); }                       /* #F1DDB4 */
/* firma.html */
.mail-body .fill { background: var(--hl); }
.mail-body .fill.done { background: transparent; box-shadow: inset 0 -2px 0 color-mix(in srgb, var(--accent) 40%, transparent); }  /* filled = quietly underlined */
```

### I12. Important. firma.html phone: the hero and the preview are very long
The hero (two CTAs plus three step cards) takes about 600px before the builder starts, and the e-mail preview is about 950px tall. Fixes:
- Hero: on phones keep only the primary CTA as a button. Make "Cere proforma" a `.link` under it, or rely on the three steps, which already explain the flow.
- Preview on phones: `@media (max-width: 599px) { .mail-body { max-height: 22lh; overflow: auto; mask-image: linear-gradient(#000 85%, transparent); } }`. Remove the mask once the user scrolls to the end, or add an "Arată tot e‑mailul" toggle. "Copiază" and "Deschide" then stay within one thumb-scroll of the fields.

### N1. Nit. Numbered badges use three sizes
They are 28px in înscriere `.step-block .n`, 32px in plan `.task-top .n` and firma `.steps3`, and 40px in the confirmare timeline (a separate component, so fine). Set înscriere to 32px with `font-size: var(--fs-s)` to match plan and firma.

### N2. Nit. firma hero steps have uneven heights, and the first one leaves "HR." alone on its last line
Fix: `.steps3 { grid-auto-rows: 1fr; } .steps3 li span { text-wrap: pretty; }`, and widen the column to `minmax(0, 480px)`.

### N3. Nit. Fixed-size display type
`.sum h2 { font-size: 26px }` and `.sum .total span:last-child { font-size: 30px }` should be fluid: `clamp(24px, 2.2vw, 28px)` and `clamp(28px, 2.6vw, 32px)`.

### N4. Nit. Off-grid micro offsets
`.task-top h3 { padding-top: 3px }`, `.check { margin-top: 3px }`, `.why b { margin-bottom: 2px }` and `.facts div { gap: 2px }` are optical nudges, but they should snap to the grid: use 4px, or align with `align-items: baseline` / `first baseline` instead of magic offsets.

### N5. Nit. Plan hero card on phones nests a box inside a card
The prompt box sits inside a padded card, so the prompt text column is only about 270px wide (`phone_plan_avocat_00`). On phones, let the prompt reach the card's edges: `@media (max-width: 599px) { .try .prompt { margin-inline: calc(-1 * var(--sp-5)); border-radius: 0; } }`.

### N6. Nit. înscriere's pay box mixes a WhatsApp link into the legal fine print
The order is guarantee, WhatsApp link, privacy, Stripe. Move "Întrebări? Scrie-ne pe WhatsApp" to the end, after the Stripe line, so the three trust and legal lines read as one block.

### N7. Nit. Funnel footers have no Termeni / Confidențialitate links
The landing page footer has them. The checkout page in particular should have them.

---

## What would make this a 9
1. **Apply B1 and B2.** White cards and fields, pale petrol fills, brass only for highlights and the primary CTA on petrol, sand only in the firma hero. This answers the owner's palette complaint directly.
2. **Make every layout balanced on desktop:** the plan hero index (B5), the rule card next to task 5 (I1), and the firma builder with a sticky fields column and aligned tops (B3).
3. **Use one full-width button column on phones (B4),** and the grid-based choice rows on înscriere (I2). These two fixes address most of the "not centred" feeling.
4. **Unify the system details:** section titles in the display serif (I9), one highlight colour (I11), 48px inputs and buttons (I4), one badge size (N1), and one deterministic footer (I7).
5. **Polish the dialog:** 32px padding on desktop, no stray focus ring, and first name and e-mail side by side (I5).

With B1–B5 and I1–I5 applied, I would expect 8.8–9.
