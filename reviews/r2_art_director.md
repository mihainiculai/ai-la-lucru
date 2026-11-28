# Design board review, round 2 (art director)

## SCORE: 7/10

Big step up. Hero C is now the best thing on the board and could carry the site. The type system is consistent. Taking the cards out of Format A and the testimonials helped. P5 is now a genuinely premium palette.

The desktop board is close to client-ready. Mobile is not: the price band (the most important block on the page) overflows and gets clipped at 390px, and a container-query mistake leaves every variant with desktop gutters on a phone.

Fix the 3 blockers below and this is an 8.

Note: the provided desktop tiles stop at FAQ B (the 16000px capture limit). I rendered Closing and Footer myself to review them. The coordinator should raise the capture height in `shoot.py`.

---

## Round-1 blockers: status

| # | R1 blocker | Status |
|---|---|---|
| 1 | Hero C notes on the wrong corners | **Fixed.** "21%" sits above "19%" and "25 mai" above "15 martie", both anchored via `.fix .note`. |
| 2 | Handwriting font fallback | **Fixed.** Caveat is loaded. Signature and caption are consistent. |
| 3 | Hero C headline breaks badly | **Fixed.** It is now 3 lines and "Și" opens line 2. "fără / să clipească" is acceptable. |
| 4 | FAQ B crushed | **Fixed.** Full row plus a container query. Questions sit on one line. |
| 5 | Curriculum B nested scroll | **Fixed.** Page-scroll driven, with a sticky intro and no dead space. |
| 6 | Pricing B misaligned | **Fixed.** Titles, prices and CTAs line up. The 2.471 + VAT = 2.990 maths checks out. |
| 7 | Agent demo 6 rows vs "opt facturi" | **Fixed.** 8 rows, a "Stare" column, and no "Dedeman !" spacing bug. |
| 8 | Agent empty state | **Mostly fixed.** See Should Fix 5: 4 skeleton rows for 8 results, and the bars don't line up with the columns. |
| 9 | Notebook ruled lines through type | **Fixed.** Lines appear only on `.doc` surfaces. |
| 10 | Tinted gradient placeholders | **Fixed.** Flat grey boxes now match what the intro text promises. |

---

## BLOCKERS (remaining)

1. **Pricing A overflows and is clipped on mobile (390px).** The price card runs past the band's right edge. Three things get cut off: the "TVA inclus, sau 3 rate lunare de 1.000 le…" line, the right end of the "Rezervă-ți locul" button, and the Claude Pro fine print. The lede above is cut too.
   - **Cause:** `.price{white-space:nowrap}` is inherited by `.price-sub`. Under 900px, `.price-a` switches to `grid-template-columns:1fr`, which has an `auto` minimum, so the nowrap line sets the column width.
   - **Fix:** `.price-sub{white-space:normal}` and `@container (max-width:900px){.price-a{grid-template-columns:minmax(0,1fr)}}`.
   - Also check `.sticky-bar` and `.sheet` at 390px for the same pattern.

2. **Mobile padding never shrinks.** The rule `@container (max-width:640px){.pad{…}}` cannot match. `.pad` is set on `.stage`, and `.stage` is itself the `container-type:inline-size` element. A container query only styles the container's descendants, never the container itself.
   - **Result:** every variant keeps 48/40px padding inside a 366px stage. That leaves a 286px text column, about 28 characters per line. The Hero A headline runs to 6 lines, the Hero B headline to 5 centred lines, and the bios to 13 lines.
   - **Fix:** move `container-type:inline-size` to `.variant`, so `.stage.pad` becomes a descendant. Or use `@media (max-width:640px){.pad{padding:var(--sp-8) var(--sp-5)}}`.
   - Re-shoot mobile afterwards. Several mobile complaints below may disappear.

3. **The Context demo's end state is a slab of yellow.** With all three chips on, every paragraph of the letter carries `--hl`. Now that the letter is a serif document, that reads as four yellow bars, not "look what changed". This is the payoff moment of the demo, and I flagged it in round 1.
   - **Fix:** highlight only the slot that just changed, then fade it, e.g. `.slot.fresh{animation:hl-fade 1.6s var(--ease-standard) 900ms forwards}` with `@keyframes hl-fade{to{background:transparent}}`. Re-add `.fresh` on each toggle (remove the class, force a reflow, add it again).
   - Optionally keep a thin `--accent` left rule on changed paragraphs, so the final state still shows what the context added.

---

## SHOULD FIX

1. **Hero A headline is too long.** It is 15 words at 72px over 4 lines, and says "AI" twice ("…cu AI de la doi ingineri care construiesc sisteme AI la Adobe."). That is the heaviest hero on the board.
   - Cut it to 2–3 lines, e.g. "Învață să lucrezi cu AI de la doi ingineri Adobe." Put "care construiesc sisteme AI" in the lede.
   - The staggered portraits also leave the two captions at different heights (1428 vs 1476). Put the captions inside the boxes, at the bottom, or use `align-items:end` on `.portraits`.

2. **Hero B has three problems:**
   - The lock icon under the demo is pinned at the far left while its text is centred, so it looks detached. Fix: `.demo-note{display:block;text-align:center}` with the svg inline (`display:inline-block; vertical-align:-3px; margin-right:var(--sp-2)`).
   - On mobile the window title wraps to 3 lines, squeezed between the macOS dots and "Pauză". Fix: hide `.demo-dots` under 460px and put `white-space:nowrap; overflow:hidden; text-overflow:ellipsis` on the title.
   - The macOS traffic-light dots are still a tech cliché for this audience. Use a document path instead.

3. **Format A connector line overshoots.** `.steps::before{right:16%}` runs the line about 120px past step 3 into empty space. Draw segments between circles only: per-step `::after` from the circle edge to the next column's circle, and none on the last step. Or end the line at `right:calc(33.333% - var(--sp-8) + 48px)`.

4. **Format B calendar still has three unexplained tints:** yellow for homework, blue-grey for feedback, white for free/Q&A. The footnote doesn't decode them. Add a three-swatch legend above the grid ("Sesiune · Temă · Feedback"), or drop the tints and rely on the day text.

5. **Agent demo empty state is not finished.**
   - It shows 4 skeleton rows where 8 results will appear.
   - The skeleton bars are left-aligned, while the "Factură/Plătit" headers are right-aligned.
   - "Plătit" and "Stare" sit only about 16px apart.
   - There are about 130px of white under the hint.
   - **Fix:** 8 skeleton rows; `justify-self:end` on the bars in `.r` cells; `th.stare,td.stare{padding-left:var(--sp-6)}`; fixed column widths (`Furnizor 36% / Factură 20% / Plătit 20% / Stare 24%`).
   - Separately, the read state of the invoice chips (`accent 14%` on top of `--surface`) is barely different from unread. Add a check icon and switch to `--text`.

6. **Agent plan, done state:** in the clicked-through shot the step numbers render dark on the teal circle (about 2.4:1). `.plan li.done .st{color:var(--on-accent)}` exists, so something more specific overrides it, or the capture caught the end of a transition. Verify it. Better: swap the number for a white check when a step is done.

7. **Pricing A is unchanged from round 1.**
   - The guarantee ("Banii înapoi integral…") is still 15px grey fine print under the button, and it breaks as "sesiunea / 5." Use `sesiunea&nbsp;5`.
   - The left column is still vertically centred, with about 250px of empty dark above and below.
   - **Fix:** `.price-a{align-items:start}`. Move the guarantee into the left column under the lede as its own trust statement (Fraunces 24px), and add a seats line.

8. **Profession picker is untouched.**
   - B leaves an empty sixth slot on desktop.
   - On mobile, B stacks 5 full-width cards (about 750px for a single question).
   - In A, "Altceva" sits alone on row 2.
   - **Fix:** `.prof-cards{grid-template-columns:repeat(5,minmax(0,1fr))}` at ≥1100px, and 2 columns under 460px with "Altceva" set to `grid-column:1/-1`. For A, use `padding-inline:var(--sp-4)` so all five fit on one row.

9. **Testimonials.**
   - B (marquee) is still there: moving text to read, `linear`, and cut cards at both edges. Cut it.
   - A is much better without cards, but the empty pale avatar circles look like broken images. Drop them and lead with the profession.

10. **Letter line-height.** The Context letter inherits `line-height:2.1` from `.doc p`, which only Hero C needs, to make room for the pen notes. On mobile the letter becomes double-spaced at about 28 characters per line and very tall. Scope it: `.hero-c .doc p{line-height:2.1}` and `.letter p{line-height:1.7}`.

11. **Curriculum phase labels** ("Bazele", "AI în aplicațiile tale", …) use `--accent-2` in Fraunces. In P3 that is muddy ochre `#8A5E00`. In P6 it is the red `#C8322A`, the same red the site uses for "AI was wrong". Use `--text-2`, Onest 600 14px, and keep red exclusively for errors.

12. **Demo headings.** The demos are now Onest 600 at 24px. Consistent, but they still read as sub-cards next to the 44px Fraunces section headings, even though they are the proof that "these guys know". Promote the three demo titles to `h-section`.

13. **Footer (legal).** ANPC SAL/SOL appear as text chips. ANPC rules (Order 449/2022, check with your lawyer) ask for the official pictograms (min. 250×50px) linking to the ANPC SAL page.
    - Also verify that the "SOL" link is still meaningful: the EU ODR platform it pointed to was discontinued in July 2025.
    - Add a contact block (email, phone, registered address). Romanian e-commerce law requires the seller's contact details, and this audience looks for them.

14. **Residual card kit.** Profession cards, pricing cards, lab panels, the FAQ "ask" card and the Founders B tracks all still use the same 20px radius, white surface and 1px ring. That is fine now that the rest of the page is flat. Don't add more.

---

## PALETTE VERDICTS

- **P3 Sage & mint (default):** still calm and distinct, and it suits "you can do this". Two of my round-1 notes were not applied. `--band-accent` is still `#5CC7B4`, which reads slightly pharmacy-mint on `#13221D`; try `#7FD3C2` with `--band-on:#0F1A17`. `--accent-2` `#8A5E00` is still muddy, but it only matters on the phase labels, so fix it through Should Fix 11. **Keep.**
- **P2 Voroneț blue:** the apricot `#F3B562` band button fixed it. Navy plus apricot now reads institutional and warm. It is the safest choice for lawyers and accountants. **Keep.**
- **P5 Petrol & brass:** the fix worked. Petrol `#134E5E` on `#F7F3EC` is serious without being corporate, and brass `#E3B566` on the `#0F1C24` band is the most premium moment on the board. I would now **propose P5 as the default** to the client, with P3 as the "friendlier" alternative.
- **P6 Notebook & marker:** clean now that the rules sit only on paper. But it is now P2 with a cream background (`#FFF9EC`) plus a serif, which is the template tell, and it adds no new idea. Its red `--accent-2` leaks into the phase labels, and the `#FFE066` band button is loud on navy. **Cut it and show 3 palettes**, or fold its one good idea (the blue ruled paper on `.doc`) into P2.

---

## FONTS

- **Fraunces** is now limited to large headings, price and quotes. At 72px with `-0.025em` and weight 560 it is confident and warm. The fix worked.
- **Onest 650 card titles** make the second heading level consistent across sections. Keep it.
- **Caveat** gives the pen notes and signature caption a believable hand. Keep the third face limited to "teacher" moments: pen notes, the signature, nothing else.

---

## What's genuinely good

- **Hero C:** the anchored red-pen corrections over a slightly rotated serif document, with "Verificat de tine, nu de AI", is ownable, honest, and exactly right for non-technical professionals. Lead with it.
- **"Unde a greșit AI-ul?"** now has a persistent explanation panel (tap-friendly, with no hover dependency). **Agent at work** ends on a clean, quantified table with a "Stare" column. Both demos teach something real.
- **Pricing honesty:** the same price for both payment routes, VAT shown explicitly, Claude Pro disclosed, and an "unaffiliated with Adobe" line. That builds trust with exactly this audience.
- **"Who it's for / isn't"** and the **Curriculum B** "La final ai:" outcomes per lesson are the most persuasive copy on the page.
- **P5** (petrol on light sections, brass on the band) shows the board can look like an expert studio made it.
