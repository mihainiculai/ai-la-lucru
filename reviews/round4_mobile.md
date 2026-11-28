# Round 4: mobile UX re-score (phone, 390×844)

**Method.** I ran headless Edge over CDP with mobile emulation and touch, and deleted every temp profile afterwards (0 left).

**What I measured:**
- section heights and horizontal overflow;
- the demo for 3 professions across all slides, with the chips toggled;
- the smallest rendered font sizes;
- the lead sheet, by hit-testing the drag strip and replaying pointer sequences.

## Overall: 9 / 10

| Criterion | R3 | R4 |
|---|---|---|
| Tap targets and reach | 8.5 | 9 |
| One-screen fit (390×844) | 9 | 9 |
| Readability | 8.5 | 8.5 |
| Forms | 8.5 | 9 |
| Navigation and orientation | 8.5 | 9 |
| Interaction quality | 8.5 | 9 |

### Verified
- **Drag strip:** 334×48px across the top of the sheet. It hits at the left edge and at the centre, and the close button (44px) stays tappable to its right.
- **Short drag (40px):** the sheet follows the finger, then springs back on release; it stays open and `transform` is cleared.
- **`pointercancel` mid-drag (180px):** the sheet resets, stays open and is not stranded.
- **Long drag (180px) then release:** the sheet closes through the `sheet-out` animation.
- **Sections:**

  | Section | Height |
  |---|---|
  | hero | 693 |
  | pentru-cine | 676 |
  | demo | 706–740 |
  | cum | 745 |
  | program | 731 |
  | echipa | 632 |
  | pret | 760 |
  | intrebari | 587 |
  | final | 419 |

  All fit the 780 budget, or 700 under the bar. There is no horizontal overflow.
- **Demo:** the height is identical across the 3 slides for every profession. The lab CTA stays on screen (bottom edge 697–750).
- **Already confirmed in R3 and unchanged:** the sticky bar behaviour, checkout Enter → next field, and the `visualViewport` keyboard lift.

## Remaining blockers for 9
None.

## Recommended, not blocking
- **Small text from the compact type scale.** The week view `.lane`, `.d` and `.who` render at 12px. The demo table cells, the stepper items, the week legend and the lesson number/day tags render at 13px. For a 35–55 audience, raise `--fs-xs` to 14px on phone, and give `.lane`/`.d`/`.who` a 13px floor. Re-check the `cum` section afterwards: it is 745 of 780.
- **Checkout keyboard labels.** Add `enterkeyhint="next"` to `#email` and `#phone`, so the key label matches the behaviour, which already moves to the next field.
- **Not counted by owner decision.** 360px widths and in-app browser heights remain on the owner's list.
