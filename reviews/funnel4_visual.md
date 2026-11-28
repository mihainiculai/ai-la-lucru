# Funnel review 4: visual / art direction

Evidence: `shots/funnel5/*`, compared against `reviews/funnel3_visual.md`.

## Score: 9.0 / 10 (round 3: 8.3)

| Criterion | R3 | R4 |
|---|---|---|
| Hierarchy | 8.5 | 8.5 |
| Typography | 8.5 | 8.5 |
| Colour / palette discipline | 9 | 9 |
| Spacing (4/8 grid) | 8.5 | 9 |
| Alignment / centring | 8.5 | 9 |
| Consistency with index.html | 8.5 | 9 |
| Phone rendering | 8 | 9 |
| Desktop rendering | 8 | 9 |

**Verified:**
- **confirmare.html:** all four "Ce urmează" steps render with the timeline on desktop and phone. The side cards sit in the right column again, and "Adaugă în calendar" fits on one line on phones.
- **plan.html, phone:** the cards stay inside the viewport, and the lesson tags wrap cleanly.
- **firma.html:** the new "Unde lucrezi" select is 48px, the same as the inputs, so the column rhythm holds.
- **Lead dialog:** no regressions.

## Blockers for 9
None.

## Polish (does not block 9)
1. **firma.html:** the subtitle still says "Completează trei câmpuri" above four fields, and the counter says "3 câmpuri de completat". Change the subtitle to "Completează câmpurile. Textul se actualizează pe loc." and count the select as pre-filled.
2. **Lead dialog opened from outside the lab** (`dlg_out_phone`): with no job chip chosen, the consent line already says "pentru avocați". Until a chip is picked, show "…pentru meseria ta".
3. **Headings:** firma's "Cere proforma" and plan's "Ai o întrebare înainte să te hotărăști?" are still sans `h3` section titles. Use `class="display h2"` to match every other section.
4. **Highlights:** plan's `.prompt mark` is grey petrol, while firma's placeholders are brass. Fix: `.prompt mark { background: var(--hl); }`.
5. **firma hero steps:** "HR." is alone on the last line of step 1. Fix: `.steps3 li span { text-wrap: pretty; }`.
