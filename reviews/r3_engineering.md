# R3 engineering review: board.html (1416 lines, palettes 2/3/5/6)

**SCORE: 8/10** (r1 6 → r2 7 → r3 8). This is a production-quality prototype, and no blockers are left. All four round-2 blockers are fixed in code, and the B1 fix is confirmed on a 390px render. Moving `container-type` from `.stage` to `.variant` was the right structural fix: `.pad` and every `@container` rule now actually respond on narrow cards. One edge case remains in the B2 drawer fix (a leftover listener). It isn't a trap any more, so it's the first SHOULD FIX item.

What I checked:
- Read the full source.
- Reviewed all r3 mobile tiles and spot-checked desktop P3 / end-state / P6.
- Re-ran my own true-390px iframe audit. Page `scrollWidth == clientWidth == 390`. **No element overflows any `.stage`** (Pricing A included), and **no site control is under 44px**.
- Recomputed contrast for every palette pair, including the new ones.

---

## Round-2 blockers: status

| # | Round-2 blocker | Status |
|---|---|---|
| B1 | Pricing A clipped at 390px (nowrap `.price-sub`) | **Fixed.** `.price-sub { white-space: normal }`, `minmax(0, 1fr)`. My audit finds no overflow in `price-a`, and mobile_p3_12 shows the card, button and fine print complete. |
| B2 | Drawer stuck off-canvas but modal after a fast double Esc | **Fixed** (the trap). Guard on `.closing`, `cancel` ignores non-cancelable events, the `close` handler removes `.closing`, and `animationend` checks `e.target`. One edge case remains; see S1. |
| B3 | Page flashes white during the View Transition (plus-lighter blend on root) | **Fixed.** `mix-blend-mode: normal` on old and new root, plus `view-transition-name: letter` so the card morphs with its slots. This can only be checked in code; the screenshots skip the View Transition by design. Click a ctx card once in Chrome to confirm. |
| B4 | Sticky-bar focus ring under 3:1 | **Fixed.** `.sticky-bar :focus-visible` uses `--band-accent`: P2 9.65, P3 8.07, P5 9.13, P6 12.11. |

Also verified from round 2:
- Backdrop fades in.
- Spine fill transition removed.
- Hero C delays on tokens (`--d-panel`, `calc(var(--d-hero) + var(--d-page))`, `calc(var(--d-hero) * 3)`).
- Highlight clears after 1.6s.
- Agent result text is written at completion, so `role=status` now announces it.
- `.sheet-wrap` is a focusable named region.
- Pick buttons use visible "Pick" plus an sr-only variant name. That passes 2.5.3, and the text no longer swaps.
- Pause is hidden under reduced motion.
- Footer links are 44px.
- `.h-card` has `text-wrap: balance`.
- `.doc p` styles are scoped to Hero C, so the letter and lie text are back to body type.
- The P6 ruling uses `2.1em`, which matches the 2.1 line-height, and it now sits under the text (desk_p6_01).

---

## BLOCKERS

None.

---

## Not done: are these acceptable for a design board?

| Item | Verdict |
|---|---|
| **Caveat as a third family** (only the two pen notes) | **Acceptable on the board** as a documented exception. It's scoped to two short decorative words and labelled `aria-hidden`, and the sr-only corrections carry the meaning. For production, subset it to the glyphs used: `family=Caveat:wght@600&text=21%25%20mai` turns a ~40 KB family into a few hundred bytes. Or draw the two notes as SVG paths like the signature, and then the 2-family rule holds. Put a comment next to `--font-hand` saying it's the one exception. |
| **Some flex not converted to `.stack`/`.cluster`** | **Acceptable on the board.** It's a code-hygiene rule, and the rendered spacing is consistent and on tokens. Do the conversion when the chosen variants move into the real site. The repeated ones are `.btn-demo`, `.fit ul/li`, `.lab-head`, `.why`, `.agent-actions`, `.step`, `.track ul`, `.incl`, `.quote`, `.ask`, `.pcard`, `.fine`, `.guarantee`, `.week-key` and `.footer ul`. |
| **Raw px in icon and dot sizes** | **Acceptable.** Sizes (`width`/`height` of icons and dots) aren't spacing. The remaining raw *spacing* values are optical nudges; add a one-line comment or tokenize them when porting: `margin-top: 2px` (L243, L279, L325), `margin-left: 2px` (L238), `left/right: -2px` (L257), `vertical-align: -2px` (L458). Two of them are layout, not nudges, and are worth tokenizing even now: `left: 23px` (L403–404, use `calc(var(--sp-6) - 1px)`) and `calc(-1 * var(--sp-16) + 8px)` (L406, use `+ var(--sp-2)`). |

---

## SHOULD FIX

**S1. Drawer: a stale `animationend` listener can close the next drawer on its own** (L1118–1128)
- After a non-cancelable Esc, the dialog closes natively and `.closing` is removed. But the `done` listener added by `closeDrawer()` is never removed.
- On the next `showModal()`, the `sheet-in` animation ends and fires `animationend` on the dialog. `e.target === dlg`, so the stale `done` calls `dlg.close()`, and the drawer closes by itself about 320ms after opening.
- Related: the `::backdrop` `fade-in` animation can also fire `animationend` on the dialog (pseudo-element events go to the originating element). If someone presses Close within 320ms of opening, that cuts the slide-out short.
- One-line fix: `const done = e => { if (e.target !== dlg || e.animationName !== 'sheet-out') return; …`. Also remove the listener in the `close` handler: keep `done` in the outer scope and call `dlg.removeEventListener('animationend', done)`.
- While you're there, add `dialog.drawer.closing::backdrop { animation: fade-in var(--d-panel) var(--ease-accelerate) reverse forwards; }` so the backdrop fades out too.

**S2. Hero B: pausing during the 3.5s gap between plays blanks the demo** (L1190, L1213)
- `play()` clears the question, answer and file chip *before* its first `gate()`, and the gap `sleep(3500)` isn't gated.
- Pressing Pauză in the gap empties the window until Pornește is pressed.
- Fix: put `await gate(signal);` as the first line of `play()`, and gate the gap: `for (let t = 0; t < 3500; t += 200) { await gate(signal); await sleep(200, signal); }`.

**S3. Double state on the Pauză buttons** (`#heroPause` L1220, `#mqPause`)
- The label swaps Pauză/Pornește *and* `aria-pressed` toggles, so screen readers say "Pornește, toggle button, pressed".
- Keep one: a fixed label "Pauză" with `aria-pressed`, or a swapping label without `aria-pressed`.

**S4. The "Stilul meu" highlight only shows on the sign-off** (L1240–1241)
- `setSlot` clears every `.fresh` before highlighting its own slot. The Style card changes two slots (greeting and close), so the greeting change is never highlighted.
- Clear `.fresh` once in the click handler before `swap()`, not inside `setSlot`.

**S5. Hero B loses its context label on phones** (L242)
- Under 520px the label "Exemplu: un cabinet de avocatură" is hidden. It's the one line that tells a non-technical visitor what the demo shows.
- Hide the decorative dots instead: `@container (max-width: 520px) { .demo-dots { display: none; } .demo-label { font-size: 13px; } }`.

**S6. Smaller carry-overs (fine on a board, do them when porting)**
- Copy fallback textarea (L1139): add `ta.style.inset = '0 auto auto 0'` so iOS doesn't scroll the drawer body.
- Agent plan states (`run`/`done`) are visual only. Add sr-only "(în lucru)"/"(gata)" in each `li`.
- Clear the old result text at the start of `runAgent()` (`res.textContent = ''`), so screen readers don't find last run's result while the new run is going.
- Founders A under 460px: the 96px photo next to text still leaves a narrow column (mobile_p3_12). Stack them: `.founder { grid-template-columns: 1fr }`, with the photo at 96px above.
- JS choreography timings (26/60/220/400/500/600/3500ms) aren't on tokens. That's acceptable for a scripted demo; read them from CSS custom properties when productizing.
- Heading outline: mock `h2`s sit under board `h3`s. Add `role="region" aria-labelledby` on each `.variant` if the board itself must be screen-reader friendly.

---

## Contrast: failures and borderline only

No failures in palettes 2, 3, 5 or 6. The new pairs pass:
- guarantee box text: at least 9.12
- read file chips (`.files .read`, on-accent on accent): at least 6.14
- `.phase` in text-2: at least 6.44
- sticky-bar focus ring: at least 8.07

The lowest text pair overall is 5.07 (P6 accent-2).

| Palette | Pair | Ratio | Need | Status |
|---|---|---|---|---|
| all | `.photo-box` placeholder initials | 2.09–2.16 | 3.0 (large) | borderline. It's a photo placeholder; real photos replace it at launch |
| Chrome | `--chrome-line` boundary of unpressed toolbar controls | 1.56 | 3.0 (1.4.11) | borderline. The text label identifies each control |
