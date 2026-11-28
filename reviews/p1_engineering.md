# P1 engineering review: index.html (landing page, Petrol & brass, 887 lines)

**SCORE: 7/10.** The foundation is good:
- The whole file is on tokens, with canonical duration and easing pairs, a global reduced-motion rule, and the marquee as the only `linear`.
- Tabs and accordions are correctly wired, the agent result is announced through a status region, and the table collapses well on phones (the ok rows become a summary row).
- Every text contrast pair passes.

Three blockers keep it from 8:
1. The View Transition used to open the carousel runs its update **asynchronously**, but the code after it assumes it has already run. Three of the five professions land on the wrong demo, and keyboard focus is lost.
2. The "one screen" check measures the wrong box. The fixed nav and the sticky price bar cover 148px of the 844px phone screen, so the demo, Programa and "Cum arată" sections don't fit in what's actually visible.
3. The skip link never becomes visible, and nothing stops focused controls from sliding under the sticky bar (WCAG 2.4.7 and 2.4.11).

How I checked:
- Read the full source.
- Reviewed all 13 phone and 13 desktop shots.
- Measured sections myself in headless Edge, in an iframe at 390×844 and 1440×900, for each demo state, and subtracted the real nav and bar heights.
- Traced the carousel-open sequence in a debug harness.
- Recomputed contrast for every new pair.

---

## BLOCKERS

**B1. The carousel opens on the wrong slide and focus is lost** (L693–702, L712–716)
- `document.startViewTransition(fn)` runs `fn` asynchronously, after the old state has been captured on the next frame. `openCarousel()` calls `swapView(...)` and then immediately calls `goTo(first, false)` and `$('#t' + first).focus()`, while `#carouselStep` is still `hidden`.
- My harness, synchronously after clicking **Contabil**: `carouselHidden=true, trackH=0px, s0.offsetHeight=0, scrollLeft=0`, tab 3 has `aria-selected=true`, and `activeElement` is still the `.opt` button.
- What follows in a real browser, with View Transitions and motion on:
  1. `scrollTo` on the hidden track does nothing, so the track stays on slide 0.
  2. Once the carousel is shown, the slide IntersectionObserver sees slide 0 at ratio 1 and calls `setActive(0)`.
  3. So **Contabil, Antreprenor** (`data-first=2`) **and Marketing** (`data-first=1`) all land on "1. Contextul" instead of the demo picked for them.
  4. The tab had `focus()` called on it while hidden, so the call failed. The clicked `.opt` then becomes hidden and focus drops to `<body>`. Keyboard and screen-reader users lose their place.
  5. The track briefly has `height: 0px` until the ResizeObserver corrects it.
- "Schimbă meseria" has the same problem: focus stays on the now-hidden button.
- The screenshot hook (`?demo=`) hides all of this: it clicks Avocat (`first=0`) and calls `goTo` again 50ms later.
- Fix:
  ```js
  function swapView(fn) {
    if (document.startViewTransition && !reduced()) { const vt = document.startViewTransition(fn); vt.ready.catch(() => {}); vt.finished.catch(() => {}); return vt.updateCallbackDone; }
    fn(); return Promise.resolve();
  }
  function openCarousel(label, first) {
    swapView(() => { /* unhide, set title … */ goTo(first, false); })
      .then(() => { $('#t' + first).focus({ preventScroll: true }); $('#demo').scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' }); });
  }
  $('#changeProf').addEventListener('click', () => swapView(() => { /* … */ })
    .then(() => (opts.find(o => o.getAttribute('aria-checked') === 'true') || opts[0]).focus()));
  ```
  The `scrollIntoView` is needed because the section grows from 486px to 773px when the carousel opens, and the new content should start in view, not under the bar.

**B2. "Every section fits one screen" doesn't hold for the area you can actually see** (measure.html, L106–109, L377, L667)
- `tools/measure.html` compares each section's `getBoundingClientRect().height` with the full window (844px). But the fixed nav covers the top 64px (56px pill + 8px), and the sticky price bar covers the bottom 84px (76px bar + 8px gap). The bar is visible in every section between the hero and pricing.
- That leaves **696px** of unobstructed height on a 390×844 phone.
- My measurement with the carousel open:

  | Section | Height | Unobstructed | Result |
  |---|---|---|---|
  | `#demo` (carousel) | 773 (your tool: 815) | 696 | **over by 77–119px** |
  | `#program` | 726 | 696 | **over by 30px** |
  | `#cum` | 701 | 696 | **over by 5px** |
  | desktop, every section | ≤ 652 | 768 | fits |

- It shows in the shots:
  - phone_04: the letter's sign-off sits under the bar.
  - phone_05: the second red phrase ("Termenul-limită este 15 martie") sits under the bar, which is the thing the user is told to tap.
  - phone_06: the result table is cut off by the bar.
  - phone_08: the third lesson card touches the bar.
- 844px is also the device height, not the Safari viewport. With the toolbar showing, the visible height on that phone is roughly 660–750px, so real margins are smaller still.
- Fix:
  1. Hide the bar where the user is interacting. In `onScroll`, add `#demo` and `#program` to the "hide" set, the same way `#pret` and `#final` already are. That gives 780px in those sections.
  2. Trim the carousel by at least 40px on phones so that 815 fits under 780. Options: drop the `.how` 3-step row on phones, since it repeats the instruction sentence; reduce `.letter` padding.
  3. Fix the tool: report `height` against `innerHeight - navBottom - (barShown ? barHeight + gap : 0)` and add a 390×664 run.

**B3. Keyboard focus: the skip link is invisible, and focus can hide under the sticky bar** (L401, L50, L377)
- `<a class="sr-only" href="#main">` stays visually hidden even when focused. The first Tab stop on the page shows no focus indicator at all (WCAG 2.4.7).
- `scroll-padding-top` covers the nav, but there's no bottom equivalent. When tabbing forward, a 44–48px control can scroll in fully behind the 76px bar (WCAG 2.2 SC 2.4.11 Focus Not Obscured, AA).
- Fix:
  ```css
  .skip:focus { position: fixed; top: var(--sp-2); left: var(--sp-2); z-index: 60; width: auto; height: auto; clip: auto; margin: 0; padding: var(--sp-3) var(--sp-4); background: var(--card); border-radius: var(--r-m); box-shadow: 0 0 0 1px var(--line); }
  html { scroll-padding-bottom: calc(var(--bar-h) + var(--sp-6)); }
  ```
  Use `<a class="sr-only skip" …>`. Also make sure `--bar-h` (72px) matches the real bar: it measures 76px.

---

## SHOULD FIX

### Behaviour and JS
1. **The profession `radiogroup` is the wrong pattern** (L464–471).
   - The ARIA radio pattern expects one tab stop and arrow keys that move the selection. Here every option is a tab stop, arrows do nothing, and activating an option navigates away.
   - `#otherRow` puts a text box and a button *inside* the `radiogroup`, which isn't valid there.
   - Screen readers announce "radio button, not checked, 1 of 5", and pressing Space then replaces the whole step.
   - These are actions, not settings. Use plain `<button>`s in a `<div role="group" aria-labelledby="demoTitle">` with `aria-pressed` (or no state), and move `#otherRow` outside the group.
2. **Phase tabs on phones hide the 4th phase** (L566, L181).
   - In phone_08 only "Începutul / AI în munca ta / Construiești" fit. "Proiectul tău" is off-screen in a scroller with its scrollbar hidden, and there's no fade or arrow to hint at it.
   - Fix: under 900px make `.phase-tabs` a 2×2 grid (`display: grid; grid-template-columns: 1fr 1fr; border-radius: var(--r-l)`), or shorten the labels.
   - Also: tabs are 40px tall, under the 44px rule. Add Home/End keys, and `id`/`aria-controls` linking the tabs to `#lessons`.
3. **View Transition layering** (L67–68, L212).
   - Named groups (`letter`, `slot-*`) are drawn in the transition overlay above the whole page snapshot. For 320ms the letter paints over the fixed nav and the sticky bar, and it isn't clipped by the track's overflow.
   - You can see it in desk_05: a fragment of the slide-0 letter sits at the far left, outside the track. That one comes from the screenshot hook's `goTo` firing during the transition, but a user who swipes while a context card is animating gets the same thing.
   - Fix: `.nav { view-transition-name: site-nav; } .sticky-bar { view-transition-name: price-bar; }`. Their groups then paint above the letter.
   - The picker-to-carousel swap itself is effectively an instant cut, because the root crossfade is disabled. If you want a real morph there, give `#pickStep` and `#carouselStep` the same `view-transition-name: demo-stage` (they're never visible at the same time).
4. **The carousel IntersectionObserver fights programmatic scrolls** (L724, L731).
   - A smooth `goTo(0 → 2)` passes slide 1 at over 60% visibility. Tabs flicker 3→2→3 and the track height animates twice.
   - Fix: set a `programmatic` flag in `goTo`, ignore IntersectionObserver updates while it's set, and clear it on `scrollend`, with a `setTimeout(…, 600)` fallback for Safari, which doesn't fire `scrollend`.
5. **Inactive carousel panels are in the Tab order.** Tabbing out of slide 0 goes into slide 1's buttons off-screen, and the browser scrolls the track to them. Add `inert` to non-current slides in `setActive` (it doesn't affect swiping).
6. **The sticky bar reappears over the footer** (L667). Once `#final` has scrolled above the viewport, `show` becomes true again. Add `footer.getBoundingClientRect().top < innerHeight` to the hide conditions.
   - Prefer `bar.inert = !show` over toggling `aria-hidden` plus `tabIndex`. It also handles focus that's already inside the bar when it hides.
   - Run `onScroll` on `resize` and `orientationchange` too.
7. **Typographic glue misses dynamic text and anything outside `<main>`** (L868–879).
   - The sticky bar sits outside `<main>`, so "20 de / locuri" breaks across lines (every phone shot). The footer is also outside `<main>`.
   - Lessons for phases 2–4, slot text, agent rows and the demo title are rendered after `glue()` runs, so they're never glued.
   - Rewriting text nodes after first paint can also shift layout.
   - Fix: put `&nbsp;` in the source and the JS strings (it's a fixed set), or run `glue(root)` at load on `document.body` and after each render (`showPhase`, `setSlot`, `runAgent`).
   - The pattern list is also missing common cases: "de zile", "de ore", "sesiuni", "săptămâni".
8. **The headline word-split delays LCP** (L134–136, L682). On a landing page the `<h1>` is the LCP element, and each word starts at `opacity: 0` with up to about 1.7s of stagger plus duration. Animate only `transform` (keep opacity at 1), or start the split only after `document.fonts.ready` and keep the first two words visible.
9. **"Altceva" free text** (L709).
   - The typed text is lowercased and dropped into "Trei exemple pentru ${v}". "medic" gives a grammatically wrong heading, and there's no length cap.
   - Fix: `maxlength="40"`, and a neutral title such as "Trei exemple. Le adaptăm la munca ta (${v})".
   - The placeholder colour is the browser default (#757575 in Chrome is 4.61, Safari's darkGray is 2.35). Set `::placeholder { color: var(--text-2); }`.
10. Test hooks (`?demo`, `&run`, L882–883) ship in production code. Strip them, or guard with `if (location.hostname === '127.0.0.1')`.
11. The nav morph doesn't transition `height` (64→56px), so it snaps while the radius, width and shadow animate. Add `height var(--d-panel) var(--ease-standard)` to the `.nav-inner` transition list.

### Accessibility (other)
- **Touch targets under 44px:**
  - `.tab` 40px (both tablists)
  - footer links 40px (L392)
  - `.weeks` buttons 28px: they're clickable but `aria-hidden` and `tabindex=-1`. Make them purely decorative (`pointer-events: none`) or 44px.
- The agent stepper states (`run`/`done`) are colour only. Add sr-only "(în lucru)"/"(gata)".
- Photo placeholders read out "Ș", "C": add `aria-hidden="true"` on `.photo-box`.
- With `viewport-fit=cover`, the nav ignores the side insets in landscape. Use `.nav-inner { padding-inline: max(var(--sp-5), env(safe-area-inset-left)) max(var(--sp-5), env(safe-area-inset-right)); }`.

### Rules (spacing, type, primitives)
- **Off-grid raw spacing:** `.check { margin-top: 3px }` (L101, use `var(--sp-1)`); `margin-top: 2px` (L169, L224); `text-underline-offset: 3px`; `vertical-align: -1px`. Radius tokens are misused as spacing tokens in `.weeks button`, `.files span` and `.bad` (`border-radius: var(--sp-1)`). Add `--r-xs: 4px`.
- **Caveat** is again a third family (`.sig-names` only). It's acceptable, but subset it: `family=Caveat:wght@600&text=%C8%98tefan%20%C8%99i%20%5Bcolegul%5D`, or draw it as SVG with the signature.
- `.week-notes` "19:00" and `.fine` "4 februarie 2027" have no `tabular-nums`. Add `font-variant-numeric: tabular-nums` on `body`, since it's harmless for prose in Hanken Grotesk.
- `.h2` tracking is `-0.02em`; the display guidance is -0.025 to -0.04. Use `-0.025em`.
- Bespoke flex instead of `.stack`/`.cluster`: `.fit ul/li`, `.incl`, `.fine`, `.guarantee`, `.facts`, `.founders-mini`, `.agent-actions`, `.person`, `.proof-top`, `.carousel-top`. Acceptable for now; convert when this becomes the real codebase.

---

## Contrast: failures and borderline only

All text pairs pass:
- text-2 on surface: 5.73
- success on card: 5.32
- error on its tint: 5.53
- sticky-bar text-2: 9.27
- price-card fine print: 7.75
- band CTA: 9.13

Focus rings: accent on surface 7.41, band-accent on band 9.13.

| Pair | Ratio | Need | Status | Fix |
|---|---|---|---|---|
| Unchecked radio circle `.opt .dot` (text 35% on card) | 2.19 | 3.0 (1.4.11) | FAIL | `inset 0 0 0 1.5px color-mix(in srgb, var(--text) 55%, transparent)` (≈4.3) |
| `#otherInput` placeholder (browser default) | 2.35 (Safari) / 4.61 (Chrome) | 4.5 | FAIL in Safari | `::placeholder { color: var(--text-2); opacity: 1; }` (7.12) |
| `.ctx` unpressed outline (text 18%) | 1.46 | 3.0 | borderline* | *the label identifies the control; pressed state uses accent |
| `.photo-box` initials | 2.43 | 3.0 | borderline* | *photo placeholder; real photos replace it |
