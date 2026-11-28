# Landing page review, pass 3 (art director, final check)

## SCORE: 8/10. Ready to show the client.

## Round-2 blocker: View Transition ghosts

**Fixed.** The fresh captures are clean:
- `desk_04` and `desk_05` show a single nav pill.
- No piece of the Context letter escapes the carousel on the "Greșeala" slide; the far left edge is empty.
- `desk_09` (founders) has no price bar drawn over the pricing card.
- The only remaining `view-transition-name` is `demo-body`, used for the picker-to-carousel swap, which is the right place for it.

The other fixes from my list also land:
- The display heading is back in carousel mode.
- The desktop "Greșeala" slide is balanced: instruction full width, then text and explanation side by side.
- Phone chips are wrapping pills again.
- The invoice tiles are toned down.
- The price bar hides as pricing enters.

## BLOCKERS

None.

## Top 3 should-fix

1. **Touch and mouse wording.** The phone capture of "Greșeala" says "Treci cu mouse-ul peste textul roșu sau dă clic…". Also, step 3 says "Atingi și afli de ce" on both phone and desktop.
   - The emulated phone may be reporting a hover-capable pointer. Use `matchMedia('(hover: hover) and (pointer: fine)')` rather than `(hover: hover)` alone, and check on a real iPhone or Android.
   - Make the step-3 label follow the same switch ("Atingi" on touch, "Dai clic" with a mouse), or use a neutral verb ("Alegi și afli de ce").

2. **The Context highlight fade is inconsistent.** In the desktop end state, "Stimate domnule Popescu," and the signature block are both still highlighted yellow, while the phone end state has faded to none. Make sure only the latest changed line is highlighted and that it always fades after about 1.6s. Check this is not just capture timing.

3. **Pricing band, desktop.** The left column is vertically centred in a tall dark band, which leaves about 250px of empty petrol above "Un singur preț…". Top-align it with the price (`align-items:start`), and fill it with the guarantee shield line, which is a selling point now hidden at the bottom of the card.

**Note for the client:** the desktop hero and founders sections depend on real, warm, well-lit photos. Brief the photographer before launch.
