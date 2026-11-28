# Landing page review, pass 2 (art director)

## SCORE: 7.5/10

Big improvement on phone. Every section now genuinely fits the visible area. The agent demo's "flagged rows + 'Celelalte 6 facturi: în regulă'" summary is a smart phone adaptation. The curriculum (2×2 phase tabs with lesson ranges, then flat rows) is now one of the best sections. Type is comfortably readable for this audience.

One technical defect is left, and it breaks the "these guys know what they're doing" impression on desktop: View Transition ghosts. Fix it and this is an 8.

---

## Round-1 blockers: status

| # | P1 blocker | Status |
|---|---|---|
| 1 | Sticky bar and nav hide section content | **Fixed.** The bar no longer appears over the demos, "how it works" or the curriculum. On phone all sections fit under the nav. (One desktop leftover is merged into Blocker 1 below.) |
| 2 | Desktop type too small | **Fixed.** Demo text is about 17px, step bodies 16–17px, FAQ questions 17px. Readable for 50-year-olds. |
| 3 | Carousel bleeds into its neighbour | **Not fixed.** On the "2. Greșeala" slide, a fragment of the Context letter (the meter line, the yellow highlights, "…cu un") still shows at the far left edge of the viewport, outside `.track-clip`. The cause is different from what was assumed; see Blocker 1. |

---

## BLOCKERS

1. **View Transition ghosts: duplicate nav, and fragments that escape the carousel clip.**
   - **The duplicate nav.** In the desktop demo frames (`desk_04`, `desk_05`) two navs are visible at once: the full-width bar (logo far left, "Vezi cursul" far right) and the floating pill in the middle.
   - **The pricing band.** In the founders frame (`desk_09`) the sticky bar is drawn half-transparent on top of the pricing card, so two "Rezervă-ți locul" buttons overlap.
   - **Cause.** `.nav`, `.sticky-bar`, `.letter` and each `.slot` carry a `view-transition-name`, and every carousel or letter change runs inside `document.startViewTransition()`. During a transition, each named element is lifted into a top-level snapshot layer:
     - The old nav state and the new one are both painted.
     - The bar is snapshotted mid-hide.
     - The letter slots inside the off-screen Context slide are drawn above everything. `overflow:hidden` on `.track-clip` does not apply to transition layers, which is why the ghost sits outside the clip.
     - `::view-transition-group(nav){animation:none}` makes the nav ghost worse: the old and new snapshots sit in place without a clean swap.
   - **Fix:**
     - Remove `view-transition-name` from `.nav` and `.sticky-bar`. Their morph and show/hide already have CSS transitions, so they don't need View Transitions.
     - Assign the slot and letter names only while the Context slide is active and the change happens inside it: set `el.style.viewTransitionName` right before `startViewTransition`, and clear it in `vt.finished.then(...)`.
     - Do not wrap slide-to-slide navigation in a View Transition at all; the track's scroll-snap is the animation.
   - **Verify** by capturing mid-interaction, about 150ms after a chip click and after a tab click. No element should appear outside its container, and only one nav should be visible.

---

## SHOULD FIX (top items)

1. **The demo section lost its headline.** In carousel state the only heading is "Începem cu un exemplu pentru avocați", set in 17px bold body type. That makes it the weakest heading on the page, on its most important section. Keep the display H2 ("Trei exemple pentru avocați", `h2` Newsreader). Make the "Începem cu…" line its lede, with "Schimbă meseria" next to it.

2. **The desktop demo slides are lopsided.** On "Greșeala" the left column holds only "Unde a greșit AI-ul?" and one line, leaving about 300px of empty card beside a full right column. Context and Agent have the same problem to a lesser degree.
   - **Fix:** on ≥900px, put the title and instruction in one row above, then the text and explanation full width side by side (text 60% / explanation 40%).
   - Also, on desktop the instruction should say "Treci cu mouse-ul sau dă clic pe textul roșu", not "Atinge", which is a touch verb. Swap the wording with `@media (hover:hover)` or JS.

3. **The Context chips on phone became three tall boxes** with the × stacked above a wrapped label ("Contractul / clientului"). They read as tiles, not toggles. Use pill chips with the icon inline, `flex-wrap:wrap`, so you get 2 on the first row and 1 on the second (the desktop already does this). It costs about 44px of height, and the section has room: the agent demo is the tallest at 683/780.

4. **Agent tiles:** eight solid petrol tiles with white ticks are the loudest block on the page once the run finishes. Use the toned style from the board: `color-mix(accent 15%, card)` fill, an accent outline and an accent tick.

5. **Hide the bar at the dark band.** Hide the sticky bar as soon as the pricing band's top edge enters the viewport, not when the band is centred. That way it never coexists with the price card's own button (`rootMargin:"0px 0px -10% 0px"` on the observer for `#price`).

6. **Small typography:** use an en dash in ranges ("Lecțiile 0–2", "2–3 ore"), and keep "Lecțiile 0–2" at 14px (not smaller) in the desktop tabs.
