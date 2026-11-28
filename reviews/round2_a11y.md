# Round 2: accessibility re-audit (WCAG 2.2 AA)

Method: read `round1_changes.md` and the changed source, then checked live on http://127.0.0.1:5180 with real Tab, Enter, Escape and arrow-key presses, a computed-style contrast scan of every visible text node (index with the carousel open and every chip toggled), and manual maths for the new UI colours.

## Scores

| | Round 1 | Round 2 |
|---|---|---|
| **Overall** | 7 | **8** |
| Perceivable | 7 | **9** |
| Operable | 6.5 | **8.5** |
| Understandable | 8 | **7.5** |
| Robust | 7 | **8** |

Understandable went down because the new WhatsApp rule adds a fresh error-identification failure, and two old ones are still open.

### Round-1 blockers re-verified as fixed

- **Focus ring in the top bar:** solid petrol. **Skip link:** visible at the top left when focused. Both checked live on inscriere.
- **Focused invalid field:** now shows a red ring plus an outer petrol ring. Checked live on inscriere; the same rule is in index.html:265 for the dialog.
- **Input and chip boundaries:** 3.78:1.
- **Placeholders:** set to `--text-2`.
- **Week cells:** dark-on-tint text at 8.1:1. The brass cell ring is 4.55:1 and the dashed outline 3.67:1.
- **Label-in-name:** the curriculum tabs no longer carry an `aria-label`, and the confirmare textarea is now labelled by its heading.
- **Focus after the three forms:** moves to the done message.
- **Toast:** its live region now exists from page load.

### New parts checked

- **Lead dialog job chips:** a native radio group in `fieldset`/`legend`, 3.78:1 rings, a visible focus ring, and arrow keys move the selection.
- **Dialog behaviour:** Escape returns focus to `#planOpen2` (verified), and the background scroll lock is released on close.
- **"Nu ești gata?" button:** 8.98:1 on petrol, 44 px tall, brass focus ring at 5.4:1.
- **Sliding tab ink:** placed correctly in both tablists, and selected-text contrast holds.
- **Hero marker:** decorative only. The headline's sr-only copy is intact, and the text on the marker is 10.5:1.
- **Confirmation choreography:** under reduced motion the global reset forces a 0.01 ms duration and 0 s delay, so the seal, headline, lede and timeline line appear at once. Without reduced motion, the headline is hidden for about 1.2 s; that is acceptable.

One reduced-motion gap remains, but it is AAA (2.3.3), so it does not block a 9. Cross-page `@view-transition` (funnel.css:28, index.html:73) still runs under reduced motion, because `*` does not match `::view-transition-group()`. The one-line fix: wrap the rule in `@media (prefers-reduced-motion: no-preference) { … }`.

---

## Remaining issues that block a 9

**1. The WhatsApp → phone error exists only in a toast, and the field still says "(opțional)"** (3.3.1, 3.3.2). This is new.
- Where: `inscriere.html:239` and `:82`. Verified live: `#phone` gets `aria-invalid="true"` but has no `aria-describedby` and no error text. The only message is a toast that disappears after 2.6 s.
- Fix:
  - Markup: `<input … id="phone" aria-describedby="phone-err"><span class="err" id="phone-err"></span>`.
  - Validation: replace the toast with `setErr('phone', 'Scrie numărul de telefon, ca să-ți trimitem mementourile pe WhatsApp.')`.
  - Otherwise call `setErr('phone','')`.
  - In `sync()` / on change of `#whatsapp`, swap the label suffix: "(opțional)" becomes "(necesar pentru WhatsApp)" while the box is ticked.

**2. An empty submit on confirmare shows no message** (3.3.1). Still open from round 1.
- Where: `confirmare.html:116` only calls `.focus()`.
- Fix:
  - Add `<span class="err" id="wishText-err"></span>` after the textarea, and `aria-describedby="wishText-err"` on it.
  - On empty submit: set the text to "Scrie o sarcină, chiar și într-un rând.", set `aria-invalid="true"`, then focus.
  - Clear both on `input`.

**3. The CUI "Completează" error is not announced** (4.1.3). Still open from round 1.
- Where: `inscriere.html:225`. Focus stays on the button, and `#cui-err` is not live.
- Fix: after `setErr('cui', …)`, add `$('#cui').focus();`. The error is then read through `aria-describedby`.

**4. In the lead dialog, the consent checkbox comes after the submit button** (1.3.2, 2.4.3). This is new.
- Where: `index.html:753–754`. Verified tab order: … `leadEmail` → `planSubmit` → `leadConsent`. Keyboard and screen-reader users submit before they reach the opt-in, so the choice is effectively hidden from them.
- Fix: move `<label class="dlg-tick">…</label>` above `<button … id="planSubmit">`. Keep `.dlg-fine` after the button.

**5. The carousel's prev/next arrows change the slide silently** (4.1.3; screen-reader experience). Still open from round 1.
- Where: `index.html` `#prev` / `#next` handlers.
- Fix:
  - Add `<p class="sr-only" aria-live="polite" id="slideStatus"></p>` after `.carousel-top`.
  - In the two arrow handlers, after `goTo(...)`, set: `$('#slideStatus').textContent = \`Exemplul ${current + 1} din 3: ${tabs[current].textContent}\``.

**6. `aria-expanded` on the red mistake spans** (4.1.2). Still open from round 1.
- Where: `index.html:1027` and the `renderLie()` span setup. Screen readers announce "collapsed" and "expanded" on an element that expands nothing, and the state flips on focus.
- Fix:
  - Replace `aria-expanded` with `aria-pressed` in both places.
  - Drop `'focus'` from the event list `['mouseenter', 'focus', 'click']`.
  - `#why` stays `aria-live="polite"`.

**7. The collapsed order summary on phones is still read by screen readers** (4.1.2). Still open from round 1.
- Where: `inscriere.html:42–43, 216`. Verified: with `aria-expanded="false"`, `#sumWrap > div` is still `visibility: visible` and not inert.
- Fix:
  - CSS: `.sum-wrap:not(.open) > div { visibility: hidden; }` inside the phone rules, and `@media (min-width: 900px) { .sum-wrap > div { visibility: visible; } }`.
  - In the toggle handler, set `wrap.inert = !open`, and set `wrap.inert = false` when `mq.matches`.

With these seven fixed (all small, about 30 lines in total), I find no AA failures and the screen-reader and keyboard experience is good. That would be a **9**.
