# Round 4 visual review: art director

Sources: shots/review4, reviews/round3_changes.md, and a re-read of index.html. Owner decisions and pending owner data (portraits, identifiers, processor) are not scored. No headless browser was run.

## Overall: 8.4 / 10 (R1 7.0, R2 7.6, R3 8.1)

Verified in place:
- **Landing type scale.** The only raw body sizes left are 11 and 12px (calendar, a few labels). Everything else uses tokens, and each section still fits one phone screen.
- **Phone calendar.** The one-letter cells and the legend read clearly.
- **plan.html.** Task titles take the full row, and the tag sits consistently underneath.
- **Hero marker.** One continuous stroke across the line break.

| Criterion | R3 | R4 |
|---|---|---|
| Hierarchy | 8 | 8 |
| Typography | 7.5 | 8.5 |
| Colour | 8 | 8 |
| Spacing and grid | 8 | 8 |
| Consistency across pages | 8 | 8.5 |
| Polish and craft | 7.5 | 8 |
| Mobile visual quality | 7.5 | 8.5 |

## Remaining blockers for a 9 (within our control)

### 1. index.html #pret: the "not ready" link is still centred (bug)
`.price-card .not-ready { text-align: left }` (line 291) is set on the `<p>`. The text sits inside a `<button class="text-btn">`, and buttons centre their own content by default, so on both phone and desktop it still renders centred and wraps to two lines.

Fix:

```css
.text-btn { text-align: inherit; }
```

Or, scoped: `.price-card .not-ready .text-btn { text-align: left; }`.

### 2. index.html #pret, desktop: about 170px of empty petrol under the ticks
This was not moved this round. The left column ends at about y=415, while the card runs to y=610. This is now the only screen on the site whose two columns are visibly unbalanced.

Fix: move the three small-print lines from the card to the left column, after `.incl`. Use `<ul class="fine">` with:

```css
.fine { margin-top: var(--sp-6); padding-top: var(--sp-4); border-top: 1px solid var(--line); display: grid; gap: var(--sp-1); font-size: var(--fs-xs); color: var(--text-2); }
```

On phone `.fine` comes after the card in source order, so the height doesn't change. If the owner wants the small print inside the card, the alternative is `@media (min-width: 900px) { .price-grid { align-items: center; } }`: the left column becomes vertically centred against the card, with about 85px above and below, which reads as intentional.

With these two fixed, I'd put this at 8.7–8.8 before photography. The real portraits are what take it to 9.
