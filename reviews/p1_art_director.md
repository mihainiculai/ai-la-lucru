# Landing page review, pass 1 (art director)

## SCORE: 7/10

It reads as one coherent, calm, premium site. Petrol & brass with Newsreader and Hanken Grotesk is the right register for 30–55 professionals. The pricing band, the closing with the signature, and the footer are all at studio level. The demo flow (pick a profession, then three demos for that profession) is a real idea, and the step strip inside each slide ("1 Ceri un răspuns, 2 Adaugi context, 3 Compari") explains the demos well.

The one-screen rule has cost two things: readable type on desktop, and real visibility of content behind the fixed chrome on phone. Fix the three blockers and this is an 8.

---

## BLOCKERS

1. **The sticky price bar (and the nav pill) hide the bottom of the sections they are supposed to fit around.**
   - **What goes missing on phone (390×844):**
     - Context demo: the end of the letter.
     - Mistake demo: the second half of the AI text, which contains the second error.
     - Agent demo: all rows after OMV.
     - "Cum arată o săptămână": steps 2–3 are partly covered.
     - Curriculum: lesson 2's "Rezultat" line.
   - **On desktop** the bar covers "Cum arată o săptămână" and step 3's text, and the first lesson cards of the curriculum.
   - **Cause:** the measured heights "all fit" 844/900, but the usable viewport is about 844 − 64 (nav) − 92 (bar) ≈ **690px** on phone, and about 900 − 64 − 80 ≈ **755px** on desktop.
   - **Fix, in two parts:**
     1. Re-measure every section against `100svh − var(--nav-h) − var(--bar-h)`.
     2. Hide the sticky bar while the demo section is in view. Use an IntersectionObserver on `#demos` that removes `.show`; the demos are their own engaged moment and the bar adds nothing there. Also add `html{scroll-padding-bottom:var(--bar-h)}`.

2. **Desktop type is too small for this audience, and the one-screen rule is what shrank it.** At 1440px, the body text of the demos, curriculum cards, founders bios, FAQ questions, legends and fine print is 13–15px (the CSS has 18× 15px, 13× 14px and 8× 13px declarations). FAQ questions are 14px bold. The curriculum card text is 14px. Next to 64px headlines in a 1200px-wide layout with generous side margins, it looks like a phone layout shrunk onto a monitor, and a 50-year-old will lean in.
   - **Fix:**
     - Set a floor of 16px for any body text and 17–18px for the main body on ≥900px. FAQ questions should be 17px/500. Curriculum card body should be 16px. The demo letter and AI text should be 17px.
     - Recover the height by tightening vertical padding (section `padding-block` 64 → 48), not by shrinking type.
     - On desktop, the demo can afford to put the explanation side by side with the text, as it already does.

3. **The carousel bleeds into its neighbour on desktop.** On the "2. Greșeala" slide, a strip of the previous (Context) slide is visible at the far left of the viewport ("…aviz de", plus a yellow highlight block), outside the content column.
   - **Cause:** the track scrolls horizontally, but neither the track nor its parent clips its visible edges, so the previous slide shows outside the content column. It may also be a leftover view-transition snapshot.
   - **Fix:** `.carousel{overflow:hidden; contain:paint}` on the wrapper. Make sure no `view-transition-name` sits on elements inside off-screen slides; only the active slide should carry names.

---

## SHOULD FIX (top items, in priority order)

1. **Agent demo: the 8 invoices are blank tiles.** Unlabelled grey squares read as a broken loading bar. Give them a tiny document icon and a number (`01`–`08`, 12px, `--text-2`), and fill each with a check as it is read.

2. **Curriculum has two navigation systems for one thing.** A 0–10 number strip and phase tabs ("Începutul / AI în munca ta / Construiești / Proiectul tău") sit above three cards. The client asked for one screen, not two controls.
   - **Fix:** keep only the phase tabs, labelled with their ranges ("Începutul · 0–2"). Turn the number strip into a slim progress rail, or drop it.
   - The lesson cards are the identical white rounded card again. Use hairline-separated rows (number in Newsreader, title, then "Rezultat:" line) to match the flat language of the rest of the page.

3. **The phone Mistake demo shows the answer before the question.** The "Informație depășită" explanation sits above the AI text it explains, so after a tap the user sees the explanation, then has to scroll down past it to the red text. On narrow screens put the text first and the explanation below it, or show the explanation in a bottom sheet anchored to the tapped phrase.

4. **Labels were shortened to fit, and it shows.**
   - The meter label "Cât de util e" reads unfinished; use "Utilitate" or bring back "Cât de util e răspunsul" on its own line.
   - The chips "Contractul / Cine sunt / Cum scriu" are fine on desktop. On phone they hit the edges at 3-across with about 4px side padding. Let them wrap to two rows (`flex-wrap:wrap`) rather than squeezing.

5. **Profession picker: the "less vibe-coded" goal is met.** Radio rows with a one-line hint read as a form, not a toy, which is good. Two remaining issues:
   - On phone, "Altceva" sits alone in the left column with an empty right cell. Make it full width (`grid-column:1/-1`) and reveal the text field inline in that row.
   - Make sure choosing "Altceva" and typing a job leads to a clear outcome. Change the headline to "Trei exemple generale (pentru {job})" so the visitor is not shown "pentru avocați".

6. **The desktop hero portraits are 2 large empty boxes** taking half the first screen. That's fine as a placeholder, but tell the client explicitly that this column only works with real, warm, well-lit photos. If photos won't be ready for launch, ship the phone version's small avatar row on desktop too.

7. **Testimonials B (marquee).** This is the client's choice, so keep it. But start it paused under `prefers-reduced-motion`, slow it to at least 80s per loop, and make sure the pause button is at least 44px and labelled "Oprește".

8. **The nav pill overlaps scrolled text** at the top of every screen (the previous section's last line shows above and behind the pill). Give the pill a solid background, or a 12px `--bg` fade band under it: `.nav.pill::before{inset:-8px -100vw auto; height:calc(100% + 16px); background:linear-gradient(var(--bg) 60%, transparent)}`.
