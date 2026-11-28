# Round 1: mobile UX review (phone only)

Reviewer: mobile UX specialist, independent pass. Pages: index, plan, inscriere, confirmare, firma.
Method: the review1 screenshots, a read of the HTML/CSS/JS, and my own headless Edge runs with real mobile emulation (touch, `pointer: coarse`, DPR 2). I ran them at 390×844, 375×667, 360×780 and 390×664 and measured every `[data-screen]` section, every demo state per profession, the dialog, the FAQ and tap-target sizes.

Note: `index.html` changed while I was reviewing (mtime 04:01; the nav CTA now says "Vezi prețul"). Line references may drift. The measurements are from 03:55 to 04:05.

---

## 1. Overall score: 6.5 / 10

The foundations are better than most course landings: a real 8pt token scale, 17px body text, 48px buttons, inputs that don't trigger iOS zoom, the right `type`/`inputmode`/`autocomplete` on most fields, a bottom-sheet dialog and an order summary that collapses. It does not yet feel native. Content jumps under your thumb (the carousel height, the FAQ), the main CTA lives top-right for most of the page, the lead sheet does not handle the keyboard, the demo breaks on 360px Androids, and "fits one screen" holds only at exactly 390×844 in a full browser. That is not where Meta-ad traffic lands.

## 2. Scores

| Criterion | Score | One line |
|---|---|---|
| Tap targets and reach | 7 | Nearly everything is ≥44px. But the primary CTA sits top-right for ~80% of the scroll, because the bottom bar shows on only 2 sections. |
| One-screen fit | 6 | Passes at 390×844 in the default state. Fails in 3 of 5 demo professions once chips are on, with a FAQ answer open, and at 360/375 widths. In a real in-app browser, 5 sections fail. |
| Readability | 7 | 16–17px body and good line length. Too many 12–14px labels for a 35–55 professional audience. Hyphen breaks on firma.html. |
| Forms | 6.5 | Good basics. CUI keyboard bug, no `enterkeyhint`/`autocapitalize`, WhatsApp opt-in without a phone number, no express pay, keyboard covers the sheet. |
| Navigation and orientation | 7 | Section colour bands orient well. No in-page menu on phone, the curriculum tabs give no topic hints, and the funnel pages work. |
| Interaction quality | 6.5 | Lovely details (ink tabs, the week view defaults to today). Undermined by layout jumps, no sheet affordances/scroll lock, and broken demo tabs at 360px. |

### Measured section heights (px)
Budget at 390×844: 780 under the nav, or 700 on `data-bar` sections.

| Section | 390×844 | 375×667 | 360×780 | Verdict |
|---|---|---|---|---|
| hero (incl. nav pad) | 673 | 673 | 717 | ok |
| pentru-cine (bar) | 676 / 700 | 676 | 699 | ok, 24px spare |
| demo, picker | 473 | 513 | 543 | ok |
| demo, slide 0 with all chips on | **790 / 790 / 745 / 806 / 784** (avocat/contabil/mkt/antr/altceva) | – | **793 with chips off** (antreprenor) | **fails** |
| demo, slide 1 vs 2 | 753 / 754 (avocat) … 631 / 718 (altceva) | | | ok, but jumps |
| cum | 717 | 717 | 725 | ok (fails at 360) |
| program, week 1 → 5 | 731 / 659 / 659 / 684 / 659 | 731 | 754 | ok (fails at 360) |
| echipa (bar) | 632 | 656 | 656 | ok |
| pret | **776 / 780** | 776 | 776 | 4px spare; fails at 360 |
| intrebari, 1 answer open | **852** (closed: 588) | | | **fails** |
| final | 357 | 383 | 383 | ok |

---

## 3. Ranked issues

### Blockers for a 9

**B1. Demo tabs overflow on 360px Android. Page: index. Element: `#carouselStep .tabs` / `.tab`.**
At 360×780 the three tabs need 354px but only 320px is available. The layout viewport widens to 374px (I measured `innerWidth` = 374) and "3. Agentul" is cut at the right edge. 360-wide Samsung A-series phones are a large share of Romanian Android traffic.
Fix: at `max-width: 899px` set `.tab { flex: 1 1 0; min-width: 0; padding-inline: var(--sp-2); font-size: 15px; }`. Alternatively, drop the "1. / 2. / 3." prefixes on phone, because the `.how` row already numbers the steps. Then add a CI check at 360 width that `document.documentElement.scrollWidth === innerWidth`.

**B2. The carousel changes height on every swipe, so the CTA and the next section jump. Page: index. Element: `fitTrack()` / `.track { transition: height }`.**
`setActive` fires at 60% intersection, in the middle of the gesture, and resizes the track. Measured deltas: altceva 564 → 411 → 498 (a **153px** jump), antreprenor 586 → 544 → 531. "Primește planul gratuit" moves under the user's thumb, and the next section slides up and down.
Fix: per profession, set the track to the **tallest** slide once, after `renderProf` and after the agent run (`track.style.height = Math.max(...slides.map(s => s.scrollHeight)) + 'px'`). Then never change it while swiping. Remove the height transition.

**B3. The demo slide overflows one screen once the user plays with it. Page: index. Element: slide 0 (`.how`, `.ask`, `.ctx-cards`, `.letter`).**
With all three context chips on, the section measures 790 / 790 / 806 / 784px against a 780 budget, so the lead CTA drops below the fold at exactly the moment of peak interest. At 360px it is 793px even with chips **off**.
Fix (any two of these):
- (a) Hide `.how` on phone. It repeats the tabs and costs about 70px.
- (b) Put the chips in a single horizontally scrollable row (`flex-wrap: nowrap; overflow-x: auto`), or in a 3-column grid with 2-line labels.
- (c) Cap `.letter` at about 220px with an inner fade, and auto-scroll it to the freshly highlighted slot.
- (d) Make the lab CTA `position: sticky; bottom: var(--sp-2)` inside `#demo`, so it can never leave the screen.

**B4. The lead bottom sheet ignores the on-screen keyboard. Page: index. Element: `#planDialog` on phone.**
The sheet is 492px tall and anchored to the layout-viewport bottom (it runs from 352 to 844). On iOS, and on Android Chrome since v108 ("resizes-visual"), the keyboard (about 300–380px) covers the email field and "Trimite-mi planul". Fixed elements are not reliably scrolled into view.
Fix:
- Add `interactive-widget=resizes-content` to the viewport meta (Android).
- On iOS, listen to `visualViewport` `resize`/`scroll` while the dialog is open and set `dlg.style.marginBottom = (innerHeight - visualViewport.height - visualViewport.offsetTop) + 'px'` (or `translateY`).
- Shrink the sheet when an input is focused: hide `.muted.small` and `.dlg-fine`.
- Add `enterkeyhint="next"` on the name field and `enterkeyhint="send"` on the email field, with Enter on name moving focus to email.

**B5. The bottom sheet lacks native behaviours. Page: index. Element: `.plan-dlg`.**
- No scroll lock: `body` stays scrollable, so dragging on the sheet scrolls the page behind it on iOS. Fix: `html:has(.plan-dlg[open]) { overflow: hidden; }` and `.plan-dlg { overscroll-behavior: contain; }`.
- No grabber or swipe-down to dismiss. Fix: add a 36×4px handle (`::before`, centred, 8px from the top). Add a pointer-drag on the top 40px that closes past 30% of the height or at high velocity, and translate the sheet with the finger.
- No exit animation: it vanishes. Fix: animate `translateY(100%)` with `--ease-accelerate` 320ms before `close()`.

**B6. The primary CTA is out of thumb reach for most of the page. Page: index. Elements: `.sticky-bar` logic and the nav CTA.**
The bottom bar shows only while a `data-bar` section spans the 30%–(vh−100) band. In practice that is "E pentru tine?" and, briefly, "Cu cine înveți". On echipa it **never** shows once the section is aligned (bottom 696 < 744). The rest of the time the only conversion button is "Vezi prețul" in the top-right corner, the hardest one-handed zone.
Fix: show the bar from the moment the hero CTA scrolls out of view until `#pret` or `#final` enters. Hide it while those are on screen, while the dialog is open and while any input has focus. Reserve `padding-bottom: calc(var(--bar-h) + env(safe-area-inset-bottom))` on `main`, not per section. Then the 80px budget rule becomes "every section except pret/final".

**B7. "One screen" is measured against the wrong viewport. Scope: all landing sections.**
390×844 is the device, not the viewport. In Safari with the bottom toolbar, a 390×844 iPhone shows about 664px. In the Facebook/Instagram in-app browser, where Meta ads land, it is about 690–720px. At 390×700, pentru-cine (676 + bar), cum (717), program (731), pret (776) and the demo all overflow.
Fix: adopt **390×700** (636 under the nav, 556 with the bar) as the design viewport, and re-run `fit_phone` at 390×700 and 360×720. Biggest wins:
- pret: move "Separat: Claude Pro…" and the dates into one line or into the FAQ (saves about 90px).
- program: shorten each lesson card to title + outcome (about 70px each).
- cum: keep the planner and fold the 3 steps into one sentence above it.
- pentru-cine: drop the "Nu, dacă" box to 2 items.

**B8. The FAQ accordion yanks the content away from the finger and overflows. Page: index. Element: `#faq` click handler.**
Opening Q4 while Q1 is open moves Q4 **264px up** (measured), because Q1 collapses above it. With an answer open, the section is 852px (more than 780).
Fix: after toggling, keep the tapped trigger under the finger: measure `btn.getBoundingClientRect().top` before, then `scrollBy(0, after - before)` once the collapse finishes. Alternatively, stop auto-closing the other items. Cap answers on phone at about 4 lines (the first answer is 7 lines; move the detail to "lecția 4").

### Important

**I1. CUI fields open a numeric keypad but ask for "RO". Pages: inscriere `#cui`, firma `#pCui`.**
`inputmode="numeric"` with the placeholder "De exemplu: RO12345678": a user cannot type "RO" on that keypad.
Fix: either keep numeric and change the placeholder to "12345678" with a hint "fără RO", stripping "RO" server-side, or use `inputmode="text" autocapitalize="characters" autocomplete="off" spellcheck="false"`.

**I2. The WhatsApp opt-in can be ticked with no phone number. Page: inscriere. Elements: `#whatsapp`, `#phone`.**
The `validate()` function ignores it.
Fix: when `#whatsapp` is checked, make `#phone` required with the message "Scrie numărul pe care vrei mementourile.". Better still, reveal the phone field only when the box is ticked, which also shortens the form by one field.

**I3. The checkout keyboard flow. Page: inscriere.**
- Add `enterkeyhint="next"` to email, name, phone, addr, city and county, and `enterkeyhint="go"` to the last field.
- Add `autocapitalize="words"` to `#name`, `#city`, `#county`, `#firm`, `#leadName`.
- Add `spellcheck="false"` to the email fields.
- `#county`: free text for 42 fixed values. Use `<input list>` with a `<datalist>` of the județe, or a `<select>`.
- `#faddr` has no autocomplete. Use `autocomplete="off"` until the ANAF fill exists.

**I4. No express pay on a phone-first checkout. Page: inscriere.**
The pay button sits about 2.5 screens down, after 6–9 fields.
Fix: put an "Apple Pay / Google Pay" express button directly under the order toggle (Stripe Payment Request / Netopia equivalents). Wallets return name, email and billing address, so for "Pe mine" the whole form collapses to one tap. Keep the long form as "sau plătește cu cardul".

**I5. Calendar download fails in in-app browsers. Page: confirmare. Element: `#ics` (blob + `a.download`).**
The Facebook and Instagram in-app browsers silently drop blob downloads, and many buyers will complete checkout there.
Fix:
- Serve a static `https://…/sesiuni.ics` with `Content-Type: text/calendar`, and/or a `webcal://` link.
- Add an "Adaugă în Google Calendar" link.
- Attach the `.ics` to the confirmation e-mail.
- Detect FBAN/FBAV/Instagram UAs and show "Deschide în Safari/Chrome" help.

**I6. Duplicate wrapper in the checkout markup. Page: inscriere, lines 78–79.**
`<div class="co-head">` is opened twice and closed once. The summary toggle and the whole form end up inside the first `.co-head` (flex column with gap 8px and margin-bottom 20px).
Fix: delete one opening tag.

**I7. Hyphenated words break across lines. Pages: firma (and plan/confirmare/inscriere).**
"e-↵mail" and "trimite-↵l" appear in the firma hero and the e-mail intro. `glue()` exists only in index.html.
Fix: move `glue()` into `funnel.js` and run it on load. Alternatively, write `e&#8209;mail` / `trimite&#8209;l` (non-breaking hyphen) in the source.

**I8. Plan page task cards waste width. Page: plan. Element: `.task-top`, `.io div`.**
The title wraps to three lines ("Răspunsuri / la întrebările / clienților") because the lesson tag takes the right column. The 96px label column leaves about 190px for the content.
Fix:
- On phone, put the "La curs: lecția N" tag on its own line under the title (or beside the number circle).
- Change `.io div` to `grid-template-columns: 72px 1fr`, or stack label over value under 400px.

**I9. Small text for this audience. Mostly index.**
`.wday .d` and `.lane` are 12px, `.dayinfo .who` 12px, `.lesson .no`/`.when` 13px, `.how li` and `.stepper li` 14px, `.dlg-fine`/`.err` 14px.
Fix: 14px is the floor for labels and 15px for anything people must read: the error messages, the sheet disclaimer and the stepper captions. Error text at 14px red on cream is the one that matters most. Make it 15px.

**I10. The week view cells are 39px wide and unlabeled on phone. Page: index. Element: `.wday`, `.cell span { display: none }`.**
The width is below 44, though the 96px height helps. The colour coding (dark / grey / dashed / brass) has no legend until you tap.
Fix: reduce the lane column to 24px and the gap to 2px to reach about 41px. More useful: add a one-line legend under the grid ("■ live  ■ grup  ■ temă"), so the grid reads without tapping.

**I11. The curriculum tabs on phone say only "Săpt. 1…5". Page: index. Element: `#phaseTabs`.**
Users can't scan the arc of the course without tapping five times.
Fix: under the tab bar, show the selected week's theme as a one-line caption ("Săptămâna 3: Sigur și automat"). Alternatively, use 2-line tabs with a 13px theme word. Also lock `#lessons` to the tallest week's height (731 vs 659), so the section below doesn't jump.

**I12. The nav pill blur costs performance and adds nothing. Page: index and funnel topbars. Element: `.nav.floating .nav-inner`, `.topbar`.**
`backdrop-filter: blur(12px)` sits on a 96%-opaque white background, so the blur is invisible. On low-end Android it repaints on every scroll frame.
Fix: remove `backdrop-filter` and use 98% opacity.

**I13. Webfonts are render-blocking and cross-origin. All pages.**
Two variable families come from fonts.googleapis.com via a render-blocking stylesheet. Newsreader carries the opsz axis, and the latin-ext subset is needed for ă/ș/ț. On 4G inside an in-app browser that costs about 300–600ms before first paint, plus a swap reflow.
Fix:
- Self-host woff2 files, subset to latin + latin-ext.
- `<link rel="preload" as="font" crossorigin>` the two files.
- Drop the Newsreader weights you don't use (it is only ever 500/600).
- Add a metric-matched fallback (`size-adjust`, `ascent-override`) for Georgia and system-ui so the swap doesn't shift the hero.

### Nits

- **N1. index, "pe firmă" inline link in the price card:** 59×25px. Add `padding-block: var(--sp-2)` with negative margin, or turn it into a full-width row link.
- **N2. Funnel footers (plan/inscriere/confirmare/firma):** the logo mark is invisible: a `--main` square on `#1B1D1C`, with the inner bar the same colour as the background. Use `[data-theme="ink"] .logo-mark { background: var(--fill); }` as on the landing.
- **N3. index, `.demo-head .change`:** "Schimbă" has `margin-top: -12px`, so its 44px hit box overlaps the title line. Drop the negative margin and align with `align-self: center`.
- **N4. index, FAQ "Scrie-ne":** `mailto:` from a phone opens a mail app that many users never set up. Use WhatsApp (`https://wa.me/40…`) as the primary link and keep e-mail as secondary.
- **N5. plan, "Copiază textul":** after copying, show two buttons, "Deschide ChatGPT" and "Deschide Claude" (universal links), so the user doesn't have to switch apps by hand.
- **N6. Photo placeholders:** when the real portraits arrive, use `srcset` with AVIF/WebP, explicit `width`/`height` and `loading="lazy"` below the fold. The founders block must not become the LCP regression.
- **N7. index, carousel `scrollend`:** Safari before 18.x does not fire it, so `programmatic` resets only after the 700ms guard. That is harmless today, but would matter if B2 is fixed by keeping `setActive` during a swipe.
- **N8. index, "Altceva" input:** add `enterkeyhint="go"`, `autocapitalize="none"`, and scroll the input into view above the keyboard on focus. It sits at the very bottom of the picker.

---

## 4. What would make this a 9

1. **Nothing moves under the thumb.** Give the carousel a fixed height per profession and the curriculum panel a fixed height. Keep the FAQ trigger anchored on toggle (B2, B8, I11).
2. **A real thumb-zone CTA.** One bottom bar, visible from after the hero to the price section and hidden on pret/final, during input and in the dialog (B6). The nav pill becomes secondary.
3. **Fit for the real viewport.** Design to 390×700 and 360×720, not 390×844. Cut about 15% from pret, program, cum and demo slide 0, and make the lab CTA sticky inside the demo (B3, B7).
4. **A bottom sheet that behaves like iOS/Android sheets.** Grabber, swipe to dismiss, scroll lock, an exit animation, and keyboard-aware positioning via `visualViewport` and `interactive-widget` (B4, B5).
5. **360px clean.** No horizontal overflow anywhere, with an automated `scrollWidth` check at 360 (B1).
6. **Checkout in one thumb.** Express wallet pay first; correct keyboards (`enterkeyhint`, `autocapitalize`, CUI); county datalist; WhatsApp ↔ phone logic (I1–I4).
7. **In-app-browser proof.** `.ics` and copy flows that work inside the Facebook/Instagram webviews, and fonts self-hosted and preloaded (I5, I13).

Do items 1–5 and the landing reaches about 8.5. Add 6–7 and the funnel reaches 9.
