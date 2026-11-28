# Round 3 visual review: art director

Sources: shots/review3, reviews/round2_changes.md, and re-reads of the CSS. Owner decisions and pending owner data (portraits, identifiers, processor) are not scored. I took no new screenshots, so no headless browser was run.

## Overall: 8.1 / 10 (R1 7.0, R2 7.6)

Real gains this round:
- The hero marker is now one continuous brass stroke.
- The dark sections sit inside the petrol family.
- The firma hero is on the grid, and its numbered items with Newsreader numerals read as editorial.
- Checkout step 4 is aligned.
- The calendar labels fit on desktop.
- The funnel pages are on the 4-step type scale.

| Criterion | R1 | R2 | R3 |
|---|---|---|---|
| Hierarchy | 7 | 7.5 | 8 |
| Typography | 7 | 7 | 7.5 |
| Colour | 7.5 | 7.5 | 8 |
| Spacing and grid | 7 | 7.5 | 8 |
| Consistency across pages | 6.5 | 7.5 | 8 |
| Polish and craft | 6.5 | 7 | 7.5 |
| Mobile visual quality | 7 | 7.5 | 7.5 |

## Is the landing page's type exemption acceptable?

**Partly.** The one-screen rule justifies *smaller* steps on phone. It does not justify *more* steps.

index.html still uses 11, 12, 13, 14, 15, 16, 17, 18, 20, 21 and 22px for body and UI text: 19 uses of 15px, 35 of 16px and 13 of 17px. The landing page and the funnel now speak different type languages, and the eye notices the jump from the price card to checkout.

You can tokenise without growing any section by giving the landing page a compact phone scale:

```css
/* index.html :root */
--fs-xs: 13px; --fs-s: 15px; --fs-m: 16px; --fs-l: 18px;
@media (min-width: 900px) { :root { --fs-xs: 14px; --fs-s: 16px; --fs-m: 18px; --fs-l: 20px; } }
```

Map the literals as follows:

| Literal | Token |
|---|---|
| 12, 13, 14 | `--fs-xs` |
| 15, 16 | `--fs-s` |
| 17 | `--fs-m` |
| 18, 20, 21 | `--fs-l` |

`.cell` keeps 11px, as a one-off for the calendar. On phone, 16→15 and 17→16 save height rather than add it, so every section still fits one screen. Re-run the 390×844 screen check after the change.

## Remaining blockers for a 9

### 1. plan.html, phone: task headers are now inconsistent and worse in card 1
The lesson tag is set with `order: 3` but nothing forces it to wrap. When there is room it sits beside the title, so card 1's title breaks into four lines ("Răspunsuri / la / întrebările / clienților"). In card 2 the tag drops below the title. Two adjacent cards now have two layouts.

Fix in plan.html, inside the phone media query at line 52:

```css
.task-top { flex-wrap: wrap; row-gap: var(--sp-2); }
.task-top h3 { flex: 1 1 calc(100% - 32px - var(--sp-3)); }
.task-top .lesson-tag { order: 3; margin-left: calc(32px + var(--sp-3)); }
```

The title then always fills the row, and the tag always sits on its own line under it.

### 2. index.html: the landing body text is not on the type scale
See the section above. Apply the compact token mapping.

### 3. index.html #pret: the price card's text alignment, and the empty space on desktop
- **Phone:** the new "Nu știi încă? Ia gratuit planul…" link is centred and wraps to two lines. The rest of the card is left-aligned. Fix: `.price-card .alt-link { text-align: left; display: block; }`, with no `margin-inline: auto`.
- **Desktop:** the left column ends at about y=410 while the card runs to y=580, leaving roughly 170px of empty petrol. Fix: move the three small-print lines (first session, early-bird bonus, Claude Pro) from the card to the left column, under the ticks:

  ```css
  .fine { margin-top: var(--sp-6); padding-top: var(--sp-4); border-top: 1px solid var(--line); font-size: var(--fs-xs); color: var(--text-2); display: grid; gap: var(--sp-1); }
  ```

  The card keeps the price, the instalment line, the CTA and the plan link. On phone, `.fine` follows the card, so the screen height doesn't change.

### 4. index.html #cum, phone: the calendar cells still have no labels
The desktop labels now fit at 11px. On 390px the 14 cells are bare colour squares: the "Noi" and "Tu" row headers tell you who, but not what happens on each day.

Fix: give each cell a short label and show it below 900px.

```html
<span class="cell ..." data-short="L">Live</span>  <!-- L, T(emă), G(rup), F(eedback), P(redai) -->
```
```css
@media (max-width: 899px) {
  .cell { font-size: 0; }
  .cell::after { content: attr(data-short); font-size: 12px; font-weight: 700; }
}
```

Add a single legend line under the grid: `L live · T temă · G grup · F feedback · P predai`, at `--fs-xs` in `--text-2`. It costs about 20px, which the section has to spare.

These are the last four items I'd fix before calling it a 9. The rest is pending owner data: the portraits alone will move hierarchy and polish by about half a point each.
