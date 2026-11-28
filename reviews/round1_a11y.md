# Round 1: accessibility audit (WCAG 2.2 AA)

Scope: index.html, plan.html, inscriere.html, confirmare.html, firma.html, funnel.css, funnel.js, demos.js.
Method: source read of every page; live checks on http://127.0.0.1:5180 at 390 px and 1440 px (real Tab, Enter and Escape key presses); a computed-style contrast scan of every visible text node on all five pages with reveal states forced on, the carousel and agent demo run, and the sticky bar shown; manual contrast maths for UI components using the resolved `color-mix()` values of the `petrol-deep` palette.

## 1. Overall score: **7 / 10**

The base is strong. Text contrast passes everywhere, the tab patterns are correct, the modal uses native `<dialog>` and gives focus back on close, the sticky bar is inert while hidden, the headline split keeps an sr-only copy, every error is in Romanian, autocomplete is mostly right, every target is 24 px or larger, and reduced motion is handled with care. It is held below 9 by a short list of real AA failures. The worst are missing or invisible focus indicators, invisible input boundaries and focus that drops to `<body>` after three forms submit.

## 2. Scores by principle

| Principle | Score | Why |
|---|---|---|
| Perceivable | **7** | All body text passes 1.4.3. Fails: input boundaries at 1.27:1 (1.4.11), placeholders in Safari and Firefox, the week view's "Grup" cells at 2.66:1, and the week view's brass blocks as graphics. |
| Operable | **6.5** | Tabs, dialog, roving tabindex and reduced motion are good. Fails: no focus indicator in the funnel top bar and on the skip link, no focus change on invalid inputs, focus lost after 3 forms submit, and label-in-name on the curriculum tabs on phones. |
| Understandable | **8** | `lang="ro"`, Romanian errors, `novalidate` everywhere it matters, and good labels. Fails: an empty submit on confirmare shows no message, and the CUI lookup error is silent. |
| Robust | **7** | Mostly correct ARIA. Status messages are unreliable: the toast's live region is created at the same moment as its first message, and three `role=status` boxes go from hidden to shown with static text. Some state ARIA is misused (`aria-expanded` on `.bad`, `aria-pressed` on navigation-like buttons). |

Measured reference values (petrol-deep):

- Text: `--text-2 #4F595B` is 6.5:1 on cream and white. Petrol `--text-2` is 7.4:1 on petrol and 5.3:1 on the petrol card. `--error #B3261E` is 6.5:1 on white. Ink `--text-2` is 8.8:1.
- Focus rings: main on cream 9.3:1, brass on petrol 5.4:1, brass on ink 8.9:1.
- Disabled and busy buttons (opacity 0.7 / 0.75): 4.6 to 5.1:1, so they pass.
- Brass is never used as text on light backgrounds. The scan found no brass text failures. Brass on cream is only 1.7:1, though, so it must never become text or a lone indicator (see issue 9).

---

## 3. Ranked issues

### Blockers for 9

**1. No focus indicator in the top bar of all 4 funnel pages, and none on the skip link** (2.4.7 Focus Visible)
- File: `funnel.css:39` `:focus-visible { outline: 3px solid var(--accent) … }`. `--accent` is only defined inside `[data-theme]`, and `header.topbar` is not themed. The `outline` shorthand is therefore invalid at computed-value time and resolves to `outline-style: none`. Verified live: the logo link and the "Înapoi" / "Despre curs" link both report `outline-style: none` when focused with Tab.
- Fix: add the token to `:root` in funnel.css:
  ```css
  :root { --accent: var(--main); --on-accent: #FFFFFF; }
  ```
  Alternatively, put `data-theme="cream"` on `<header class="topbar">` on all four pages.

**2. The skip link is never visible on plan and inscriere, and is missing on firma and confirmare** (2.4.7, 2.4.1 best practice)
- Files: `plan.html:60` and `inscriere.html:59` use `class="sr-only"`, which is still `clip: rect(0 0 0 0)` and 1×1 px when focused. Keyboard focus lands on an invisible element. `firma.html` and `confirmare.html` have no skip link at all.
- Fix: copy `.skip` / `.skip:focus` from index.html (lines 65–66) into funnel.css. Use `<a class="skip" href="#main">Sari la conținut</a>` as the first child of `<body>` on all four pages.

**3. A focused invalid field looks exactly like an unfocused invalid field** (2.4.7)
- Files: `funnel.css:111–112` and `index.html:257–258`. `.input[aria-invalid="true"]` has the same specificity as `.input:focus` and comes later, so it wins. Verified live: after an empty submit, `#email` is focused and its box-shadow is identical to the unfocused `#name` (`2px #B3261E`). This happens exactly when keyboard users need focus most, while they Tab between errors.
- Fix (both files, put it after the invalid rule):
  ```css
  .input[aria-invalid="true"]:focus, .dlg-input[aria-invalid="true"]:focus {
    box-shadow: inset 0 0 0 2px var(--error), 0 0 0 3px var(--card), 0 0 0 5px var(--accent);
  }
  ```

**4. Text inputs have no perceivable boundary** (1.4.11 Non-text Contrast)
- Files: `funnel.css:109` `.input` and `index.html:256` `.dlg-input`. The resting ring is `--line` (12% text), which is **1.27:1**. The fill is `--card`, which is identical to the card behind it in inscriere, confirmare and firma, and 1.11:1 against cream in the dialog and in plan's `#wish`. An empty field cannot be identified except by its label. The `:hover` ring (3.78:1) shows the right strength.
- Fix: rest the ring on `--control-line` (55% text, 3.78:1 on white):
  ```css
  .input, .dlg-input { box-shadow: inset 0 0 0 1.5px var(--control-line); }
  .input:hover, .dlg-input:hover { box-shadow: inset 0 0 0 1.5px var(--text); }
  ```

**5. Focus drops to `<body>` after three successful submits** (2.4.3 Focus Order; status also unreliable, 4.1.3)
- `plan.html:266`: `.qs.sent .qs-actions { display:none }` hides the focused "Trimite" button. Verified live: `document.activeElement` is `BODY`.
- `firma.html:168`: the submit button gets `hidden = true`. Verified live: focus goes to `BODY`.
- `confirmare.html:112`: same pattern.
- The `role="status"` boxes (`.qs-done`, `#proDone`, `#wishDone`) go from hidden to shown with text that is already there. Most screen readers do not announce that.
- Fix (same pattern in all three places): give the done message `tabindex="-1"`, show it, then `doneEl.focus()`. Or keep the live region always rendered and empty, and set its `textContent` after showing it. Do not hide the focused button before focus has moved.

**6. Placeholder text fails contrast in Safari and Firefox** (1.4.3)
- funnel.css has no `::placeholder` rule, so the browser default applies. Chrome uses #757575 (4.6:1, passes). WebKit uses `darkGray` #A9A9A9 (**2.35:1**). Firefox uses 54% opacity (**3.67:1**). Affected fields: `#phone` "07xx xxx xxx", `#cui` "De exemplu: RO12345678", plan `#wish`, and confirmare `#wishText`. The CUI and wish placeholders carry real instructions.
- Fix in `funnel.css`:
  ```css
  .input::placeholder { color: var(--text-2); opacity: 1; }
  ```
  index.html already does this for `#otherInput`. Better still, move the CUI example into a `.hint` linked with `aria-describedby`.

**7. Week view: "Grup" cells are 2.66:1, and the blocks are a colour-only chart on phones** (1.4.3, 1.4.11, 1.4.1)
- `index.html:399` `.cell.us.soft`: white text on 50% petrol + white. At 1440 px the 12 px "Grup" label measures **2.66:1** on 4 days.
- `index.html:400–402`: on phones `.cell span { display:none }`, so the overview is only coloured blocks. Brass `.you` on the planner card is **1.72:1**, `.you.soft` is **1.16:1** and `.none` dashed is **1.27:1**. "Strong" and "soft" (live vs group) are told apart by colour only.
- Fix:
  - `.cell.us.soft { background: color-mix(in srgb, var(--accent) 14%, var(--sec-bg)); color: var(--accent); box-shadow: inset 0 0 0 1.5px var(--accent); }`. Dark-on-tint is about 8:1, and the ring is 9:1.
  - Give `.cell.you` an inset 1.5px ring of `color-mix(in srgb, #0F1C24 55%, var(--fill))`, and give `.cell.none` a dashed `--control-line` border.
  - On phones keep a 1-letter glyph or a pattern (solid vs outline) so that strong and soft differ by shape as well as colour.

**8. Curriculum tabs: the accessible name does not contain the visible label on phones** (2.5.3 Label in Name)
- `index.html:1158–1161`: the visible text at 390 px is "Săpt. 1", but `aria-label` is "Săptămâna 1: Bazele". A voice-control user who says "Săpt. 1" gets no match. Verified with the live DOM.
- Fix: drop the `aria-label`. Build the content so it computes the name itself:
  ```html
  <small><span class="wide-only">Săptămâna </span><span class="narrow-only">Săpt. </span>1</small>
  <span class="wide-only">Bazele</span><span class="narrow-only sr-only">: Bazele</span>
  ```
  The name becomes "Săpt. 1: Bazele" on phones and "Săptămâna 1 Bazele" on desktop.

### Important

**9. Radio chips in plan.html have no identifiable boundary** (1.4.11)
- `plan.html:40` `.chip`: unchecked fill `#F7F3EC` on a white section (1.1:1), with a `--line` ring (1.27:1). An unchecked chip reads as plain text. The checked state is fine.
- Fix: `.chip { box-shadow: inset 0 0 0 1.5px var(--control-line); }`, or add the `.dot` used by `.choice`.

**10. The toast's live region is created together with its first message** (4.1.3 Status Messages)
- `funnel.js:61–65`: the `div[role=status]` is created and filled in the same task. NVDA and JAWS with Chrome, and VoiceOver, usually miss the first message: "Textul e copiat", the CUI stub, "Calendarul s-a descărcat", "Nu am putut copia…". Verified that the toast only exists after the first call.
- Fix: create the empty `.toast[role=status][aria-live=polite]` at init, at the end of the IIFE. In `toast()`, clear `textContent`, then set it inside `requestAnimationFrame`. Also raise the timeout from 2600 ms to at least 5000 ms, keep the toast visible while hovered or focused, and give the copy-failure message `role="alert"`.

**11. Confirmare: an empty submit gives no error message** (3.3.1 Error Identification)
- `confirmare.html:112`: `if (!v) { $('#wishText').focus(); return; }`. Focus moves but nothing says why.
- Fix: add `<span class="err" id="wishText-err"></span>`, `aria-describedby="wishText-err"` and `aria-invalid="true"`, with the message "Scrie o sarcină, chiar și într-un rând."

**12. The CUI "Completează" error is silent to screen readers** (4.1.3 / 3.3.1)
- `inscriere.html:219–222`: focus stays on the button, and `#cui-err` is not live.
- Fix: on error, call `$('#cui').focus()` so it is announced through `aria-describedby`. Alternatively, give `#cui-err` `role="alert"`.

**13. The confirmare textarea's name does not match its visible label** (2.5.3 / 1.3.1)
- `confirmare.html:68–71`: the visible label is the `<h2>` "Ce ai vrea să-ți ia AI-ul de pe cap?", but the accessible name comes from the sr-only label "Sarcina ta".
- Fix: remove the sr-only label and add `aria-labelledby="wishTitle"` with `id="wishTitle"` on the h2, or make the h2's text the `<label for>`.

**14. Carousel prev/next arrows change slides silently** (4.1.3)
- `index.html:926–927`: focus stays on the arrow, and the `aria-selected` change happens on a tab that is not focused. A screen-reader user hears nothing.
- Fix: add `<p class="sr-only" aria-live="polite" id="slideStatus"></p>` and set it in `goTo()` to `Exemplul ${i+1} din 3: ${tabs[i].textContent}`, only when the change comes from the arrows.

**15. `aria-expanded` misused on the red mistake spans** (4.1.2)
- `index.html:1000, 1007`: `.bad[role=button][aria-expanded]` does not expand anything, because `#why` is always visible. Screen readers announce "collapsed" and then "expanded" on focus, on top of the live update. The state also flips on `focus` and `mouseenter`, which makes it noisy.
- Fix: use `aria-pressed` (true for the span being explained) or drop the state. Keep `#why` as `aria-live="polite"`. Remove the `focus` trigger and keep click, Enter/Space and hover.

**16. The phone order summary is exposed while collapsed, and leaves an empty landmark** (4.1.2, 1.3.1)
- `inscriere.html:42–45, 210`: the collapsed `.sum-wrap` is clipped only by `grid-template-rows: 0fr`. Its content stays in the accessibility tree while `aria-expanded="false"`. On phones the wrap is moved out of `<aside aria-label="Comanda ta">`, which leaves an empty complementary landmark.
- Fix: toggle `wrap.inert = !open` together with `visibility: hidden` on `.sum-wrap:not(.open) > div` (as `.acc-panel` already does). Add `hidden` to the empty `.co-side` while `!mq.matches`.

**17. Inline links in the price card are not visually distinct** (1.4.1)
- `index.html:483` `.inline-link` ("pe firmă") is `color: inherit`, with a 70% brass underline on petrol. The underline is there, so this passes. Listed only to keep it that way: do not remove the underline.

### Nits

18. **Announced twice: list numbers.** In `index.html:667, 684, 697` the `<ol class="how"><li><i>1</i>` and in `confirmare.html:60–63` the `<li><span class="n">1</span>` repeat the list's own numbering, so JAWS says "1, 1". Add `aria-hidden="true"` to the `<i>` and `.n` (plan.html already does this).
19. **Announced twice: section label.** In `inscriere.html:88, 121`, `role="radiogroup" aria-labelledby="h-plan"` repeats the heading that was just read. Use `<fieldset>` + `<legend class="sr-only">` instead of the div and role, or name the group differently ("Variante de plată").
20. **Run-together text.** In `index.html:1130` the day heading reads "Vineriazi". Insert a separator: `t.textContent = ' · azi'` or `', azi'`.
21. **Heading levels.** In `index.html:1183` the lesson cards are `<h4>` directly under an `<h2>`. Make them `<h3>`. In `index.html:827–829` the footer headings are `<h4>` after an `<h2>`; make them `<h2 class="footer-h">` or `<p>`. In `index.html:1129` the day heading `<h4>` under the planner's `<h3>` is fine.
22. **FAQ triggers.** In `index.html:1206` wrap each `.acc-trigger` in an `<h3>`, as the APG accordion pattern does.
23. **Week buttons.** In `index.html:1119` the `aria-label` "Luni" hides the visible "Feedback / Live" labels. Use `aria-label="Luni: noi, feedback; tu, liber"` or drop it and add sr-only text. Add `role="group" aria-label="Zilele săptămânii"` on `#week`. A radio or tab pattern fits single selection better than `aria-pressed`.
24. **Profession picker.** In `index.html:642–646`, `aria-pressed` on buttons that navigate to the next step misleads ("not pressed"). Use plain buttons and announce the change through the focus move that already happens.
25. **Ambiguous name on phones.** In `index.html:654`, "Schimbă" alone is the name because " meseria" is `display:none`. Add `aria-label="Schimbă meseria"`.
26. **Dialog.** In `index.html:719–728`, initial focus goes to the close button (verified). Put `autofocus` on `#leadName` and add `aria-describedby` pointing to the intro paragraph. Focus return on Escape is correct (verified: it goes back to `#planOpen`).
27. **Autocomplete.** The occupation field `#otherInput` (`index.html:648`) needs `autocomplete="organization-title"` (1.3.5). On inscriere, `#cui` has `inputmode="numeric"` while the example shows "RO…", and a phone keypad cannot type "RO". Use `inputmode="text"` and `autocapitalize="characters"`.
28. **Error suggestions** (3.3.3). On inscriere, the name rule `length > 2` rejects real 2-letter names and the message does not say why. Use `> 1`. The e-mail message could show the expected form: "…de forma nume@exemplu.ro".
29. **Terms checkbox.** In `inscriere.html:235`, set `aria-invalid` on `#terms` together with its error text.
30. **Busy states.** Button label changes such as "Se procesează…", "Se trimite…" and "Lucrează…" are not reliably announced. Mirror them into the status region from issue 10.
31. **Placeholder links.** Footer links "Termeni și condiții" and others point to `#top` (`index.html:829`), and the inscriere terms links point to `#`. Replace them before launch (2.4.4).
32. **Content outside landmarks.** The sticky bar (`index.html:835`) and the toast sit outside landmarks. Wrap the bar in `<aside aria-label="Înscriere rapidă">`.
33. **Text spacing.** `.cell` and `.files span` use fixed heights with `overflow:hidden`. Check them with the 1.4.12 bookmarklet; "Feedback" at 12 px is likely to clip.

### Verified as good (keep it)

- `lang="ro"` on all pages. Every error, label, `aria-label` and toast is in Romanian. `novalidate` stops English native bubbles on the forms that use `required`.
- The demo and curriculum tablists use roving tabindex, arrow keys, Home and End, `aria-controls`, and `inert` on non-current slides.
- The native modal `<dialog>` keeps focus inside, closes on Escape and returns focus (verified). It also closes on a backdrop click.
- The sticky bar is `inert` while hidden and moves focus to `#pret` if it hides while focused.
- `scroll-padding` covers the fixed nav and the sticky bar (2.4.11).
- The hero split headline uses an sr-only copy plus an `aria-hidden` visual copy.
- Agent demo: the table has a caption and `scope="col"` headers, skeleton rows are `aria-hidden`, step states have sr-only text, and the result uses `role=status`.
- Errors are linked with `aria-describedby` and `aria-invalid`, and focus moves to the first invalid field.
- Targets: nothing under 24×24 at 390 px or 1440 px. Most targets are 44 px or more.
- Reduced motion: the global reset, plus JS that checks it for view transitions, smooth scroll, WAAPI, reveals and the nudge animation.
- Autocomplete: `email`, `name`, `given-name`, `tel`, `street-address`, `address-level1` and `address-level2`, and `organization` are all correct.

---

## 4. What would make this a 9

1. **Fix focus visibility everywhere (issues 1, 2, 3).** Define `--accent` at `:root` in funnel.css, use a real `.skip` link on all four funnel pages, and add an `:focus` rule for invalid inputs. These are three small CSS changes that clear the 2.4.7 failures.
2. **Give inputs and chips a 3:1 boundary (issues 4, 9)** by switching the resting ring from `--line` to `--control-line`.
3. **Never drop focus, and make status messages reliable (issues 5, 10, 14).** Move focus to the done message instead of hiding the focused button, create the toast live region at load, and announce arrow-driven slide changes.
4. **Set the placeholder colour (issue 6)** to `var(--text-2)` with `opacity: 1`.
5. **Rework the week view's colours (issue 7)**: dark text on a tint for the soft cells, rings on the brass and empty cells, and a non-colour cue on phones.
6. **Fix label-in-name (issues 8, 13)** for the curriculum tabs on phones and the confirmare textarea.
7. **Show an error for the empty confirmare submit and announce the CUI error (issues 11, 12).**

With items 1 to 7 done, the site would have no AA failures I could find. The remaining nits (double announcements, heading levels, `aria-pressed` vs radio semantics, dialog initial focus) are what separates a 9 from a 10.
