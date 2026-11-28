# Design board review, round 1 (art director)

## SCORE: 5.5/10

The system underneath is disciplined: real spacing and motion tokens, tabular numbers, good Romanian copy. Three ideas are ownable: the red-pen document (Hero C), "Unde a greșit AI-ul?" and "Agent at work". Everything around those ideas is the standard SaaS kit: a white card with a 20px radius and a 1px ring on a tinted background, repeated in about 15 places. The client would see broken layouts in at least four variants (FAQ B, Curriculum B, Hero C annotations, Pricing B alignment). For a client whose brief is "these guys know what they're doing", showing those breaks is disqualifying. Fix the blockers and the score is around 7. Reaching 8 needs the identity work in Should Fix 1–3.

---

## BLOCKERS (fix before the client sees it)

1. **Hero C: the red-pen notes sit on the wrong corners of the document.** The "21%, din aug. 2025" note is top-right, but the struck "19%" is at the start of line 2, on the left. The "25 mai!" note is bottom-left, but the struck "15 martie" is at the end of line 2, on the right. Each correction sits diagonally opposite its error, so the metaphor ("a teacher fixes it") reads as noise. The notes are placed with hard-coded inline styles (`right:-8px; top:40px` / `left:40px; bottom:8px`), and the first one sticks out about 8px past the card edge.
   **Fix:** anchor each note to its error. Make `.doc .err` the positioning context (`position:relative`) and put the note inside it: `.err .note{position:absolute; left:0; bottom:calc(100% + 2px); white-space:nowrap}`. Raise `.doc p` line-height to 2.1 so the notes fit between lines. Delete the inline `right/left/top/bottom` styles.

2. **Hero C: the handwriting font is `"Segoe Print", "Bradley Hand", cursive`.** That renders as Segoe Print on Windows, Bradley Hand on Mac, and an unknown `cursive` on Android and Linux, which is often Comic-like. The variant's hero moment would look different on every device. **Fix:** load a real hand face from Google Fonts in the same request, e.g. `Caveat:wght@500..600` or `Kalam:wght@400`. Set `.note{font-family:"Caveat",cursive; font-size:22px}`, plus `.signature` text if you add any.

3. **Hero C: the headline breaks badly.** At 72px in a `1fr 1.1fr` column, "AI-ul scrie / repede. Și / greșește / sigur pe el." leaves "Și" stranded at the end of line 2. It is also four lines of 72px next to a small, short card, so the two halves don't balance. **Fix:** `Și&nbsp;greșește` in the markup, plus `.hero-c .h-hero{font-size:clamp(40px,4.4vw,60px)}` and `grid-template-columns:1.1fr 1fr`. Target three lines.

4. **FAQ B is broken on the board.** In a half-width cell, `grid-template-columns:300px 1fr` crushes the question column to about 170px. Each question wraps to 3–4 lines ("Ce se / întâmplă dacă / pierd o / sesiune?"). The client will reject this variant because of how the board renders it, not on its merits. **Fix:** give FAQ B the full row (`.variants` without `cols-2`, or `grid-column:1/-1`). Also convert `.faq-b` to a container query: `.faq-b{container-type:inline-size}` with `@container (max-width:720px){grid-template-columns:1fr}`.

5. **Curriculum B: a nested scroll box with dead space under it.** `.spine-scroll{max-height:560px}` sits in a card stretched to about 1200px by its neighbour (A). Lesson 3 is cut off mid-line and about 450px of empty card follows. Scrolling inside a box inside the page is also the "interferes with UX" pattern the brief forbids, and the 30–55 audience will miss it entirely. **Fix:** remove `max-height`/`overflow` and let the spine run in the page scroll. Drive `--prog` from the page scroll position. Give the variant the full row so lessons 0–10 are visible.

6. **Pricing B: the two cards' content doesn't line up.** The "Cel mai ales" badge exists only on the left card, so the left title, price and list all sit about 33px lower than the right card's. Two 52px prices side by side at different heights look like a mistake. **Fix:** take the badge out of the flow. Use `.pcard{position:relative}` and `.badge{position:absolute; top:calc(-1*var(--sp-3)); left:var(--sp-8)}` so it sits on the border. Alternatively, reserve the slot on both cards with `min-height:24px`.

7. **Agent demo: the content contradicts itself.** The headline says "opt facturi", eight file chips run, the counter says "8 din 8 facturi citite", but the result table has 6 rows. The row label also reads "Dedeman !", with French spacing before the "!". A demo built to make an accountant trust AI checking cannot itself get the count wrong. **Fix:** add two more rows to `ROWS`, or change the copy and chips to six. Render the flag as an icon or a `<span class="flag-tag">` with no leading space.

8. **Agent demo: the empty state is a large blank panel.** Before "Aprobă planul", the right panel is a header row over about 250px of white. **Fix:** show 8 ghost rows (`.sheet tbody tr{opacity:.25}` with grey bars) and a centred hint, "Rezultatul apare aici după ce aprobi planul". The rows then "fill in" instead of appearing from nothing.

9. **Notebook palette: the ruled lines cut through the type.** `.paper` draws a 32px rule, but nothing aligns to it. Lines run through the 72px Hero B headline, the lede, the nav pill and the closing. It looks like a rendering bug, not a notebook. **Fix:** either align the type (`line-height` set to a multiple of 32px and `padding-top` offset) or confine `.paper` to the document surfaces only (`.doc`, `.answer`, `.lie`). Never put it behind display type.

10. **The photo placeholders are not grey, though the board says they are.** The intro promises "Grey boxes with initials". In practice they are palette-tinted gradient tiles with a radial `--fill` glow at 30%/20%: a yellow sunrise blob in sage, peach in terracotta, pink in raspberry. That is the "generic gradient blob" tell, applied to the most trust-critical surface on the page. The client will also judge palettes partly by these blobs. **Fix:** `.portrait{background:color-mix(in srgb,var(--text) 8%,var(--surface))}` with no radial gradient, and initials in `--text-2`.

---

## SHOULD FIX

1. **The SaaS card kit is everywhere.** Profession cards, steps, quotes, pricing cards, lab panels, the FAQ "ask" card, the format calendar and the curriculum tags all use the same `--r-l` 20px radius, the same 1px `color-mix(text 8%)` ring and white on a tint. On top of that, every button, chip, tag and badge is a pill. Nothing reads as this course. **Fix:** pick one signature surface and drop the rest of the card kit. The strongest candidate is the **paper document**: the slightly rotated `.doc` with serif body, which is already the best thing on the board. Use it for testimonials (as handwritten feedback notes on homework), course format step 3 ("Feedback scris" shown as a real annotated page) and the founders' signed note. Make the other sections flat, separated by type and hairlines instead of boxes. Cut the radius to `--r-m` (12px) for cards and keep pills for buttons only.

2. **Course format A is the most templated element on the board.** Three equal cards with filled number circles 1/2/3 are the exact AI-landing-page cliché. **Fix:** cut it, or turn it into a horizontal timeline: Thursday live → weekend homework → Tuesday written feedback, with the feedback step showing a fragment of a red-pen-marked page. Format B (calendar) is the better concept, but: the colours are a rainbow (yellow `--fill` days, ochre `--accent-2` day, white days); "19:00–20:30" wraps mid-time; and the legend is separated from the cells. Use one tint for homework and one for feedback, set `white-space:nowrap` on times, and put the legend inline above the grid.

3. **Two heading systems compete.** Fraunces is used for card titles in some places ("Sesiunea live", "Pentru tine", "Cu ce te ocupi?", "În compania ta"). Onest 600 is used for the same level elsewhere ("Avocat", lesson titles, "Agenți care lucrează…", FAQ questions). Pick one: Fraunces for h1/h2 and pull quotes only, Onest 600 for everything at 24px and below.

4. **Lab demo headers.** The `h-card` titles ("Același AI. Alt context.") are 24px with the subline flush underneath, with no gap (`.lab-head > div` has no gap). Compared with the 44px section headings, the demos, which are the "these guys know" proof, look like sub-cards. **Fix:** promote them to `h-section` and give `.lab-head > div{display:flex; flex-direction:column; gap:var(--sp-2)}`.

5. **Context demo end state.** When all three chips are on, the whole answer is highlighted in `--hl` yellow, which shows nothing. **Fix:** highlight only the slot that just changed, then fade it after 1200ms (`.slot.fresh{animation:fade-hl 1.2s var(--ease-standard) 600ms forwards}`). Rename the meter "Cât de util e răspunsul" to something with an actual scale, such as "Generic → Gata de trimis".

6. **Testimonials B (marquee).** Moving text that people must read is the motion that does interfere with UX, especially for readers aged 45–55. It also runs on `linear` timing for 60s with the edge cards cut by the mask. **Fix:** cut it, or make it a click-stepped carousel (one quote at a time, `--d-panel` slide with `--ease-standard`). Testimonials A: the three identical yellow avatar dots and the "Exemplu de recenzie" bold name read as a template. Use profession initials ("A", "C", "M") in the dot, or drop avatars and lead with the profession.

7. **Pricing A has dead space on the left.** The dark band is about 800px tall, and the left column holds one heading and one sentence, vertically centred. That leaves about 300px of empty dark above and below. **Fix:** `align-items:start` with the headline aligned to the price. Put the guarantee in the left column as its own trust block ("Banii înapoi integral până la jumătatea cursului" in Fraunces at 24px), plus a seats line, "20 de locuri · mai sunt 14". The guarantee is a selling point, not 14px grey fine print under the button.

8. **Hero B is too tall.** A 72px two-line headline, a lede, buttons, then a 400px demo window mean the demo, which is the point of this variant, starts at about 620px and is below the fold on a 1366×768 laptop. The macOS traffic-light dots are also a tech cliché for a non-tech audience. **Fix:** a two-column layout (headline left, demo right) or a 56px headline. Replace the dots with the document name, e.g. "Birou de avocatură · contracte_inchiriere/".

9. **Hero A doesn't mention Adobe.** "de la inginerii care îl construiesc" is vague, and Adobe, your biggest credibility lever, appears only in B and C. **Fix:** lede: "…cu doi ingineri AI de la Adobe." Before launch, check the wording rules for the Adobe name with the founders. Also, the word-by-word reveal is the only motion in the hero. For a brief that asks for "alive", add one slow ambient element: the portraits' captions typing in, or the facts row counting "Locuri: 20 → 14".

10. **Profession picker.** In B, 5 cards in a 3-column grid leave an empty sixth slot. In A, "Altceva" wraps alone to a second row. **Fix:** in B use `grid-template-columns:repeat(5,1fr)` at ≥1100px, or make "Altceva" a text link under the grid. In A, shorten the padding (`--sp-4` horizontal) so all five fit on one line, or make "Altceva" a ghost link.

11. **Closing.** A: the signature is a generic scribble in `--pen` red. In Sage that red is the error colour used in the demos two sections earlier, so the founders' sign-off reads as a correction. Use `--text` ink-blue or `--accent` for the signature and keep red strictly for "AI was wrong". B: the sticky bar runs to within about 16px of the card edge, and "2.990 lei · grupa din februarie · 20 de locuri" is a middle-dot meta string. Split it into two weighted items ("**2.990 lei**" / "Grupa din februarie, 20 de locuri"), as already done well in Hero A's facts row.

12. **The logo mark is weak.** A rounded square with a pill inside reads as a battery or toggle icon. Even as a placeholder it pulls the whole nav toward generic app. Use a type-only wordmark in Fraunces until a real mark exists.

13. **Nav A and B are nearly identical.** B only drops "Despre noi" and floats. That isn't a real choice. Make B substantively different, e.g. a nav that collapses into a sticky "Februarie 2027 · 14 locuri · Rezervă" strip on scroll.

14. **Middle-dot meta strings.** Remaining instances: "Ștefan · fotografie reală", "[Numele colegului] · Inginer AI, Adobe", "Contabilă, Cluj · exemplu", and the sticky bar. Replace them with a line break or a weight change.

15. **What's missing that a premium course site needs:**
    - (a) A **footer variant**. In Romania it needs the company legal identifiers, terms/GDPR links and the ANPC SAL/SOL consumer-dispute links, which are expected on any site selling online to Romanian consumers.
    - (b) An **outcomes section**: what you can do in week 10, concretely, per profession.
    - (c) A **founders video or "why we teach this" note**. A face and voice is the biggest trust lever for 40+ buyers.
    - (d) **"Pentru cine nu e"** (who it's not for), which signals confidence.
    - (e) A **checkout or seat-reservation step** and what happens after paying.
    - (f) A **mobile sticky CTA** variant.

---

## PALETTE VERDICTS

- **P1 Ink & terracotta:** this is the textbook AI-template look: cream `#FAF6EF`, a serif, and terracotta `#A8481F`. The board's own note admits it. Also, `--pen` equals `--accent` (both `#A8481F`), so the red-pen corrections are the same colour as every button and the core metaphor disappears. The green success file chip (`--success #2F6B3F`) clashes. **Cut.**
- **P2 Voroneț blue:** the safest fit for lawyers and accountants, and `#1F4E99` has good weight. The weak spots are the apricot `--fill #F3B562` glow on blue, which looks like stock SaaS, and `--band-accent #7FA8E8`, a washed-out pastel CTA on navy. **Keep as the conservative option.** Change `--band-accent` to `#F3B562` (apricot) with `--band-on:#0E1A2B` so the dark-band CTA has warmth and energy.
- **P3 Sage & mint (default):** calm, distinct, fits "you can do this", and `#0B6E62` on `#F4F7F2` reads well. Fixes: `--accent-2 #9A6A00` (the "Bazele" label and feedback day) is muddy ochre, so try `#7A5C00` or drop it for `--text-2`. The yellow `--fill #E3B23C` sunrise blob on the portraits fights the green (see Blocker 10). `--band-accent #5CC7B4` is slightly pharmacy-mint; `#7FD3C2` with darker `--band-on` reads more premium. **Keep. Strongest overall.**
- **P4 Raspberry:** `--pen` equals `--accent` (`#C8195F`), so the red-pen corrections vanish, the same defect as P1. The `#FF6FA3` bubblegum CTA on `#141414` reads as a beauty or nightlife brand, wrong for 45-year-old lawyers. **Cut.**
- **P5 Petrol & brass:** the dark band (`#0F1C24` with brass `#E3B566` CTA) is the most premium moment on the whole board. On light sections, though, the accent `#8A5A12` makes every button coffee-brown on cream, so it reads muddy and dated, and the "petrol" only shows in the band. **Fix by swapping roles:** `--accent:#134E5E` (petrol) for light-section buttons and links, `--accent-2:#8A5A12`, keep `--band-accent:#E3B566`. With that swap it may be the best palette for this audience. **Keep and fix.**
- **P6 Notebook & marker:** the concept is charming, but it has the cream-plus-serif tell (`#FFF9EC`). `--fill` and `--hl` are both `#FFE066`, so highlighter and portrait glow are the same colour. The ruled lines break the type (Blocker 9), and the periwinkle `#8FA3FF` CTA on navy is weak. Its own note warns "must not get childish", and the ruled paper takes it there. **Cut as a palette.** Keep its best idea, ballpoint blue `#2340B8` text annotations on paper, as a detail inside P2 or P3's document surfaces.

**Recommendation:** show the client 3 palettes, not 6: P3, P5 (fixed) and P2. Six options, two of which share a disqualifying bug, makes the board look unedited.

---

## FONTS (Fraunces + Onest)

- **What works:** at hero size, Fraunces at weight 560 with SOFT 50, `-0.025em` and line-height 1.04 is good. It is warm, confident and not "tech", which is right for the brief. The price "2.990 lei" in Fraunces at `-0.03em` with tabular numbers is the best typographic moment on the board.
- **Display at 72px:** go to `letter-spacing:-0.03em` and `line-height:1.0`. Romanian diacritics (Î, ă, ț, ș) need about 4px more top room, so pad the hero with `padding-top:var(--sp-1)` rather than loosening line-height.
- **Small sizes are the problem.** `--display-wght:560` is applied at every size, so 20–24px card titles and 19px pull quotes look soft and blobby. **Fix:** at ≤24px use `font-variation-settings:"SOFT" 0, "opsz" 24; font-weight:500`, or switch those levels to Onest (see Should Fix 3).
- **Onest body at 17px/1.6** is clean and readable for the audience. Keep it.
- **Font count:** a Fraunces display face plus a third, handwriting face (Blocker 2) is acceptable only because the handwriting is a deliberate "teacher" voice. Don't add any more.

---

## What's genuinely good

- **Hero C, the "corrected document" concept,** is the most ownable idea on the board. It positions the course as "we teach judgment", not "AI magic", which is exactly right for non-technical professionals. Once the notes are anchored, build the site around it.
- **"Unde a greșit AI-ul?"** is a perfect fit for this audience: it is honest and educational, and its tooltip ("Modelul a învățat din texte mai vechi…") is real teaching. **"Agent at work"** ends on a quantified payoff ("40 de secunde. Manual: aproximativ o oră.").
- **The token discipline is real:** an 8pt spacing scale, a named duration/easing pair on every transition, global reduced-motion, a pausable hero demo, and View Transitions used for state swaps. The motion that exists is restrained and correct.
- **The copy is specific and human,** with no hype, real professions, real tasks and prices with VAT and instalments. The Hero A facts row ("Următoarea grupă / Locuri / Online") is the right pattern for meta information.
- **The Pricing A dark band,** especially in P5 brass, gives the page a strong closing rhythm and a premium register.
