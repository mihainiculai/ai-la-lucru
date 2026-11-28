# Round 2: mobile UX re-score (phone, 390×844)

Scope follows `round1_changes.md`. The 360px width and in-app browsers are noted for the owner and not scored. I did not score down the declined owner decisions.

Method: my own headless Edge runs (CDP, mobile emulation, touch, 390×844) against the current files:
- every `[data-screen]` height;
- all 5 professions × 3 demo slides, with chips on and off;
- both lead-sheet entry points;
- a 20px-step scroll sweep that logs when the sticky bar is visible;
- the review2 screenshots.

## Overall: 8 / 10

| Criterion | R1 | R2 |
|---|---|---|
| Tap targets and reach | 7 | 7.5 |
| One-screen fit (390×844) | 6 | 9 |
| Readability | 7 | 8 |
| Forms | 6.5 | 7.5 |
| Navigation and orientation | 7 | 8 |
| Interaction quality | 6.5 | 8 |

### Verified fixed
- **Section heights** (budget 780, or 700 under the bar):

  | Section | Height |
  |---|---|
  | hero | 693 |
  | pentru-cine | 676 |
  | demo picker | 473 |
  | demo slides, tallest per profession | 701–730 |
  | cum | 717 |
  | program | 731 |
  | echipa | 632 |
  | pret | 763 |
  | intrebari | 588 |
  | final | 419 |

  All of them fit.
- **Carousel:** the height is now identical across the three slides, so swiping causes no jump. The lab CTA stays on screen (bottom edge 701–761).
- **Overflow:** no horizontal overflow at 390.
- **FAQ:** answers no longer close each other, so nothing jumps under the finger.
- **Lead sheet:** `enterkeyhint` next/send, `interactive-widget=resizes-content`, scroll lock, `overscroll-behavior: contain`.
- **Checkout:** the CUI keypad and placeholder agree, WhatsApp requires a phone number, and the duplicate `co-head` is gone.

---

## Remaining blockers for a 9

### 1. The sticky price bar almost never shows. Page: index. Element: `onScroll()`, the `show` test.
The test is `r.top < 0.3·vh && r.bottom > vh − 100` on `[data-bar]` sections. All three bar sections are shorter than that window: pentru-cine ends at 740, echipa at 696 and intrebari at 652 when aligned, all below the 744 line.

In my sweep the bar was visible for only about 380px of a 5,617px page. It shows in short bursts while sections pass (top 440–620, program 3040–3160, pret 4440–4520), and **never** when a bar section is at rest under the nav. So it flickers in transit and is absent where it was designed to appear. For most of the scroll, the only conversion button is the top-right "Vezi prețul".

**Fix.** Show the bar by page position, not per section:
```js
const heroCta = $('#top .cluster'), pret = $('#pret'), fin = $('#final');
function onScroll() {
  ticking = false;
  nav.classList.toggle('floating', scrollY > 24);
  const past = heroCta.getBoundingClientRect().bottom < 0;
  const inView = el => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
  const show = past && !inView(pret) && !inView(fin) && !document.querySelector('.plan-dlg[open]');
  /* rest unchanged */
}
```
Keep `data-bar` only as the 80px space budget. The sections that use it already fit in 700.

### 2. Enter on any checkout field submits the whole form. Page: inscriere. Elements: `#email`, `#name`, `#phone`, `#addr`, `#city`, `#county`, `#cui`, `#firm`, `#faddr`.
None of these fields has `enterkeyhint`, so the phone keyboard shows "Go". Tapping it on the email field submits the form: `validate()` paints every empty field red and moves focus to the first error. That punishes the most common phone habit.

**Fix.**
- Add `enterkeyhint="next"` to every text field.
- Add `autocapitalize="words"` to `#name`, `#city`, `#county`, `#firm`.
- Add this handler:
```js
form.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || e.target.tagName !== 'INPUT' || e.target.type === 'checkbox') return;
  const f = [...form.querySelectorAll('input.input')].filter(i => i.offsetParent);
  const i = f.indexOf(e.target);
  if (i > -1 && i < f.length - 1) { e.preventDefault(); f[i + 1].focus(); }
});
```
On the last visible field, Enter can blur instead of submitting (`e.preventDefault(); e.target.blur()`), because payment needs the terms tick anyway.

### 3. The lead sheet still lacks native sheet behaviour and iOS keyboard handling. Page: index. Element: `#planDialog` (phone).
The sheet is 578px tall from the lab and 694px from the closing path (top edge at y=151). It has:
- no grabber;
- no swipe-down to close;
- an instant close with no exit animation;
- nothing for iOS, where `interactive-widget` is ignored. The keyboard covers the email field (y=565) and "Trimite-mi planul" (y=631).

**Fix.**
- **Grabber:**
  ```css
  @media (max-width: 599px) {
    .plan-form::before { content: ""; position: absolute; top: var(--sp-2); left: 50%; width: 36px; height: 4px; margin-left: -18px; border-radius: var(--r-pill); background: var(--line); }
  }
  ```
- **Swipe-down:** `pointerdown` on the top 48px. Follow the finger with `dlg.style.transform = translateY(dy)`. Close when `dy > 0.3 * dlg.offsetHeight` or velocity > 0.5px/ms; otherwise spring back with `--ease-spring-soft` 320ms.
- **Exit animation:** replace every `dlg.close()` with `dlg.animate([{transform:'none'},{transform:'translateY(100%)'}], {duration:320, easing:'cubic-bezier(0.3,0,1,1)'}).finished.then(() => dlg.close())`. Use the same pattern in the backdrop click handler, and in a `cancel` listener with `e.preventDefault()` for Esc and Android back.
- **iOS keyboard:** while the sheet is open on phone:
  ```js
  const vv = window.visualViewport;
  const lift = () => { dlg.style.marginBottom = Math.max(0, innerHeight - vv.height - vv.offsetTop) + 'px'; };
  vv && vv.addEventListener('resize', lift); vv && vv.addEventListener('scroll', lift);
  ```
  Remove both listeners on close. On `focusin`, hide `.dlg-title + p` and `.dlg-fine`, so the fields and the button sit together above the keyboard.

---

These three items are not blocking, and I'll recheck them next round:
- the week-day columns are 39px wide;
- the "pe firmă" inline link in the price card is 59×21px;
- toggling chips changes the demo height by up to 67px (altceva), though the CTA stays on screen;
- the county field is free text.

Fix blockers 1–3 and mobile reaches 9.
