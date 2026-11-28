# Round 4: motion review

Method:
- Re-read the code after `round3_changes.md`.
- Measured live in the browser pane (`index.html?demo=2&prof=avocat`). I clicked "Aprobă planul", sampled the page-relative top of `#labCta` every 25ms for 5.5s, then ran it a second time ("Pornește din nou").
- No headless Edge profiles were created.

## Measurements: top of the lab button below the carousel

| Width | Before click | Run 1 (all samples) | Run 2 (all samples) |
|---|---|---|---|
| 375 | 2018.6 | 2018.6 | 2018.6 |
| 798 | 1813.8 | 1813.8 | 1813.8 |
| 1280 | 1920.9 | 1920.9 | 1920.9 |

It holds at zero movement, to the tenth of a pixel, at all three widths and on both runs.

The marker's computed `box-decoration-break` is `slice` across its 2 line fragments, so it draws as one stroke over the line break.

## Scores (round 3 in brackets)

| Area | Score |
|---|---|
| **Overall** | **9** (8.5) |
| Choreography | 9 (8.5) |
| Feedback to user actions | 9 (8) |
| Consistency with tokens | 8.5 (8) |
| Performance safety | 8.5 (8) |
| Restraint | 9 (9) |

## Remaining blockers for 9

None.

## Polish (optional, not scored)

- **Agent table blinks empty for a moment.** At about 2s, all ghost bars vanish at once and the real rows then fade in one by one, so the table is blank briefly. Building the rows over the ghosts (`tr.replaceWith`) one at a time would keep the table visibly "filling in".
- **Tab label colour leads the sliding ink by about 70ms.** Fix: `.has-ink > .tab { transition: color var(--d-panel) var(--ease-spring-soft); }`.
- **Nav morph has no hysteresis.** Float above 32px, settle below 8px.
- **WAAPI duration is hard-coded.** `setSlot` uses a literal `320`; read `--d-panel` instead.
- **Signature underline draws together with the name.** Split the subpath so it draws after.
