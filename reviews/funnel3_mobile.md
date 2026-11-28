# Funnel review, round 3: mobile UX (390 px)

**Score: 9.0 / 10.** No blockers for 9 remain.

## How I measured

I re-measured with my own headless Edge through CDP at 390×844, mobile, with touch. I ran it under three user agents: Android Chrome, iOS Safari, and Instagram on iOS. I deleted the temporary profiles after each run.

## Verified

**Checkout choice cards.**
- In all 4 cards and all 3 states (default, `?factura=firma`, `?plan=rate&azi=2027-01-25`), the radio sits on the title's row (2 px apart).
- Every title starts at x = 88, and the price lines up under the title.
- The heights shrank from 230/167/167 to 196/133/133 px.
- No horizontal overflow (scrollWidth is 390).

**`ai-la-lucru-sesiuni.ics`.**
- 136 CRLF line endings, with no CR CR LF, bare CR or bare LF left.
- 10 VEVENTs.
- The longest line is 73 octets, under the 75 limit.
- Served as `text/calendar`, and the link has no `download` attribute.

**confirmare.html calendar buttons.**
- Android: Google Calendar is the primary button.
- iOS Safari: the file is the primary button and the in-app hint is hidden.
- Instagram on iOS: the hint shows under the buttons (74 px) and the layout stays intact.

During my first run the page was being edited and briefly rendered steps 2–4 unstyled. A rerun on the final markup is clean: all 4 `li` are inside `ol.next`.

**plan.html.**
- No overflow for contabil, marketing or altceva (scrollWidth is 390, and nothing sticks past the right edge).
- The "today" copy button sits at y ≈ 865–890, above the prompt.

**firma.html.** A one-seat pro forma request now goes to confirmare.html with "Locul tău e rezervat." and the pro forma lede.

## Not blockers (polish, if there's time)

- **confirmare, file button label.** "Adaugă în calendar (iPhone, Outlook)" still wraps to 2 lines (54 px). Shorten it to "Calendar iPhone / Outlook".
- **firma, pro forma submit.** The button is 211 px wide. Make it `btn block` on phones to match the builder column.
- **index, lead sheet on iOS.** `lift()` still doesn't cap `max-height` to `visualViewport.height`. Check it on a real iPhone with the keyboard open; it can't be emulated headless.
- **plan, marketing "today" prompt.** It still has 4–5 `[…]` fill-ins in the middle of sentences, which are fiddly to edit in a phone chat composer.
