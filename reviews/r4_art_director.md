# Design board review, round 4 (art director, final check)

## SCORE: 7.5/10 now; 8/10 once the regression below is fixed (a one-function change)

## Round-3 blocker: agent table on mobile

**Fixed.** At 390px the "Plătit" column is hidden and "Stare" wraps, so "Diferență 90 lei" and "Nu apare în extras" are fully visible. There is no horizontal scroll. The result line below the table reads well. This is now a good mobile demo.

Also confirmed on desktop:
- The profession pickers now show 5 in a row.
- Strip B is labelled "not recommended".
- The testimonial indent is gone.
- Hero B no longer has the window dots.
- The footer has a refund-policy link and the address placeholder, and the Adobe non-affiliation wording is identical in both places.

## BLOCKER (new regression from this round)

1. **The hyphen "glue" script breaks every flex container that holds plain text.**
   - **Cause:** `glue()` replaces one text node with several sibling nodes (text, `<span class="nw">`, text). When the parent is `display:flex`, each of those nodes becomes its own flex item.
   - **"Who it's for / isn't" is visibly broken on desktop and mobile.**
     - "Lucrezi cu documente, | e-mailuri | și clienți și pierzi ore pe lucruri repetitive" renders as three columns.
     - "Ai încercat ChatGPT, dar nu știi cum | să-l | folosești serios în munca ta" does the same.
     - On a phone the first item becomes a 4-line, three-column jumble. This is the section most likely to be read closely.
   - **Every button containing a hyphenated word is affected:** "Rezervă-ți locul" now has a wide gap before "locul", because `.btn` is `inline-flex` with `gap:var(--sp-2)`. That is the main CTA, on every variant and palette.
   - Any other flex `li` with a hyphenated word (`.incl li`, `.track li`, `.plan li`) is at risk at narrow widths.
   - **Fix (one line in `glue()`):** wrap the whole replacement in a single inline element, so the flex parent still sees one item:
     ```js
     const wrap = document.createElement('span'); wrap.appendChild(frag); n.parentNode.replaceChild(wrap, n);
     ```
   - **Better long-term:** put the glue in the source HTML (`<span class="nw">e-mailuri</span>`, `3.000&nbsp;lei`) rather than rewriting the DOM at runtime.
   - After fixing, re-check "Who it's for", every button, Pricing A `.incl` and Founders B on mobile.

## Top 3 should-fix

1. **The Closing A signature still does not appear in any capture (desktop or end state).** Only the caption shows, under an empty gap. Two likely causes:
   - The no-JS fallback only helps when JavaScript is off. With JS on, the path stays hidden until the IntersectionObserver adds `.draw`, and that apparently doesn't happen in captures. A real visitor who scrolls fast past it, or uses a print or preview, may also never see it.
   - **Fix:** draw it on first intersection with `threshold:0`, plus a 3s timeout fallback that adds `.draw` anyway. Or skip the draw-on animation for the signature and fade it in instead.
   - Caveat is still not back on `.sig-caption`.
2. **Agent demo, desktop:** "Plătit" and "Stare" still sit about 16px apart in the filled table. Add `.sheet th:last-child,.sheet td:last-child{padding-left:var(--sp-6)}`.
3. **Palettes:** present P5 (Petrol & brass) as the recommendation. If P6 stays on the board, label it "the most playful option" so the client doesn't read it as a peer of P5.
