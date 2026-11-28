# Round 5 visual review: art director

**Scope:** the index.html price section. I took fresh screenshots with tools/snap.py at 1440×900 and 390×844, using `/index.html?s=1#pret`; plain `#pret` renders blank in snap.py, so the `?s=1` flag is needed. The screenshots are in the session scratchpad, not in shots/. The script deleted its temp profile, and no `edgeshot_` folders are left.

## Overall: 8.7 / 10 (R1 7.0 → R2 7.6 → R3 8.1 → R4 8.4)

| Criterion | R4 | R5 |
|---|---|---|
| Hierarchy | 8 | 8.5 |
| Typography | 8.5 | 8.5 |
| Colour | 8 | 8 |
| Spacing and grid | 8 | 8.5 |
| Consistency across pages | 8.5 | 8.5 |
| Polish and craft | 8 | 8.5 |
| Mobile visual quality | 8.5 | 8.5 |

## Verified
- **Desktop.** With `align-items: center`, the left column (H2, lede and ticks, y≈235–510) sits centred against the card (y≈145–610). The screen now reads as a deliberate two-column composition, with no dead corner.
- **Phone and desktop.** The "Nu știi încă? …" link is left-aligned and flush with the rest of the card.
- **Phone.** The section still fits one 390×844 screen, with about 25px to spare under the card.

## Blockers for a 9 within our control
None. The remaining gap to 9 is the owner's photography: the hero, the team, the FAQ avatar and the checkout avatars.

## Optional nit (not a blocker)
The link wraps with "meseria ta" alone on the second line, at both sizes. Fix: `.not-ready .text-btn { text-wrap: balance; }`.
