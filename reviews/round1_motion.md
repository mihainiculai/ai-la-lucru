# Round 1: motion review

Reviewer: senior motion / interaction designer, working independently.
Scope: index.html (inline CSS + JS), funnel.css, funnel.js, plan.html, inscriere.html, confirmare.html, firma.html.
Method: read all the motion code, then measured live timings in a browser tab on http://127.0.0.1:5180. I sampled the tab ink against the label colour, and the carousel height while the agent demo runs.

---

## 1. Overall: 6.5 / 10

The engineering is clean. Tokens are defined once and used almost everywhere. Reduced motion is handled properly in CSS and JS. Press feedback is crisp. Several interactions are better than average: the sliding ink, the week ink, the direction-aware curriculum panel, the meter spring, and the chip "+" that rotates to "×".

What's missing is a point of view. The page has a dozen small, competent effects and no moment anyone will remember. Most of the site-wide motion is the generic "fade up 16px on scroll" that the brief explicitly calls out as AI-generated. The closing signature, the best candidate for a moment, is pre-empted by a fallback timer. The funnel pages, where the money is made, are nearly static: hard page loads, instant swaps, and fake waits with text-only busy states.

## 2. Scores

| Area | Score | Why |
|---|---|---|
| Choreography | **5** | No orchestrated moment. The hero headline rises only `0.25em`, transform only, with no supporting beat. The signature draws after 4s whether visible or not. The agent run, the product's real promise, is expressed only as colour flips. |
| Feedback to user actions | **7** | Press scales (100ms) and hover (180ms) are good, and so are the ink, chips and meter. But the dialog has no exit, the 500ms/900ms fake waits show text only, the checkout segmented control snaps, the pf/firmă fields jump, and the agent run causes a 142px layout jump (measured). |
| Consistency with tokens | **8** | Durations and easings come from tokens almost everywhere. Leaks: the WAAPI call hard-codes `320` and the bezier string. Staggers are ad hoc (45, 50, 60, 90, 160, 200, 240 ms). The ink mixes two curves for transform and size. |
| Performance safety | **7** | Mostly transform/opacity. Layout properties are animated in five places: the nav (`max-width`, `height`, `padding`, `border-radius`, plus `backdrop-filter` in the list), the ink (`width`, `height`), the carousel track (`height`), the FAQ and summary (`grid-template-rows`). Each is small and isolated, so it's not a crisis. The agent run's DOM swap is the real offender. |
| Restraint | **5** | Eleven selector groups fade and slide on scroll: every section head, the price card, founders, FAQ, closing h2 and lede. Inside some of them a second effect also plays (checks draw, numbers spring, cells pop), so it's two effects per element. |
| (Reduced motion, not scored by brief) | 9 | Global reset in both stylesheets. JS gates VT, WAAPI, reveals, smooth scroll, the nudge and the agent waits. Exemplary. |

---

## 3. Ranked changes

Severity: **B** = blocker for a 9, **I** = important, **N** = nit.

### 1. [B] Build ONE orchestrated moment: the hero "pen stroke"

The site already has a gesture vocabulary of hand marks: highlighted slots in the demo, check marks drawing in "Pentru cine", the signature at the close, the check in the confirmation seal. Make that the motion language, and open with it.

Sequence (all after first paint; the text is never invisible):

1. 0–1.5s: headline words rise. Make it perceptible: 0.4em with a 0.35 opacity floor.
2. 700ms: a brass highlighter sweeps under "doi ingineri de la Adobe", crossing the line break as one stroke.
3. 900ms: the portraits settle from 0.98 scale. They don't slide.

Nothing else on the first screen moves.

HTML: `<h1 class="display h1 split" data-split data-hl="7-11">`. Word indices: Învață(0) … doi(7) ingineri de la Adobe.(11).

JS: replace the word loop in the `[data-split]` block:

```js
const words = text.split(/\s+/), [a, b] = (h.dataset.hl || '').split('-').map(Number);
const run = Number.isInteger(a) ? Object.assign(document.createElement('span'), { className: 'hl-run' }) : null;
words.forEach((w, i) => {
  const s = Object.assign(document.createElement('span'), { className: 'word', textContent: w });
  s.style.setProperty('--w', i);
  const inRun = run && i >= a && i <= b;
  if (run && i === a) vis.append(run);
  (inRun ? run : vis).append(s);
  if (i < words.length - 1) (run && i >= a && i < b ? run : vis).append(' ');
});
```

CSS: replace the `.split` rules.

```css
.split .word { display: inline-block; }
.js .split:not(.is-in) .word { transform: translateY(0.4em); opacity: 0.35; }
.split.is-in .word { transform: none; opacity: 1;
  transition: transform var(--d-hero) var(--ease-decelerate), opacity var(--d-page) var(--ease-decelerate);
  transition-delay: calc(var(--w) * var(--stagger)); }
/* one continuous stroke across line fragments: background-size on a sliced inline box */
.hl-run { background: linear-gradient(var(--hl), var(--hl)) 0 88% / 0% 0.34em no-repeat;
  -webkit-box-decoration-break: slice; box-decoration-break: slice; }
.split.is-in .hl-run { background-size: 100% 0.34em;
  transition: background-size var(--d-hero) var(--ease-decelerate) 700ms; }
/* portraits: settle, don't slide; arrive after the stroke starts */
.js .hero-photos figure[data-reveal] { transform: scale(0.98); }
.js .hero-photos figure[data-reveal].in { transition-delay: calc(900ms + var(--i, 0) * var(--stagger)); }
```

Under reduced motion, the highlight is simply there. That's an acceptable static state; it also fixes the "who" emphasis in one look.

### 2. [B] Delete the generic scroll fade-and-slide; keep only reveals that carry a gesture

Replace `GROUPS` with:

```js
const GROUPS = ['.hero-photos figure', '.fit > div', '.step', '.planner'];
```

The containers themselves stop moving, so only their inner gesture plays:

```css
.js .fit > div[data-reveal], .js .step[data-reveal], .js .planner[data-reveal] { opacity: 1; transform: none; }
```

What remains:

- check marks draw (fit)
- step numbers spring (steps)
- week cells fill (planner)
- the signature draws (closing)

Every one of these is a pen-and-paper gesture. Section heads, price card, founders, FAQ and the closing copy are simply there, which reads as confident. The curriculum keeps its tab-driven panel motion, which is earned feedback.

### 3. [B] The signature never gets its moment (fallback timer bug)

`setTimeout(() => sig.classList.add('draw'), 4000)` fires for everyone. Anyone who reaches the closing more than 4s after load (nearly everyone) finds it already drawn. The timer was added to make headless captures show it; gate it to that case instead.

```js
const sig = $('#sig'), draw = () => sig.classList.add('draw');
if ('IntersectionObserver' in window && !new URLSearchParams(location.search).has('shot')) {
  new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { draw(); o.disconnect(); } }, { threshold: 0.6 }).observe(sig);
} else draw();
addEventListener('beforeprint', draw);
```

Also split the flourish into its own path so it draws after the name rather than at the same time. Dashes restart per subpath, so today both draw at once.

```html
<path pathLength="1" d="M8 48c10-22 …30-14"/><path pathLength="1" d="M150 52c18-4 50-8 100-10"/>
```

```css
.signature.draw path:nth-child(2) { transition: stroke-dashoffset var(--d-panel) var(--ease-decelerate) var(--d-hero); }
.js .signature:not(.draw) + .sig-names { opacity: 0; }
.signature.draw + .sig-names { transition: opacity var(--d-page) var(--ease-decelerate) calc(var(--d-hero) + var(--d-panel)); }
```

Update `tools/snap.py` captures to append `?shot`.

### 4. [B] Agent demo: stop the layout jump, and make the run look like work

Measured at 798px wide: clicking "Aprobă planul" clears the skeleton, so the track goes from 421 to 401px. At about 2s, nine rows land at once and it jumps to 543px. The result line then adds 25px more. Everything below the carousel jumps twice during the demo's key moment.

JS, in `runAgent`:

- Stop clearing the rows: remove `rowsEl.textContent = '';` from the reset line.
- Swap each skeleton row for its real row in place.

```js
const skel = [...rowsEl.children];
const trs = A.rows.map(r => { /* build tr exactly as now, but do NOT append, and drop the 'pending' class */ });
// … sum row built the same way, pushed to trs, not appended
for (const [k, tr] of trs.entries()) {
  await w(150); if (!alive()) return;
  skel[k] ? skel[k].replaceWith(tr) : rowsEl.appendChild(tr);
  glue(tr);
  if (!reduced()) tr.animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }],
    { duration: MOTION.panel, easing: MOTION.decel });
}
skel.slice(trs.length).forEach(x => x.remove());
```

CSS: the skeleton row height must equal a text row, and the result line's space should be reserved.

```css
.skeleton td span { margin-block: calc((1.55em - 8px) / 2); }
.agent-result { min-height: 1.55em; }
```

Make the stepper fill like progress instead of flipping colour, and make files "tick":

```css
.stepper li { position: relative; }
.stepper li::after { content: ""; position: absolute; inset: 0 0 auto 0; height: 4px; border-radius: var(--r-pill);
  background: var(--accent); transform: scaleX(0); transform-origin: left; transition: transform var(--d-panel) var(--ease-standard); }
.stepper li.run::after { transform: scaleX(0.6); transition-duration: var(--d-hero); }
.stepper li.done::after { transform: scaleX(1); }
.files span.read { animation: file-tick var(--d-panel) var(--ease-spring); }
@keyframes file-tick { from { transform: scale(0.85); } }
```

### 5. [B for the funnel] Confirmation page: choreograph the payoff

Today the seal pops and draws, then everything below fades up like every other page. This is the emotional peak of the funnel, and it works even after a payment-provider redirect, because nothing depends on the previous page. Sequence:

1. Seal pops (500ms spring).
2. Check draws (300ms delay).
3. Headline and lede rise at 600 and 660ms.
4. The "Ce urmează" timeline line draws downward through the nodes.
5. The "Acum" node fills.

```css
.js #title, .js #lede { animation: rise var(--d-page) var(--ease-decelerate) both; }
.js #title { animation-delay: 600ms; } .js #lede { animation-delay: 660ms; }
.next li::before { transform-origin: top; }
.js .next li[data-reveal]::before { transform: scaleY(0); }
.js .next li[data-reveal].in::before { transform: none; transition: transform var(--d-page) var(--ease-standard) calc(var(--i, 0) * 120ms + 200ms); }
.js .next li[data-reveal] { opacity: 1; transform: none; }               /* the line carries it, not a fade */
.next li.now .n { transition: background var(--d-panel) var(--ease-standard), color var(--d-panel) var(--ease-standard); }
.js .next li.now:not(.in) .n { background: var(--card); color: var(--accent); }
```

Keep `F.reveal(['.next li'])` as the trigger. Drop `.wish` and `.two > .stack > .card` from that call.

### 6. [I] Cross-document View Transitions for the same-origin funnel hops

Covers index → înscriere, the dialog → plan.html, plan → înscriere and firmă → înscriere. Today every click is a white flash and a cold load. Add to funnel.css and to index.html, using a type so it doesn't collide with index's `::view-transition-old(root) { animation: none }`:

```css
@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; types: page; } }
html:active-view-transition-type(page)::view-transition-old(root) { animation: vt-out var(--d-hover) var(--ease-accelerate) both; }
html:active-view-transition-type(page)::view-transition-new(root) { animation: vt-in var(--d-page) var(--ease-decelerate) both; }
@keyframes vt-out { to { opacity: 0; } }
@keyframes vt-in { from { opacity: 0; transform: translateY(8px); } }
.nav .logo, .topbar .logo { view-transition-name: logo; }   /* NOT bare .logo: the footer logo would duplicate the name and abort the VT */
```

The lead dialog should become the green "Gata, …" banner on plan.html. Name both ends:

- index.html, in the submit handler just before navigating: `dlg.style.viewTransitionName = 'lead';`
- plan.html: `.welcome { view-transition-name: lead; }`, with `.welcome.rise { animation: none; }` when arriving by VT (`pagereveal` + `e.viewTransition`).

Caveat: the card path to confirmare.html will come back from the payment provider, which is cross-origin, so no VT. That's why change 5 must stand on its own.

### 7. [I] Profession picker: morph the chosen card into the demo title, as one motion

Today the whole demo body cross-fades. Then, separately, a smooth `scrollIntoView` runs, so the visitor sees two motions in a row. Do the scroll inside the VT callback (it's captured in the new snapshot), and name the chosen card so it becomes the heading.

```js
async function openCarousel(key, fromEl) {
  if (fromEl) fromEl.style.viewTransitionName = 'prof';
  await swapView(() => {
    if (fromEl) fromEl.style.viewTransitionName = '';
    $('#demoTitle').style.viewTransitionName = 'prof';
    $('#pickStep').hidden = true; $('#carouselStep').hidden = false;
    renderProf(key); goTo(0, false);
    $('#demo').scrollIntoView({ block: 'start' });       // instant, inside the transition
  });
  $('#demoTitle').style.viewTransitionName = '';
  tabs[0].focus({ preventScroll: true });
}
// call sites: openCarousel(o.dataset.prof, o)  /  openCarousel('altceva', $('#optOther'))
```

```css
::view-transition-old(prof), ::view-transition-new(prof) { height: 100%; object-fit: none; object-position: left center; }
::view-transition-old(prof) { animation: vt-out var(--d-hover) var(--ease-accelerate) both; }
```

### 8. [I] Dialog / bottom sheet: add an exit, and replace the fake wait with honest progress

`dlg.close()` snaps shut, so only the entry animates. Swap the keyframes for a transition-based enter and exit:

```css
.plan-dlg, .plan-dlg::backdrop { transition: opacity var(--d-hover) var(--ease-accelerate), transform var(--d-hover) var(--ease-accelerate),
  overlay var(--d-hover) allow-discrete, display var(--d-hover) allow-discrete; }
.plan-dlg { opacity: 0; transform: translateY(8px) scale(0.98); animation: none; }
.plan-dlg[open] { opacity: 1; transform: none; transition-duration: var(--d-panel); transition-timing-function: var(--ease-decelerate); }
.plan-dlg::backdrop { opacity: 0; } .plan-dlg[open]::backdrop { opacity: 1; }
@starting-style { .plan-dlg[open] { opacity: 0; transform: translateY(16px) scale(0.98); } .plan-dlg[open]::backdrop { opacity: 0; } }
@media (max-width: 599px) {
  .plan-dlg { transform: translateY(100%); opacity: 1; }
  .plan-dlg[open] { transform: none; }
  @starting-style { .plan-dlg[open] { transform: translateY(100%); } }
}
```

Remove the `dlg-in`, `sheet-in` and `fade-in` keyframe rules.

For the 500ms `setTimeout` before navigating, either drop it (the VT in change 6 covers the hand-off) or make the button show progress. The same treatment applies to `#payBtn` (900ms):

```css
.btn[aria-busy="true"], .btn[aria-disabled="true"] { position: relative; overflow: hidden; }
.btn[aria-busy="true"]::after, .plan-form .btn[aria-disabled="true"]::after { content: ""; position: absolute; inset: auto 0 0 0; height: 3px;
  background: currentColor; opacity: 0.5; transform-origin: left; animation: busy var(--d-hero) var(--ease-standard) both; }
@keyframes busy { from { transform: scaleX(0); } }
```

### 9. [I] Checkout (inscriere.html): bring the landing page's feedback language

- **Segmented "Factura pe" control snaps.** The landing page has the ink and the funnel doesn't. Move `ink()` into funnel.js (`Funnel.ink`) and call it with `Funnel.ink($('.seg'), l => l.querySelector('input').checked)`. In the ink, listen to `change` as well as the MutationObserver, because `:checked` isn't an attribute. Add `.has-ink > label:has(input:checked) { background: transparent; }`.
- **Persoană ↔ firmă fields jump in place.** Wrap that branch of `sync()`:

  ```js
  const swap = fn => (document.startViewTransition && !F.reduced()) ? document.startViewTransition(fn) : fn();
  form.addEventListener('change', e => e.target.name === 'who' ? swap(sync) : sync());
  ```

  ```css
  .step-block { view-transition-name: var(--vt); }   /* set --vt: blk1, blk2, blk3 inline on each block */
  ```

  The following blocks then glide to their new positions instead of teleporting.
- **The total changes silently.** It's the most important number on the page. On `sync()`, when the value changed:

  ```js
  $('#totalPrice').animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(0, 0, 0, 1)' });
  ```

  Read both from tokens; see change 12.

### 10. [I] Tab label goes mid-tone before the ink arrives

Measured on the demo carousel tabs: 90ms after the click, the target label is `rgb(55,64,68)` (halfway between colours) over the dark track. The ink is still 100px away. The label is fully dark at 150ms, but the ink arrives at about 220ms, so there's a brief contrast dip on every switch. Either match the timing:

```css
.has-ink > .tab { transition: color var(--d-panel) var(--ease-spring-soft); }
```

Or do it the Linear/Apple way: a second, `aria-hidden` copy of the labels in `--on-accent`, layered on top and clipped to the ink rectangle with `clip-path: inset(0 R 0 L round 999px)`, transitioned with the same curve. Then the colour is exactly where the ink is, on every frame. While there, use one curve for the ink's size and position (`--ease-spring-soft` on `width` too), so the edges don't move out of phase.

### 11. [I] Nav morph: layout-property transition plus a hard threshold

- Remove `backdrop-filter` from the nav's transition list. Blur radius changes force a re-blur every frame. Let it switch on with the class.
- Add `contain: layout paint;` to `.nav-inner`.
- Add hysteresis so a slow scroll around 24px doesn't flicker the morph:

  ```js
  const f = nav.classList.contains('floating'); nav.classList.toggle('floating', f ? scrollY > 8 : scrollY > 32);
  ```

### 12. [N] One source of truth for JS motion values

```js
const css = getComputedStyle(document.documentElement), tok = n => css.getPropertyValue(n).trim();
const MOTION = { panel: parseFloat(tok('--d-panel')), decel: tok('--ease-decelerate') };
```

Use it in `setSlot`'s `slot.animate(...)` (currently a hard-coded `320` and bezier string) and in changes 4 and 9.

### 13. [N] Normalise staggers

The values in use today:

- `--stagger` 60ms
- planner 45ms
- curriculum 50 / 100ms
- fit checks 90ms
- dayinfo 60ms
- offsets of 160, 200, 240 and 300ms

Define two tokens, `--stagger: 60ms` and `--stagger-tight: 40ms`, plus `--beat: 160ms` for "after the parent lands", and express every delay as a multiple of them.

### 14. [N] Highlight: fast in, slow out

`.letter .slot.fresh` fades its highlight in over 800ms, which reads as lag. Add:

```css
.letter .slot.fresh { transition-duration: var(--d-hover); }
```

### 15. [N] Missing hover transitions

- `.opt:hover` changes `background`, but `background` isn't in `.opt`'s transition list, so it snaps. Add `background var(--d-hover) var(--ease-standard)`.
- `.ctx` has press and selected states but no hover state. Add `.ctx:hover { box-shadow: inset 0 0 0 1.5px var(--text); }`.

### 16. [N] Instant swaps on plan.html and firma.html

`.qs.sent` (the segmentation answers) and `#proDone` (the proforma request) switch with `display: none`. Wrap both in the same `swap()` helper from change 9 so the form collapses into its thank-you line. Name the form's container, for example `view-transition-name: qs`.

### 17. [N] Carousel height

`.track { transition: height … }` is a layout animation on the largest block of the page, and it re-fires from the ResizeObserver. Once change 4 removes the agent-run jumps, it rarely fires; keep it. If it ever shows jank on low-end Android, set the height only on slide change (not from the ResizeObserver) and let content changes inside a slide be instant.

---

## 4. What would make this a 9

1. **One signature moment, one motion language.** The pen stroke runs through:
   - the hero highlighter,
   - check marks in "Pentru cine",
   - the agent's progress bar,
   - the signature at the close,
   - the seal on confirmation.

   Changes 1–5 do this. Everything else on the page holds still unless the user touches it.
2. **No generic reveals.** If a section's content doesn't do something meaningful when it arrives, it doesn't move (change 2).
3. **Every user action answers within 100ms, and nothing jumps.** The dialog exits, the total ticks, the segmented control has ink, and the agent run no longer shifts the page (changes 4, 8, 9).
4. **The funnel feels like one place.** Cross-document VTs carry the logo across hops, and the lead dialog becomes the welcome banner (changes 6, 7). The confirmation page gets its own complete entrance that doesn't depend on the previous page (change 5).
5. **Keep what's already right:**
   - the token set
   - the reduced-motion coverage
   - the press scales
   - the direction-aware curriculum panel
   - the chip "+" rotating to "×"
   - the meter spring
   - the week ink

   These are 9-grade details. They're currently drowned out by the scroll reveals.
