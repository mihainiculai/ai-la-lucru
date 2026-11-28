# R2 engineering review: board.html (1404 lines, palettes 2/3/5/6)

**SCORE: 7/10** (up from 6). Most round-1 blockers are properly fixed: native `<dialog>`, AbortController hero, sr-only transcript, container queries, validated state, no `innerHTML` from storage, 44px site targets, and text contrast that passes in all 4 palettes. Four blockers are left. Each is a 1–5 line fix, but one is a whole-page visual glitch and one can trap a keyboard user. Fix those four and the board is at 8.

Method: I read the full source. I reviewed the r2 desktop, end-state and mobile tiles. I re-ran my own true-390px iframe audit, which matched your fixed tool: `scrollWidth == clientWidth == 390`. I measured what overflows *inside* each `.stage` (each card clips its own overflow, so page-level scrollWidth can't catch it), and recomputed WCAG ratios for every pair in palettes 2, 3, 5 and 6.

---

## Round-1 blockers: status

| # | Round-1 blocker | Status |
|---|---|---|
| 1 | Drawer focusable while hidden, no focus management | **Fixed.** Native `showModal`, focus goes to Close, focus returns to `#openPicks`, backdrop click closes it. **New regression:** see B2. |
| 2 | Tooltips not usable by keyboard or touch, 1.4.13 | **Fixed.** `role=button` + `tabindex` + Enter/Space/Escape, and a persistent `.why` panel with `aria-controls`/`aria-expanded`. |
| 3 | Hero loop restart race | **Fixed.** AbortController, timers cleared, gated on visibility and `document.hidden`, plays twice. Minor leftovers are under SHOULD FIX. |
| 4 | `aria-live` on the looping demo | **Fixed.** `.demo-body aria-hidden`, plus the sr-only transcript. |
| 5 | View Transitions crossfading the whole page | **Partly fixed.** One transition per click, a name per slot, group timing on tokens. But the root is still captured, and `animation: none` without `mix-blend-mode: normal` makes the page flash. See B3. |
| 6 | Sticky toolbar takes 41% of a phone screen | **Fixed.** `position: static` under 640px. |
| 7 | Agent demo overflows at 390 | **Fixed.** `minmax(0, …)`, `auto-fill` files, table inside a scroll wrapper. **New overflow elsewhere:** Pricing A, see B1. |
| 8 | AA contrast failures | **Mostly fixed.** `.band` focus ring, `.phase` and `.day.live` all pass now. The **`.sticky-bar` focus ring still fails** in all 4 palettes (B4). |
| 9 | Touch targets under 44px | **Fixed for site controls.** Nav buttons, icon-buttons, chips, ctx and acc triggers are all ≥44. New footer links are 20px tall (SHOULD FIX). Chrome at 40px is accepted. |

---

## BLOCKERS (remaining)

**B1. Pricing A overflows its card at 390px and the right edge is clipped** (L441–442, L899)
- `.price { white-space: nowrap }` is inherited by its child `.price-sub` ("TVA inclus, sau 3 rate lunare de 1.000 lei"), so that line can't wrap.
- Under `@container (max-width: 900px)` the grid becomes `1fr`, which is `minmax(auto, 1fr)`. The price card's min-content width therefore widens the whole grid. I measured `.price-a` content at R=408px inside a stage that ends at R=377px.
- Result on a phone: the heading, lede, price line, list, CTA button and fine print are all cut off by about 31px (visible in r2 `mobile_p3_15`, left column: "1.000 le", "cam 20 de", button edge).
- Fix:
  ```css
  .price-sub { white-space: normal; }
  @container (max-width: 900px) { .price-a { grid-template-columns: minmax(0, 1fr); gap: var(--sp-8); } }
  ```

**B2. The drawer can get stuck invisible-but-modal after a fast double Escape** (L1109–1118)
- In Chromium, the `cancel` event is only cancelable when there has been user activation since the previous cancel (CloseWatcher anti-abuse rule).
- Repro: press Esc twice within the 320ms close animation. The second `cancel` isn't cancelable, so the dialog closes natively mid-animation. `animationend` never fires and `.closing` stays on the element.
- On the next `showModal()`, `dialog.drawer.closing` (same specificity, declared later) wins and applies `sheet-out forwards`. The dialog opens off-canvas: the page is inert, nothing is visible, and further Escape presses are `preventDefault`-ed while the animation never ends. That's a keyboard trap (WCAG 2.1.2).
- The same leftover state happens if anything else closes the dialog mid-animation.
- Fix:
  ```js
  function closeDrawer() {
    if (!dlg.open || dlg.classList.contains('closing')) return;
    if (reduced()) { dlg.close(); return; }
    dlg.classList.add('closing');
    dlg.addEventListener('animationend', e => { if (e.target === dlg) dlg.close(); }, { once: true });
  }
  dlg.addEventListener('cancel', e => { if (!e.cancelable) return; e.preventDefault(); closeDrawer(); });
  dlg.addEventListener('close', () => { dlg.classList.remove('closing'); openBtn.focus(); });
  ```

**B3. View Transition "root disabled" makes the whole page flash white** (L68)
- `::view-transition-old(root), ::view-transition-new(root) { animation: none; }` stops the root crossfade. But the UA still gives both root snapshots `mix-blend-mode: plus-lighter` inside an isolated image pair.
- With both snapshots at full opacity for the 320ms the slot groups animate, matching light pixels add up: `#F4F7F2 + #F4F7F2` clips to white. Every click on a context card washes the whole viewport out for about a third of a second.
- The screenshots can't show this, because `?state=end` sets `skipVT`. Check it by clicking a ctx card in Chrome.
- Fix (the documented pattern):
  ```css
  ::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
  ```
- Also add `view-transition-name: letter` on `.letter`. Its card background is part of the root, so right now it jumps to the new height instantly while the slot text is still morphing inside it.

**B4. Focus ring on the Closing B sticky bar fails 3:1 in every palette** (L57–58, L504)
- `.sticky-bar` has a `--band` background but isn't inside `.band`, so its CTA's focus ring uses `--accent` on `--band`: P2 2.17, P3 2.68, P5 1.88, P6 1.88.
- Fix: `.band :focus-visible, .sticky-bar :focus-visible { outline-color: var(--band-accent); }`. That gives at least 8:1.

---

## SHOULD FIX

### Motion
- **Pause during the gap between plays blanks the demo** (L1180–1183, L1202). `play()` clears the question, answer and file chip before its first `gate()`, and the 3.5s gap isn't gated. Pressing Pauză during the gap leaves an empty window until you press Pornește. Fix: call `await gate(signal)` before the clearing line, and gate the gap (`sleep` in a `gate`-aware loop).
- **The "Redă" button does nothing with reduced motion on** (L1198, L1208). `run()` just calls `showFinal()` again. Hide `#heroPause` when `reduced()` is true, or label it "Animație oprită" and disable it.
- **Raw ms not on tokens:**
  - `.stamp transition-delay: 2400ms` (L258). Use `calc(var(--d-hero) * 3)`.
  - Inline `--delay: 300ms / 1300ms` (L652). Use `var(--d-panel)` and `calc(var(--d-hero) + var(--d-page))`.
  - The JS choreography (26/60/220/400/500/600/3500ms typing, 220/180/500ms agent) is hard-coded. Read the tokens with `parseFloat(getComputedStyle(root).getPropertyValue('--d-page'))` so retuning stays in one place.
- `.spine-fill` uses a `var(--d-panel)` transition on a scroll-driven value (L400). The line trails the dots by about 320ms on every scroll tick. Use `var(--d-press)` or no transition. Better still, use `animation-timeline: view()` with the JS as fallback.
- `.letter .slot.fresh` never clears (end_p3: with all 3 cards on, the whole letter is yellow and "what changed" is lost). Remove `.fresh` after `calc(var(--d-hero) * 2)`.
- `dialog::backdrop` appears and disappears instantly while the sheet slides. Add `@keyframes fade` at `var(--d-panel)`, decelerate on open and accelerate on close.

### Spacing (raw px / tokens mixed with px)
- L170 `inset: 8px 8px 8px 12px` → `var(--sp-2) var(--sp-2) var(--sp-2) var(--sp-3)`
- L237 `margin-left: 2px`, and L241, L276, L321 `margin-top: 2px` → `var(--sp-1)`, or align with `align-items: first baseline`
- L254 `left/right: -2px` → `calc(-1 * var(--sp-1))`
- L399–400 `left: 23px` (twice) → `calc(var(--sp-6) - 1px)`
- L402 `calc(-1 * var(--sp-16) + 8px)` mixes a token with raw px → `+ var(--sp-2)`
- L311 and L233 use `var(--sp-1)` as a border-radius → add `--r-xs: 4px`

### Typography
- **Third family:** Caveat (`--font-hand`, L28) is used on `.note` and `.sig-caption`, making display + body + hand. That breaks "max 2 families", and the board now loads 7 families. Either record it as an explicit exception or draw the two notes and the caption as SVG.
- **`.doc p` leaks into the demos** (L251): `font-family: display; font-size: 19px; line-height: 2.1` also hits `.letter .slot` and `.lie-text p`, because they're `.doc` too and `.doc p` (0,1,1) beats `.letter` (0,1,0). On a phone the letter becomes a long, airy serif column (mobile_p3_06). Fix: scope it to `.hero-c .doc p`, or add `.letter p, .lie-text p { font: inherit; line-height: inherit; }`.
- **P6 ruled paper doesn't line up with text:** the ruling is `1.9em` of the `.doc` font size (17px → 32.3px), but `p` line-height is 2.1 × 19 = 39.9px. The lines drift and cross the text (desk_p6_01/03). Put the gradient on the `p` and use the `lh` unit: `background: repeating-linear-gradient(to bottom, transparent 0 calc(1lh - 1px), <line> calc(1lh - 1px) 1lh);`.
- `.h-card` headings lost `text-wrap: balance` when `.display` was dropped. Add `.h-card { text-wrap: balance; }`. Also add `li, blockquote { text-wrap: pretty; }`.
- `.phase` (20px, display font) works as a heading but has no `clamp()`. Use `clamp(18px, 1.6vw, 20px)`.

### Layout primitives
`.stack`/`.cluster` are still bypassed by about 20 bespoke flex blocks. Stack: `.btn-demo`, `.fit ul`, `.lab-head`, `.step`, `.track`, `.track ul`, `.incl`, `.quote`, `.ask`, `.pcard`, `.fine`, `.footer ul`, `.photo`, `.sticky-bar .info`. Cluster: `.fit li`, `.why`, `.agent-actions`, `.demo-note`, `.anpc`, `.doc-title`, `.meter`. Compose the primitives in markup, or alias them in one `:is(...)` rule.

### Accessibility
- **The agent result is never announced** (L792, L1306). `#agentResult` has `role="status"`, but its text is there from page load and only its opacity changes, so the live region never fires. Screen-reader users also hear "2 probleme găsite" before they run anything. Fix: leave it empty and set `res.textContent` (or build its children) at the end of `runAgent()`.
- **Label in Name (2.5.3):** when picked, the visible text is "Picked" but the accessible name is "Pick Navigation A…". Keep the visible text "Pick" (state comes from `aria-pressed` and the filled heart), or set `aria-label` to `(on ? 'Picked ' : 'Pick ') + name`.
- **Double state on Pauză buttons** (`#heroPause`, `#mqPause`): the label swaps *and* `aria-pressed` toggles. Pick one.
- **Agent sheet on mobile:** the 4-column table scrolls sideways inside a ~280px panel. "Plătit" and "Stare" are hidden, there's no scroll cue, and `.sheet-wrap` can't be focused (Safari). Add `tabindex="0" role="region" aria-label="Rezultat"` and a right-edge fade. Better: under `@container (max-width: 460px)` render each row as a 2-line card (Furnizor + Stare / Factură → Plătit).
- **Footer links are 20px tall** (L516). That passes AA 2.5.8 through the spacing exception but fails the client's 44px rule. Use `.footer a { display: inline-flex; min-height: 44px; align-items: center; }`.
- Agent plan states (`run`/`done`) are visual only. Add sr-only "(în lucru)" / "(gata)" text to the `li`.
- Carried over: mock `h2` heroes sit inside board `h3` groups. Give each `.variant` `role="region" aria-labelledby` pointing at its `.variant-name`.

### Responsive (true 390px)
- Hero B: the demo-bar label wraps to 3 lines ("Exemplu: un / cabinet de / avocatură") next to the dots and Pauză. Use `@container (max-width: 460px) { .demo-dots { display: none; } .demo-bar span:not(.demo-dots) { font-size: 13px; } }`, or shorten to "Exemplu: avocatură".
- Toolbar: font segment buttons wrap to 2 lines, and On/Off are 32px tall. Chrome only, but use short labels ("Fraunces", "Newsreader", "Bricolage") under 640px.
- Founders A under 460px: a 96px photo next to text leaves about 180px per line, and the role wraps to 3 lines. Stack them: `@container (max-width: 460px) { .founder { grid-template-columns: 1fr; } .founder .photo-box { width: 96px; } }`.
- Everything else at 390 is clean: nav, heroes, notes anchored to the errors, demos, week list, accordions, journey, tracks, Pricing B, quotes, FAQ, the sticky bar (now `--r-l`), and the footer.

### JS and browsers
- Copy fallback textarea (L1129): `position: fixed` without coordinates sits at its static position inside the dialog. Add `inset: 0 auto auto 0` so iOS doesn't scroll the drawer body.
- `animationend` on the dialog would also fire for any descendant animation added later. Check `e.target === dlg` (included in the B2 fix).

---

## Contrast: failures and borderline only (palettes 2, 3, 5, 6)

Every text pair passes 4.5:1 in all four palettes. The lowest values are:
- accent-2 `.phase` on bg: 5.07 (P6)
- success "În regulă" on card: 5.32
- error on `.bad` tint: 5.53
- text-2 on surface: 5.73 (P5)
- accent on bg: 5.68 (P3)
- on-accent on accent: 6.14 (P3)
- band-text-2 on price card: 6.64 (P6)
- band CTA: at least 8.71

The `.band` focus ring (band-accent) is at least 6.66. Chrome: text-2 is 6.34, pressed Pick is 7.58.

| Palette | Pair (where) | Ratio | Need | Status | Fix |
|---|---|---|---|---|---|
| P2 Voroneț | focus ring `--accent` vs `--band` on `.sticky-bar` | 2.17 | 3.0 | FAIL | B4 |
| P3 Sage | same | 2.68 | 3.0 | FAIL | B4 |
| P5 Petrol | same | 1.88 | 3.0 | FAIL | B4 |
| P6 Notebook | same | 1.88 | 3.0 | FAIL | B4 |
| all | `.photo-box` initials (text 35% on surface) | 2.09–2.16 | 3.0 (large) | borderline* | *placeholder for a photo, so arguably incidental. If it stays visible at launch, use `color-mix(in srgb, var(--text) 55%, var(--surface))` (≈3.6) |
| Chrome | `--chrome-line` #CFCFCA boundary of unpressed controls | 1.56 | 3.0 (1.4.11) | borderline* | *the text label identifies the control. Pressed state is a 1px inset ring; make it 2px |
