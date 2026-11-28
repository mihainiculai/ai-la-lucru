# Funnel review 1: accessibility (WCAG 2.2 AA)

**Score: 8 / 10**

The funnel has a solid base. Every text pair I measured passes AA, often by a wide margin. Focus is moved deliberately after errors and confirmations, the modal returns focus to the button that opened it, the hidden sticky bar is `inert`, and reduced motion is handled once, globally. It is not a 9 yet for three reasons. On firma.html, the live region re-reads the whole email on every keystroke. The white bottom bar clips its price line at 320 px. On plan.html, six buttons have the same name, and screen-reader users can't tell them apart.

## How I tested

- Read every page's markup, CSS and JS: `index.html` (dialog and bar), `plan.html`, `inscriere.html`, `confirmare.html`, `firma.html`, `funnel.css`, `funnel.js`.
- Live checks in Chromium 156 at http://127.0.0.1:5180:
  - computed contrast for every text style, composited over the real ancestor backgrounds;
  - real keyboard runs: Tab, Arrow keys and Escape through the dialog and the checkout radios;
  - focus position after each validation path;
  - a MutationObserver on the firma preview;
  - a sticky-bar occlusion test across all focusable elements in the `[data-bar]` sections;
  - reflow at 320 × 640.
- I could not emulate `prefers-reduced-motion` in the pane, so that verdict comes from reading the CSS and JS.

## Criteria scores

| Criterion | Score | Notes |
|---|---|---|
| Contrast, text and non-text (1.4.3, 1.4.11) | 9.5 | Lowest text: 5.91:1 (13 px error text on cream). Control borders: 3.0–4.05:1. Focus rings: 5.4–10.3:1. |
| Keyboard and focus management (2.1.1, 2.4.3, 2.4.7, 2.4.11) | 8.5 | Focus returns to the opener on close. Errors focus the first bad field. Confirmations focus the done message. The bar never covers a focused element. |
| Names, roles, states (1.3.1, 2.4.6, 4.1.2) | 7.5 | Six buttons named "Copiază textul" and five summaries named "Textul pentru AI". An empty `complementary` landmark on the phone checkout. Very long radio names. |
| Status messages and live regions (4.1.3) | 6.5 | The firma preview re-announces about 800 characters per keystroke. Checkout errors give no count. A repeated identical toast may stay silent. |
| Reflow, spacing, target size (1.4.10, 1.4.12, 2.5.8) | 8 | Bottom bar clips "sau 2 rate de 995 lei" at 320 px. Everything else reflows without horizontal scroll. Targets are at least 32 px, and inline links are exempt. |
| Motion (2.3.3, 2.2.2) | 9.5 | Global 0.01 ms reset. `@view-transition` is off for reduced motion. `reveal()` and `closePlan()` check `reduced()`. Animations that start hidden (`.rise`, `.seal`, `.hero h1`) land on their final frame. |

## Measured contrast (selection)

| Page | Element | Ratio |
|---|---|---|
| Dialog | title / labels / tick text | 15.08 |
| Dialog | `.muted`, `.dlg-opt`, `.dlg-fine` (13 px) | 6.52 |
| Dialog | `.dlg-err` 13 px / 600 | 5.91 |
| Dialog | submit (white on petrol) | 10.3–11.9 |
| Bottom bar | price / "sau 2 rate…" 13 px / button | 16.6 / 7.17 / 10.29 |
| plan | `.ptxt summary` / `.prompt mark` / `.verify` / `.lesson-tag` | 9.31 / 10.31 / 14.63 / 7.76 |
| plan | petrol lede / facts card / brass button | 7.38 / 6.47 / 9.13 |
| inscriere | `.err` 14 px / `.hint` / `.seg` unselected / `.choice small` | 6.54 / 7.21 / 7.21 / 6.65 |
| firma | `.fill` placeholder highlight / `.note` / `.facts dt` | 11.92 / 6.52 / 7.21 |
| confirmare | h1 on petrol / `.when` / `.next p` | 8.98 / 9.3 / 6.52 |
| Non-text | `--control-line` on white / cream / next to sand | 3.76 / 3.66 / 3.02 |
| Non-text | focus ring petrol on cream / brass on petrol | 9.3 / 5.42 |

The `--control-line` border on a white card set in a sand section is 3.02:1. That passes, but only just. Don't lighten `--control-line` any further.

---

## Ranked issues

### 1. BLOCKER: firma.html, `#mailBody`: the live region reads the whole email on every keystroke

`<p class="mail-body" id="mailBody" aria-live="polite">` is emptied and rebuilt in `render()` on every `input` event. I measured 7 DOM mutations and 794 characters per keystroke. NVDA and VoiceOver queue the full email after each pause in typing. This drowns out the typing echo of the three fields the user is filling in, so the page's main tool is close to unusable with a screen reader.

**Fix:**
1. Take the live region off the body and give it a label:
   ```html
   <p class="mail-body" id="mailBody" role="region" aria-label="Previzualizarea e-mailului" tabindex="0"></p>
   ```
   `tabindex="0"` lets keyboard users scroll the preview on phones.
2. Make the short counter the live region instead:
   ```html
   <span id="mailState" role="status">3 câmpuri de completat</span>
   ```
3. In `render()`, update `#mailState` only when `left` changes, so it doesn't re-announce on every key:
   ```js
   if (render.left !== left) { render.left = left; $('#mailState').textContent = …; }
   ```

### 2. IMPORTANT (1.4.10 Reflow fail): index.html, `.sticky-bar .info span`: price line clipped at 320 px

At 320 × 640 the span needs 118 px but gets 104 px (`white-space: nowrap`). "…995 lei" slides under the "Rezervă-ți locul" button and "lei" is cut off. I confirmed this with a screenshot. A 400 % zoom on a 1280 px desktop gives the same width, so this is an AA fail.

**Fix (index.html CSS):**
```css
@media (max-width: 359px) {
  .sticky-bar { padding-left: var(--sp-4); }
  .sticky-bar .info span { white-space: normal; }
}
```
Alternatively, use the shorter text `2 × 995 lei` in the bar.

Optional: on landscape phones, the top nav pill and the bottom bar together cover about 44 % of a 320 px-high viewport. Add `@media (max-height: 480px) { .sticky-bar { display: none; } }`, since the bar only repeats the CTA in `#pret`.

### 3. IMPORTANT (2.4.6 / 4.1.2): plan.html: six "Copiază textul" buttons and five "Textul pentru AI" summaries

A screen-reader user browsing by buttons or form controls hears the same name six times. It is also impossible to say "click Copiază textul" with Voice Control.

**Fix, in the `data.tasks.forEach` template:**
```html
<summary>Textul pentru AI<span class="sr-only">, sarcina ${i + 1}</span></summary>
…
<button class="btn sm ghost" type="button">Copiază textul<span class="sr-only"> pentru sarcina ${i + 1}</span></button>
```
For the "Încearcă azi" button `#copyPrompt`, add `aria-describedby="todayTitle"`.

The visible label stays first in the accessible name, so 2.5.3 (Label in Name) still passes.

### 4. IMPORTANT (4.1.3 good practice / 3.3.1): inscriere.html: errors give no count

`validate()` focuses only the first invalid field. With six errors, which I reproduced for the company path, a screen-reader user hears one error and discovers the others one Tab at a time. `#cui-err` also has `aria-live`, so it speaks at the same moment the email field takes focus, and the two announcements collide.

**Fix:**
1. Add one status region before the pay button:
   ```html
   <p class="sr-only" id="formStatus" role="status"></p>
   ```
2. In `validate()`, count the failed fields into `n`, then set:
   ```js
   $('#formStatus').textContent = n > 1 ? `${n} câmpuri trebuie completate. Primul e selectat.` : '';
   ```
3. Remove `aria-live` from `#cui-err`. Keep the live behaviour for the ANAF button by writing that message into `#formStatus` instead.
4. Also mark the terms checkbox invalid:
   ```js
   $('#terms').setAttribute('aria-invalid', String(!t));
   ```

### 5. IMPORTANT (1.3.1): inscriere.html, `<aside class="co-side" aria-label="Comanda ta">`: an empty landmark on phones

Below 900 px, `placeSummary()` moves `#sumWrap` into `.co-side-mobile`. The aside stays in the DOM with 0 children and is still exposed as the "Comanda ta" complementary landmark. Landmark navigation leads to an empty box.

**Fix:** in `placeSummary()` add:
```js
$('.co-side').hidden = !mq.matches;
```
Alternatively, give `.co-side-mobile` the `aria-label` and set `role="complementary"` only on whichever container currently holds the summary.

### 6. IMPORTANT (3.3.2): firma.html, `#proforma`: required and optional fields are not distinguished

CUI, firm name and email are `required`. "Numele participantului" is optional, but nothing tells the user. The dialog and the checkout already mark optional fields, so this form should match.

**Fix:**
```html
<label for="pName">Numele participantului <span class="muted" style="font-weight:500">(opțional)</span></label>
```

### 7. NIT: index.html, `#planDialog`: errors are not cleared as the user fixes them

`#dlgProf-err`, `#leadName-err` and `#leadEmail-err` stay on screen (and `aria-invalid` stays `true`) after the user corrects the field. They only clear on the next submit. inscriere.html already clears on `input`.

**Fix:**
```js
$('#planForm').addEventListener('input', e => {
  if (e.target.getAttribute('aria-invalid') === 'true') {
    e.target.setAttribute('aria-invalid', 'false');
    const m = $('#' + e.target.id + '-err');
    if (m) m.textContent = '';
  }
});
$('#dlgProf').addEventListener('change', () => { $('#dlgProf-err').textContent = ''; });
```

### 8. NIT: index.html dialog: `enterkeyhint` and submit state

- The order is now name → email → phone, but email says `send` and phone says `next`. Enter in the email field submits the form and skips the optional phone field. Swap them: `#leadEmail` gets `enterkeyhint="next"`, `#leadPhone` gets `enterkeyhint="send"`.
- `aria-disabled="true"` on `#planSubmit` does not block a second submit. Add `if (btn.getAttribute('aria-disabled') === 'true') return;` at the top of the handler.
- The same gap exists on inscriere's `aria-busy` pay button. Guard it the same way.

### 9. NIT: index.html dialog: `Confidențialitate` is `href="#"` inside the modal

Activating it scrolls the page behind the modal to the top. When the real page exists, open it in a new tab with a visible cue, so the half-filled form isn't lost. Until then, give it the `data-stub` + toast treatment the other pages use.

### 10. NIT: funnel.js, `toast()`: repeated identical messages may not be announced, and 2.6 s is short

When the same text is copied twice in a row, the live region's text does not change, so NVDA and JAWS often stay silent. The "Prototip: …" messages are about 60 characters and need more than 2.6 s to read.

**Fix:**
```js
function toast(msg) {
  mkToast();
  toastEl.textContent = '';
  requestAnimationFrame(() => { toastEl.textContent = msg; toastEl.classList.add('show'); });
  clearTimeout(toast.t);
  toast.t = setTimeout(() => toastEl.classList.remove('show'), Math.max(3500, msg.length * 60));
}
```

### 11. NIT: inscriere.html, `.choice` radios: very long accessible names

The "În 2 rate" radio's name is the whole label, about 140 characters including both prices.

**Fix:** keep the short part as the name and move the details into a description:
- give the `<b>` and `.side` elements ids, and set `aria-labelledby="planRateB planRateSide"` on the input;
- set `aria-describedby="planRateSmall"` on the input.

Do the same for "Transfer bancar".

### 12. NIT: confirmare.html, `.next .n`: numbers read twice

The `<ol>` already numbers its items, and each `<span class="n">1</span>` is read as well ("1, Acum, …"). plan.html already sets `aria-hidden="true"` on its task numbers. Do the same here: `<span class="n" aria-hidden="true">`.

### 13. NIT: confirmare.html, `#gcal` opens a new tab without warning

**Fix:**
```html
Adaugă în Google Calendar<span class="sr-only"> (se deschide într-o filă nouă)</span>
```

### 14. NIT: focus targets with no role (plan `.qs-done`)

The `<div class="qs-done" tabindex="-1">` takes focus after the questions are sent. Some screen-reader and browser pairs read a focused generic `div` poorly.

**Fix:** move `tabindex="-1"` onto the inner `<p>`, the way `#optinDone`, `#proDone` and `#wishDone` already work, and focus that `<p>`.

### 15. NIT: U+2011 non-breaking hyphens in "e‑mail" across all funnel pages

They are fine visually. However:
- Find-in-page and voice-control commands ("click e-mail") look for "e-mail" written with a normal hyphen and may not match;
- the text goes into the `mailto:` body and the clipboard.

**Fix:**
- Keep U+2011 only in display text that might wrap.
- In `<label>`s, button text, and the text `parts()` builds for copy and `mailto:`, use a plain `-`. A `.replace(/‑/g, '-')` before `encodeURIComponent` / `copy()` is enough.

## What already works (don't regress)

- **Dialog:** `showModal()` keeps focus inside the modal and makes the page behind it inert.
  - Initial focus goes to "Închide". Escape and backdrop clicks close it.
  - Focus returns to the opener, checked with real keys: it went back to `#planOpen2`.
  - Swipe-to-close has a button alternative (2.5.7).
  - The close animation is skipped for reduced motion.
- **Conditional phone consent:** appears right after the phone field in DOM order, so the next Tab reaches it. It uses a real `<label>` wrapping a native checkbox.
- **Bottom bar:** while hidden, it is `inert` and moved off-screen, and focus is rescued to `#pret`.
  - `scroll-padding-bottom` keeps focused elements clear of it: none of the 9 focusables in the `[data-bar]` sections ended up under it.
  - Its focus ring is petrol on white.
- **Checkout radios:**
  - native inputs, so arrow keys work;
  - the `:has(input:focus-visible)` ring shows on keyboard focus;
  - the checked state is shown by border, dot and fill, not colour alone;
  - the segmented control has `role="radiogroup"` and a name.
- **Collapsible order summary:** `aria-expanded` and `aria-controls` are set, and the panel is `inert` while closed.
- **Forms:** every field has a visible `<label>`, correct `autocomplete` (1.3.5) and `aria-describedby` for errors. Invalid fields are marked with `aria-invalid`, and focus goes to the first problem.
- **Global:** `lang="ro"`, unique page titles (plan's updates per job), skip links, and logical heading order on every page.

## What would make this a 9

1. **firma:** move the live region from the 800-character preview to a short status that announces only when the count changes (#1).
2. **Bottom bar:** let its price line wrap below 360 px (#2).
3. **plan:** give the copy buttons and summaries unique names through `sr-only` task numbers (#3).
4. **inscriere:** add an error count to a status region, and hide the empty `aside` on phones (#4, #5).
5. **firma:** mark "Numele participantului" as optional (#6).

Items 1–3 are small. With 1–5 done there would be no AA failures and the screen-reader flow would be clean from the dialog through to the confirmation. The nits would take it to 9.5.
