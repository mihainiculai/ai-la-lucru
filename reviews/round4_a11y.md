# Round 4: accessibility re-audit (WCAG 2.2 AA)

Method: read `round3_changes.md`, checked the source, then ran a live contrast and DOM check at 375 px in the app's built-in browser pane. No headless browser and no temp profiles were used.

## Scores

| | R1 | R2 | R3 | **R4** |
|---|---|---|---|---|
| **Overall** | 7 | 8 | 8.5 | **9** |
| Perceivable | 7 | 9 | 9 | **9** |
| Operable | 6.5 | 8.5 | 9 | **9** |
| Understandable | 8 | 7.5 | 8.5 | **9** |
| Robust | 7 | 8 | 8.5 | **9** |

## Round-3 blockers: verified fixed

- **Mistake spans:** use `aria-pressed` (`index.html:1058`). Events are now `mouseenter` and `click` only (`:1066`), so focus no longer changes state. There is no `aria-expanded` left on them.
- **Dialog job group:** `#dlgProf` has `aria-describedby="dlgProf-err"` (`:773`).
- **Empty live regions:** kept rendered (`index.html:279`, `funnel.css:129`).
- **CUI error:** focus returns to `#cui` (`inscriere.html:226`), so the error is read through `aria-describedby`.

## New parts

**Phone calendar letters (`.cell::after`).** These pass.
- Contrast at 13 px:
  - L/F on petrol: 10.3:1
  - G on the tint: 8.1:1
  - L/T on brass: 9.1:1
- The CSS-generated letters are not part of the buttons' names. Each `.wday` keeps its `aria-label` ("Luni", and so on), so the letters are not read as stray text.
- The legend is `aria-hidden`. That is correct, because the same information reaches screen readers in full through the `#dayinfo` live region on selection.
- Targets are 35×100 px.

**Compact type scale.** This passes.
- Phone sizes in use are 12–44 px. There are 11 runs at 12 px, all short labels.
- The full-page scan at 375 px found **no text below 4.5:1** outside decorative `aria-hidden` initials.

## Remaining blockers for 9

**None.** I found no AA failures, and the keyboard and screen-reader paths are sound.

What still separates this from a 10 (optional):
- Forced-colors styles for the tab and week "ink", which disappears in Windows High Contrast.
- `<h3>` headings for the lesson cards and FAQ questions.
- `autofocus` on the dialog's first field.
