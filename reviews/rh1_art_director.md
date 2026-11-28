# Section rhythm review, pass 1 (art director)

## SCORE: 8/10 for Rhythm A (B: 7, C: 6.5)

The flatness problem is solved. The page now has chapters, and the client will feel it the moment he scrolls. It does not become busy, because every colour is from one family and the themes are applied with discipline:
- one cool tint (mist), one warm tint (sand), two pale neutrals (cream, white), two darks (petrol, ink);
- the components re-skin correctly, with brass buttons on dark sections, a brass active tab, and cream slides inside a petrol demo band.

The demo carousel on petrol (cream slide cards on a petrol stage) is the best new moment: the "try it" section now looks like a stage. Contrast holds everywhere I checked.

## BLOCKERS

None for Rhythm A. If the client picks B or C, fix Should Fix 1 first: those rhythms have a hero/nav seam on the first screen.

## Recommended rhythm: **A**

Why A wins:
1. **The first screen is seamless.** The nav bar is cream and the hero is cream, so the page opens calm. In B (sand hero) and C (mist hero), the cream nav bar sits as a visible stripe on top of a tinted hero. That is the worst place for a seam.
2. **Its darks fall exactly on the three moments that matter:**
   - petrol for **try it** (demo),
   - ink for **commit** (pricing),
   - petrol for **close**.

   They are evenly spaced (sections 3, 7, 10), so the page has a pulse rather than a pattern.
3. **Its tints carry meaning.** Mist for the curriculum (cool, "study"), then sand for the founders (warm, "people"). That cool-to-warm turn right before pricing is a nice emotional build.
4. **The warm sand sits next to the people.** In C, the cool mist hero makes the grey photo placeholders read cold and clinical.

B's dark ink demo is more dramatic than A's petrol, but its ending inverts the hierarchy: an ink closing followed by a brighter **petrol footer**. A footer should recede, not get louder than the call to action.

## Pairings that fail or are weak

1. **B and C: hero vs. nav seam.** Covered under "Why A wins" above. If they stay switchable, make the top bar transparent over the hero (take its background from the section's `--sec-bg`) until the pill morph kicks in.

2. **Cream next to white is not a transition, it's a seam** (`#F7F3EC` against `#FFFFFF`, a ΔL of about 3).
   - In A: hero to "E pentru tine?", and testimonials to FAQ.
   - In B: "E pentru tine?" (cream) to how (white), and sand → white → closing.

   At 1440px it reads as an accidental rendering edge, not a deliberate change.
   - **Fix:** never put cream and white next to each other. In A, make "E pentru tine?" **sand** or **mist** and keep the testimonials white. Alternatively, keep the change but add a deliberate 1px hairline (`border-top:1px solid var(--line)`) at the boundary.
   - My preferred A': hero cream / fit **mist** / demo petrol / how cream / curriculum **white** / founders sand / pricing ink / testimonials white / FAQ cream / closing petrol / footer ink.

     Curriculum on white also gives its tab pill more presence. On mist, the white tab track is the only white thing, which is fine but slightly floating.

3. **Two darks in a row at the end (all rhythms): closing then footer.** Petrol → ink in A works, because the footer darkens and recedes. Keep it that way round in every rhythm; fix B's ink → petrol. Also add a hairline between closing and footer so they don't merge on low-contrast screens.

4. **The "Tema" swatch in the week legend vanishes on light themes.** It is `fill 30%` on cream or white. The swatch and the six non-live day tiles are only distinguishable from the background by hue.
   - **Fix:** `.week-bar span{box-shadow:inset 0 0 0 1px var(--line)}` and the same on the legend swatch.

5. **Picker cards on dark bands** (`--card #215F6E` on petrol `#134E5E`, `#1D2D36` on ink). The text is fine, but the card edge is about 1.2:1. Visually they hold only thanks to the 1px line.
   - Raise `--card` on petrol to `#246677`, and make the hover state clearly lighter (`color-mix(in srgb, var(--text) 10%, var(--card))`).
   - The empty radio circles are thin on dark, so set the stroke to 2px.

6. **Pricing band on ink (A/C) or petrol (B).** The left column is top-aligned now, but it leaves about 400px of empty dark below the subtitle on desktop. This is still the round-3 note: put the guarantee line, with its shield icon, under the subtitle as a large trust statement. On a dark band, the emptiness is more noticeable than it was on cream.

## Motion

Tasteful and correct:
- a 16px rise with a decelerate curve;
- a 60ms stagger;
- a spring only on the step numbers;
- skipped for reduced motion;
- print-safe.

Three cautions:
1. **It is applied to too many groups (15 selectors).** If everything rises, it is the "AOS template" tell, and the motion stops meaning anything. Keep it on: section heads, the "how" steps (number pop), the week bar fill, the price card, and the closing. Drop it from: `.fit li`, `.acc-item` (FAQ), `.opt`, `.founder`, `.person`, `.phase-tabs`. Those are reading content, and they should already be there when the eye arrives.
2. **The stagger index is computed from the element's position among its siblings.** In longer lists that means up to about 600ms of delay before the last item appears; cap it: `transition-delay:min(calc(var(--i)*var(--stagger)), 240ms)`.
3. **Anchor jumps.** When a nav link lands on a section, its contents fade in after the jump, so the visitor briefly sees an empty band. On `hashchange` or nav click, add `.in` to every element in the target section immediately.

## Top fixes (in order)

1. Ship **Rhythm A**. Change "E pentru tine?" to mist (or sand) so no cream section touches a white one, or add hairlines at cream/white boundaries.
2. Reduce scroll-in motion to section heads plus the 4 signature moments, and cap the stagger delay at 240ms.
3. Pricing band: fill the empty left column with the guarantee as a trust block.
4. Add outlines to the week-bar tiles and legend swatch; strengthen the picker card and radio contrast on dark bands.
5. If B or C stay available to the client: make the hero nav transparent, and make sure the footer is always the darkest band.
