# Round 3: accessibility re-audit (WCAG 2.2 AA)

Method: read `round2_changes.md` and the changed source. Ran live keyboard checks in the app's built-in browser pane on http://127.0.0.1:5180. No headless browser and no temp profiles were created.

## Scores

| | R1 | R2 | **R3** |
|---|---|---|---|
| **Overall** | 7 | 8 | **8.5** |
| Perceivable | 7 | 9 | **9** |
| Operable | 6.5 | 8.5 | **9** |
| Understandable | 8 | 7.5 | **8.5** |
| Robust | 7 | 8 | **8.5** |

### Verified fixed or passing

**Round-2 items**
- **Phone / WhatsApp error:** inline, through `aria-describedby`.
- **Confirmation empty submit:** inline error, `aria-invalid`, `aria-describedby` and focus.
- **Consent box:** now above the submit button.
- **Carousel arrows:** announced through `#carAnn` ("Exemplul 2 din 3: …").
- **Collapsed order summary:** inert while collapsed.

**New parts**
- **Dialog closing animation:** the close button, Escape and a double Escape all close the dialog, and focus returns to the opener "Nu știi încă? Ia gratuit planul…" (verified live). No `closing` class is left behind. Under reduced motion the dialog closes at once.
- **Grabber and swipe:** both are `aria-hidden` and pointer-only, and the 44 px close button is the equivalent control. That satisfies 2.5.7, and 2.5.8 through its equivalent exception.
- **Ghost rows:** the `tbody` is `aria-hidden` until the run and the real rows are exposed afterwards. The table keeps its caption and column headers.
- **Plan opt-in:** a native button. Focus moves to the "Gata…" message afterwards.
- **Cross-page View Transitions:** off under reduced motion.

---

## Remaining blockers for 9

**1. The red mistake spans still misuse `aria-expanded` and change state on focus** (4.1.2). Unchanged since round 1.
- Where: `index.html:1049` and `:1057`. Screen readers announce "collapsed" or "expanded" on an element that expands nothing (`#why` is always shown). Tabbing through the text fires `showWhy` and live announcements on every span.
- Exact fix:
  ```js
  // line 1049
  $$('.bad').forEach(x => x.setAttribute('aria-pressed', String(x === span)));
  // line 1057
  ['mouseenter', 'click'].forEach(ev => sp.addEventListener(ev, () => showWhy(sp)));
  ```
  In `renderLie()` (where the span is built), replace `sp.setAttribute('aria-expanded', 'false')` with `sp.setAttribute('aria-pressed', 'false')`. Keep `aria-controls="why"` and the Enter/Space handler. `#why` stays `aria-live="polite"`.

**2. Two error messages rely on a live region that is `display:none` until it is filled** (4.1.3, 1.3.1)
- **Dialog job group.** `#dlgProf-err` (`index.html:767`) is hidden by `.dlg-err:empty { display:none }`. It is not linked to the radios, and focus jumps to "Avocat, radio, 1 din 5" with no reason given. Verified live: the radio has no `aria-describedby`, and neither does the fieldset.
- **CUI "Completează".** `#cui-err` (`inscriere.html:112`) uses the same `:empty` pattern, and focus stays on the button.
- Why it blocks: screen readers do not reliably announce a live region that goes from not rendered to filled in one step. In these two places the live region is the only way the error reaches the user.
- Exact fix:
  ```html
  <!-- index.html:765 -->
  <fieldset class="dlg-prof" id="dlgProf" aria-describedby="dlgProf-err" hidden>
  ```
  ```css
  /* index.html and funnel.css: keep live error regions rendered */
  .dlg-err[aria-live]:empty, .err[aria-live]:empty { display: block; min-height: 0; }
  ```
  ```js
  // inscriere.html, CUI handler, after setErr('cui', …)
  $('#cui').focus();
  ```

With these two fixed I find no AA failures, and the keyboard and screen-reader experience is good. That would be a **9**.
