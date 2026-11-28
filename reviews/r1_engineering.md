# R1 engineering review: board.html

**SCORE: 6/10.** The foundation is good. Tokens exist for spacing, motion, radius and palettes. Reduced motion is handled globally, `lang="ro"` is set, body-text contrast is solid in all 6 palettes, and no duplicate IDs turned up. What keeps it below 8: real JS race bugs in the hero loop, an inaccessible drawer and tooltips, an aria-live region that streams a typing animation to screen readers, View Transitions used as a whole-page crossfade, motion-token violations, and several layout breaks at 390px. One of those breaks (the sticky toolbar) makes the board hard to use on a phone.

> **About the mobile screenshots.** `shots/r1/mobile_p3_*.png` are not a 390px render. `tools/shoot.py` runs headless Edge with `--window-size=390,…`, and the window cannot go below roughly 500px wide. The page was laid out at about 500px and then cropped to 390px, which is why everything looks cut off on the right. I re-rendered it inside a `<iframe width="390">` wrapper with `--allow-file-access-from-files`. In that render `documentElement.scrollWidth === clientWidth === 390`, so the page itself does **not** scroll horizontally. The mobile findings below come from that true-390 render. To fix the tool, render a wrapper page containing `<iframe src="board.html?…" width="390" height="22400">` at `--window-size=1000,22500`, then crop x 0–390.

---

## BLOCKERS

**1. Picks drawer: focusable while hidden, no focus management, not modal** (L453–457, L939–942)
- When closed, the drawer is only `transform: translateX(100%)` plus `aria-hidden="true"`, so Close, Copy and Clear stay in the Tab order. Keyboard users tab into invisible buttons, and screen readers announce focus on content marked aria-hidden. That fails WCAG 4.1.2 and 2.4.7.
- Opening it doesn't move focus. There is no trap, focus isn't returned to `#openPicks`, there is no `role="dialog"`/`aria-modal`, and `#openPicks` has no `aria-expanded`/`aria-controls`.
- Fix: use a native dialog, which gives a focus trap, an inert background, Escape handling and the top layer for free:
  ```html
  <dialog class="drawer" id="drawer" aria-labelledby="drawerTitle"> <div class="drawer-head"><strong id="drawerTitle">My picks</strong>…
  ```
  ```css
  .drawer { margin: 0 0 0 auto; height: 100dvh; max-height: none; border: 0; padding: 0; transform: translateX(100%);
            transition: transform var(--d-panel) var(--ease-accelerate), overlay var(--d-panel) allow-discrete, display var(--d-panel) allow-discrete; }
  .drawer[open] { transform: none; transition-timing-function: var(--ease-decelerate); }
  @starting-style { .drawer[open] { transform: translateX(100%); } }
  .drawer::backdrop { background: rgb(0 0 0 / .24); }
  ```
  ```js
  const openD = o => { if (o) { drawer.showModal(); document.getElementById('closePicks').focus(); } else drawer.close();
                       openBtn.setAttribute('aria-expanded', String(o)); };
  drawer.addEventListener('close', () => openBtn.focus());
  ```
  If you keep the `<aside>`, toggle `drawer.inert = !o` and drop `aria-hidden`.

**2. "Catch the lie" tooltips don't work by keyboard or touch, and break WCAG 1.4.13** (L637, L263–267, L1022)
- `<span tabindex="0">` with a `click` listener does nothing on Enter or Space, so it has no keyboard toggle. It has no role, and `role="tooltip"` is not connected through `aria-describedby`.
- 1.4.13: the tip can't be dismissed with Escape, and it isn't hoverable because of `pointer-events: none` (L265), so it vanishes when the pointer moves onto it. On touch, the only way to close it is tapping the same span again.
- At 390px the tip is anchored `left: 0` of an inline span that can start mid-line. With `width: min(320px, 80vw)` it runs past the card edge and `.variant { overflow: hidden }` clips it.
- The instruction "Trece cu mouse-ul peste…" excludes touch and keyboard users.
- Fix: `<button type="button" class="bad" aria-expanded="false" aria-describedby="tip1">cota… 19%</button><span class="tip" id="tip1" role="tooltip" hidden>…</span>`. Toggle `hidden` and `aria-expanded` on click, close on Escape and on outside `pointerdown`, and remove `pointer-events: none`. Position the tip with `left: 0; right: 0; width: auto` relative to the `.answer` box, or clamp it in JS. Change the copy to "Atinge sau apasă pe textul roșu…".

**3. Hero B loop: a restart race blanks the answer** (L976–994, L898, L1117)
- `restartLoops()` bumps `heroRun`, but the old run checks `run === heroRun` only in its loop headers. L985–991 (`qEl.textContent = Q; await sleep(700); aBox.hidden = false; aEl.innerHTML = …; await sleep(500); fEl.classList.add('show')`) has no guard.
- Repro: press Motion **Off** while the question is typing. The reduced branch writes the final text, then the stale run overwrites `aEl` with `<span class="w">` spans at `opacity: 0` and never adds `.on`. The answer stays invisible for good.
- Switching On→Off→On quickly gives two live runs writing into the same nodes. The new run then adds `.on` to spans the old run already detached.
- `heroTimer` is shared and never cleared.
- Fix:
  ```js
  let heroAbort;
  async function heroLoop() {
    heroAbort?.abort(); const ac = heroAbort = new AbortController(); const sig = ac.signal;
    const sleep = ms => new Promise((res, rej) => { const t = setTimeout(res, ms); sig.addEventListener('abort', () => { clearTimeout(t); rej(sig.reason); }, { once: true }); });
    try { /* existing body, using this sleep */ } catch (e) { if (!sig.aborted) throw e; }
  }
  ```
- Also pause the loop when it's off-screen, using an IntersectionObserver on `#heroDemo`, and on `document.visibilitychange`.

**4. `aria-live="polite"` on the auto-looping demo** (L529)
- Every 28ms `qEl.innerHTML` changes and every word gets added, forever. Screen readers queue a continuous stream of fragments, which makes the rest of the page unusable while it plays.
- Fix: remove `aria-live`, put `aria-hidden="true"` on `.demo-body`, and add a static `<p class="sr-only">` that gives the question and the answer once. While you're there, `#heroPause` uses `aria-pressed` and also swaps its label (L997). Pick one: keep the label "Pauză" fixed with `aria-pressed`, or swap the label without it.

**5. View Transitions run as a full-page crossfade with the browser's default `ease`** (L1012–1016)
- `startViewTransition` is called once per slot inside `keys.forEach`. The Style card has 2 keys, so the first transition is skipped immediately. With `?state=end`, 4 transitions start in the same tick.
- No `view-transition-name` is set, so each call snapshots the whole page and crossfades the root using the UA default 250ms `ease`, which breaks the motion rules. During the transition the page is a static snapshot, so the hero loop and marquee freeze and clicks are swallowed.
- Fix:
  ```js
  const swapAll = () => keys.forEach(k => { const el = …; el.textContent = SLOTS[k][on ? 1 : 0]; el.classList.toggle('fresh', on); });
  document.startViewTransition && !reduced() ? document.startViewTransition(swapAll) : swapAll();
  ```
  ```css
  .answer .slot[data-k="client"]  { view-transition-name: slot-client; }
  .answer .slot[data-k="me"]      { view-transition-name: slot-me; }
  .answer .slot[data-k="style-a"] { view-transition-name: slot-style-a; }
  .answer .slot[data-k="style-b"] { view-transition-name: slot-style-b; }
  :root { view-transition-name: none; }   /* no root crossfade */
  ::view-transition-group(*) { animation-duration: var(--d-panel); animation-timing-function: var(--ease-standard); }
  ```
  Inline `<span>`s that wrap across lines snapshot badly. Make each slot `display: block` (the `<br>`s already imply that), or animate `.answer` as one unit.

**6. Mobile: the sticky toolbar covers about 40% of the screen** (L59–60)
- At 390px the toolbar wraps to 343px tall (palette ×3 rows, the 2-line font segment, motion and picks), and `position: sticky` keeps it on screen. On an 844px-tall phone that's 41% of the viewport for the whole scroll.
- Fix: `@media (max-width: 640px) { .toolbar { position: static; } }`. Or keep only "My picks" and a "Setări" disclosure sticky. Also put `#swatches` and `.seg` in one horizontal scroll row (`flex-wrap: nowrap; overflow-x: auto; scroll-snap-type: x mandatory`).

**7. Mobile: the agent demo overflows its card and gets clipped** (L271, L279, L294)
- `.agent-grid` collapses to `1fr`, which is `minmax(auto, 1fr)`. The `.files` grid (`repeat(4, 1fr)`) has a min-content width of 4×"factura_0X" plus gaps, which is wider than the 310px column. Both panels extend past the stage padding and get clipped by `.variant { overflow: hidden }`, so the "Plătit" column and the right edge of the plan panel are cut off.
- Fix: `.agent-grid { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); }`, then `@media (max-width: 720px) { .agent-grid { grid-template-columns: minmax(0, 1fr); } }`. Change `.files` to `repeat(auto-fill, minmax(88px, 1fr))` and wrap `.sheet` in `overflow-x: auto`.

**8. WCAG AA failures** (see the table below)
- The focus ring inside `.band` fails 3:1 in 5 of 6 palettes. L51 uses `var(--accent)` on `var(--band)`, and P6 is only 1.88:1. Fix: `.band :focus-visible, .sticky-bar :focus-visible { outline-color: var(--band-accent); }`. That gives at least 6.6:1 in every palette.
- `.phase` (`--accent-2` as 15px text, L336) fails in P2 (4.05) and P3 (4.38). Fix: P2 `--accent-2: #9A5414` (5.40), P3 `--accent-2: #8A5E00` (5.28). Or use `color: var(--text-2)` for `.phase`.
- `.day.live b { opacity: .85 }` (L306) fails in P4 (4.35 at 13px). Remove the opacity and use `font-weight: 600` for hierarchy.

**9. Touch targets below the client's 44px rule (in the design itself)**
- `.nav-a .btn` and `.nav-b .btn` have `min-height: 40px` (L165, L168).
- The `.icon-btn` buttons (Pauză ×2) are 83×30 (L190).
- `.sticky-bar .btn` is 44, which passes.
- Fix: `.icon-btn { min-height: 44px; padding-inline: var(--sp-3); }` and `.nav-a .btn, .nav-b .btn { min-height: 44px; }`.
- Board chrome is under 44 too: `.pick` is 30px, swatches 30, segment buttons 28, `.picks-btn` 36, `.chrome-btn` 38. These pass WCAG 2.5.8 (24px), so I've put them under SHOULD FIX, but the audience is 30–55 and on phones. Use `min-height: 44px` (or a `::before` hit-area at `inset: -7px`).

---

## SHOULD FIX

### Motion rules
| Line | Problem | Fix |
|---|---|---|
| L53–56 | Reduced motion collapses durations but not **delays**. Hero C still waits 1200/1500/2400/3200ms, word-split stagger up to ~720ms, reveal stagger up to 420ms. | Add `animation-delay: 0s !important; transition-delay: 0s !important;` to both the media query and `html.reduce-motion`. |
| L276 | `pulse 1.2s`: 1200ms is not a canonical duration. | `animation: pulse var(--d-hero) var(--ease-standard) infinite alternate;` (800ms) |
| L328 | `transition: transform 120ms`: raw, non-canonical value. | `var(--d-press) var(--ease-standard)`, or drop it and update in rAF. |
| L361 | `sheen 6s`: non-canonical. | Treat it as a deliberate reveal at `calc(var(--d-hero) * 3)` and document the exception, or use `var(--d-hero)` × 1 turn. |
| L413 | `stroke-dashoffset 1600ms`: non-canonical. | `calc(var(--d-hero) * 2)`, documented as a hero exception, or `var(--d-hero)`. |
| L157, 179, 214, 217, 218, 221, 222 | Delays and staggers are ad-hoc ms values (70, 60, 300, 1200, 1500, 2400, 3200). | Add `--stagger: 60ms;` and express the Hero C choreography as multiples of `--d-page`/`--d-panel` so it can be retuned in one place. |
| L103–104 | The drawer uses `standard` easing both ways. | Opening: `--ease-decelerate`. Closing: `--ease-accelerate`. |
| L260 | `.meter-bar i` animates `width`, which forces layout every frame. | `transform: scaleX(var(--m)); transform-origin: left;` and set `--m` from JS. |
| L1088–1091 | Spine fill and lit dots use different reference lines, so the line lags or leads the dots. The `+ (scrollTop/max)*0.2` fudge saturates to 1 about 20% before the end. | One reference line: `const ref = sc.scrollTop + sc.clientHeight*0.6; prog = clamp((ref - spine.offsetTop)/spine.offsetHeight, 0, 1);` and light a dot when `ls.offsetTop < ref`. Throttle with rAF. |
| L1117 | `restartLoops` doesn't listen for OS changes. | `matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', restartLoops)` |
| L219–221 | `.doc .circle` CSS is dead: the HTML has no `.circle`. L269 `.lie-legend i` is dead too, and `border-bottom: 2px wavy` isn't valid anyway. | Delete both. |
| L1036 | The agent runs with `fast = reduced()`, which makes the whole demo instant with no sense of progress. | With reduced motion, keep the step timing and only remove the movement (the opacity/translate transitions). |

### Spacing (raw px / tokens mixed with px)
- L68 `margin-left: -6px` → `calc(-1 * var(--sp-1))`
- L70 `.seg padding: 2px` → `var(--sp-1)`, or `2px` documented as a hairline exception
- L188 `gap: 6px` → `var(--sp-2)`
- L202 `margin-left: 2px` → `var(--sp-1)`
- L211–212 `left/right: -2px` → `calc(-1 * var(--sp-1))`
- L265 `top: calc(100% + 8px)` → `calc(100% + var(--sp-2))`
- L323 `padding: 0 var(--sp-10) var(--sp-5) 72px` mixes a raw 72px with tokens → `padding-left: calc(56px + var(--sp-4))`, or better a `--acc-indent` token
- L327–328 `left: 23px; top: 8px; bottom: 8px` → `left: calc(var(--sp-6) - 1px); top: var(--sp-2); bottom: var(--sp-2)`
- L330 `calc(-1 * var(--sp-16) + 12px)` → `+ var(--sp-3)`
- L334 and L378 `padding: 2px var(--sp-*)` → `var(--sp-1) var(--sp-*)`
- L351 and L367 `margin-top: 3px` → `var(--sp-1)`, or align with `align-items: first baseline`
- L144 `inset: 7px 7px 7px 13px` → `inset: var(--sp-2) var(--sp-2) var(--sp-2) var(--sp-3)`
- Inline L550–551 `right: -8px; top: 40px; left: 40px; bottom: 8px` → tokens, or better, anchor each note to its `.err` (see Hero C below)
- L194 uses a spacing token for a radius (`border-bottom-right-radius: var(--sp-1)`) → add `--r-xs: 4px`

### Typography
- Headings ≥20px without `clamp()`: `.board-intro h2 { font-size: 28px }` (L78) → `clamp(24px, 2.4vw, 28px)`, and `.group-head h3 { 20px }` (L85) → `clamp(18px, 1.6vw, 20px)`.
- `text-wrap: pretty` is only on `.board-intro p` and `.lede`. Add it globally: `p, li, blockquote, .tip, .msg { text-wrap: pretty; }`. Add `text-wrap: balance` to `.group-head h3, .board-intro h2, .acc-trigger .t, .lesson h4, .prof-card b`.
- Digits without `tabular-nums`: `.facts` ("februarie 2027", "20"), `.day` ("19:00–20:30"), `.files span`, `.incl` ("10 sesiuni… 90 de minute"), `.lie p` ("19%"), `.doc p`, `.meter`. Simplest fix: `.stage { font-variant-numeric: tabular-nums; }`, then opt prose back out if you want proportional figures there.
- L210 and L384 hard-code `font-variation-settings: "opsz" 14/24`. That overrides `font-optical-sizing: auto` and the Fraunces `SOFT` axis from `--display-settings`. Remove them and let auto sizing work.
- A third family in the design: `.note` uses `"Segoe Print", "Bradley Hand", cursive` (L215). It renders differently on every OS (on Android the generic `cursive` fallback is often comic-like). Either accept it as a documented exception and self-host one handwriting face, or draw the two notes as SVG paths like the signature.
- Small text for a 30–55 audience: `.lesson .dot` is 11px (L330), `.files span` 12px (L280), and `.variant-name small` inherits about 11.7px. Make 13px the floor.
- The page loads all 6 families (L9) for the 3 pairings. That's fine for a board, but the production build must load one pair.

### Layout primitives
`.stack` and `.cluster` exist (L115–116), but at least 20 components re-declare the same flex patterns. Stack: `.btn-demo, .step, .prof-card, .track, .track ul, .incl, .quote, .ask, .pcard, .page-mock, .demo-body`. Cluster: `.facts, .ctx-cards, .lie-legend, .agent-actions, .week-legend, .tool-group, .drawer-foot, .group-head, .doc-title, .meter, .who`. Fix: add `stack`/`cluster` classes in the markup with `--gap`, or alias them in one rule: `:is(.btn-demo,.step,…){display:flex;flex-direction:column;gap:var(--gap,var(--sp-4))}`.
- `.lab-head > div` has no gap, so the h3 and p touch (visible in every Lab card). Use `<div class="stack" style="--gap: var(--sp-2)">`. `.lab-head` is also `space-between` with a single child, so remove the flex.

### Responsive (true 390px render, plus desktop)
1. **Media queries are viewport-based, but half the variants sit in 2-column grids.** At 1440, FAQ B (`.faq-b 300px 1fr`) leaves the questions about 175px wide, with 3–4-line questions (desk_p3_07). Fix: `.stage { container-type: inline-size; }` and switch `.faq-b`, `.hero-a`, `.hero-c`, `.founders-a`, `.price-a`, `.steps` and `.week` with `@container (max-width: …)` instead of `@media`.
2. Nav B: logo "AI la / lucru" and CTA "Vezi / cursul" each wrap to 2 lines. Fix: `.logo, .btn { white-space: nowrap; }` and `@media (max-width: 480px) { .nav-b .logo { font-size: 18px } .nav-b .btn { padding-inline: var(--sp-4) } }`.
3. Font segment buttons wrap to 2 lines ("Fraunces + / Onest"). Use a scroll row (see blocker 6) or shorter labels ("Fraunces", "Newsreader", "Bricolage").
4. Price: "2.990 lei TVA / inclus" splits across lines, in Pricing A and B and in "+ TVA, pe / loc". Fix: `.price small { white-space: nowrap; display: inline-block; }`.
5. Pricing B: the ghost CTA "Cere oferta pentru / firmă" becomes a 2-line pill. Use `white-space: nowrap` with `padding-inline: var(--sp-4)`, or shorten to "Ofertă pentru firmă".
6. Closing B: `.sticky-bar` wraps into a 130px-tall blob with `border-radius: 999px`, and the text runs into the curve. Fix: `@media (max-width: 640px) { .sticky-bar { border-radius: var(--r-l); padding: var(--sp-3) var(--sp-4); } .sticky-bar .btn { width: 100%; } }`.
7. Marquee: `.mq` is 320px wide in a 300px viewport, so the only visible card is clipped on both sides, and the 8% edge mask fades the first letters. Fix: `.mq { width: min(320px, 78vw); }` and use a fixed `mask-image: linear-gradient(90deg, transparent, #000 var(--sp-6), #000 calc(100% - var(--sp-6)), transparent)`.
8. Curriculum A: the panel text has a 72px left plus 40px right indent, leaving about 190px for text. Fix: `@media (max-width: 640px) { .acc-trigger { grid-template-columns: 40px 1fr 24px; } .acc-panel p { padding: 0 0 var(--sp-5) 0; } }`.
9. Curriculum B is a nested scroller on mobile. It traps page scrolling, there's no hint that it scrolls (text is cut mid-line), and on desktop it leaves about 460px of empty card under it (desk_p3_04). Fix: drop `max-height` under 640px and drive the line from page scroll with `animation-timeline: view()` plus the JS fallback. Add a bottom fade (`mask-image`) and "Derulează ↓". On desktop, set `.variants.cols-2 > .variant { align-self: start }` or match the heights. It also needs `tabindex="0" role="region" aria-label="Programa, derulează"`, because Safari doesn't make scrollers keyboard-focusable.
10. Hero C on mobile: the notes become static and stack under the paragraph, cut off from the struck words, so the meaning is lost. On desktop, `.n1` is hard-coded at `top: 40px; right: -8px` and sits near the title rather than "19%", and it misaligns differently for each font pairing. Fix: make `.err { position: relative }` and put each note inside its `.err` as `position: absolute; bottom: 100%; left: 0`. That anchors it at every width and font.
11. Hero A and Founders B: `.photo-note` wraps to 2 lines and covers the initials (16/10 portraits at 390). Use `white-space: nowrap; max-width: calc(100% - var(--sp-6)); overflow: hidden; text-overflow: ellipsis`, or shorten the text.
12. Hero B: the demo-bar label "Exemplu: un birou de / avocatură" wraps. Hide `.demo-dots` under 480px or shorten the label.
13. Format B: 7 days in 2 columns leaves an orphan "Miercuri". Under 480px use a 1-column list with the day on the left (`grid-template-columns: 1fr` with `.day { flex-direction: row }`).

### Accessibility and semantics
- **Language:** the board chrome is English but `<html lang="ro">`, so screen readers read "Pick", "Palette" and the intro with Romanian phonetics. Use `<html lang="en">` and add `lang="ro"` on every `.stage` and in the palette note where needed.
- **Pick buttons:** 26 buttons all named "Pick". Use `b.setAttribute('aria-label', 'Pick ' + v.dataset.name)`. Don't swap the text to "Picked" while also toggling `aria-pressed` (double state). Keep the text and the heart fill.
- **No status announcements** for pick count, Copy ("Copied"), Clear, or the agent result. Add `<p class="sr-only" role="status" id="boardStatus"></p>` and write "Adăugat la alegeri (3)", "Copied to clipboard", "2 nepotriviri găsite".
- **Agent:** `goBtn.disabled = true` (L1035) drops keyboard focus to `<body>`. Use `aria-disabled="true"` and ignore clicks instead. Before the run, `.agent-result` is `opacity: 0` but still read aloud. Use `hidden` until it shows. The `!` flag (L1041) needs `<span class="sr-only">nepotrivire</span>`.
- **Accordions:** collapsed panels are `0fr` with overflow hidden, but their text stays in the accessibility tree and is read while collapsed. Add `inert` to the panel when closed, or `.acc-panel > div { visibility: hidden; transition: visibility 0s var(--d-panel); } .open .acc-panel > div { visibility: visible; transition-delay: 0s; }`. Also remove `role="region"` (20 unnamed regions), or give each one `aria-labelledby` pointing at its trigger id. Generate the id prefix once per container, outside the `forEach` (L1067).
- **Split headline** (L952–956): `aria-label` on an `<h2>` whose children are all `aria-hidden` is inconsistent across VoiceOver and NVDA, and some read an empty heading. Use `<span class="sr-only">full text</span>` plus an `aria-hidden="true"` wrapper around the word spans.
- **Hero C:** the struck "19%" and "15 martie" are only a CSS `::after` line, so screen readers hear the wrong facts as fact. Wrap them in `<del>` and the notes in `<ins>`, or add sr-only text "(greșit: corect 21%)".
- **Heading outline:** board `h3` group headings contain mock `h2` heroes, so the outline jumps h1→h2→h3→h2→h4. Give each `.variant` `role="region" aria-labelledby` pointing at its `.variant-name`, so screen-reader users can navigate by variant.
- `href="#"` on 6 mock CTAs (L775, 786, 789, 833, 850, 859) jumps to the top of the board. Use `href="#g-price"`, or `<button type="button">` in the mock.
- The Motion group (L442) has no `role="group" aria-label="Motion"`. The single-choice chips and cards (`.pick-group`) should be `role="radiogroup"` with `role="radio" aria-checked`, or at least labelled groups.
- `.chrome-line` borders (#D6D6D2 on #FFF, 1.46:1) are the only boundary of unpressed swatches and segments. The text labels make them identifiable, so this is OK under 1.4.11, but the pressed state relies on a 1px inset ring. Make it 2px.
- The focus ring for board chrome uses the palette `--accent` (L51), even though the chrome is meant to be "never palette-driven". Use `.toolbar :focus-visible, .variant-head :focus-visible, .drawer :focus-visible { outline-color: var(--chrome-accent); }`.

### JS robustness and browsers
- **Unvalidated state:** `?p=9`, `?f=4` or a stale `localStorage` (a palette id or pick entry that no longer exists) makes `PALETTES.find(...)` return `undefined`. `apply()` then throws at L907/L933, so `heroLoop()` never starts (L1118), and Copy throws at L945. Fix: `if (!PALETTES.some(p => p.id === state.palette)) state.palette = '3'; if (!FONTS[state.font]) state.font = '1'; if (!Array.isArray(state.picks)) state.picks = []; state.picks = state.picks.filter(x => PALETTES.some(p => p.id === x.palette) && FONTS[x.font]);`.
- **Picks rendered with `innerHTML`** from `localStorage` (L933) is a self-XSS sink. Use `textContent` for `x.name`.
- **Copy fallback** (L947) ignores the return value of `execCommand('copy')`, so it shows "Copied" even when the copy failed. The `<textarea>` isn't `readonly` or positioned off-screen, so on iOS it scrolls the page and opens the keyboard. Fix: `ta.setAttribute('readonly',''); ta.style.cssText='position:fixed;opacity:0;inset:0 auto auto 0'; const ok = document.execCommand('copy'); btn.textContent = ok ? 'Copied' : 'Select and copy manually';`. If it fails, show the text in a `<textarea>` inside the drawer. Disable Copy when the list is empty. Use `e.currentTarget`, not `e.target`.
- **Clear all** has no confirm or undo. Add a 5s "Undo".
- **Reveal without IntersectionObserver or when printing:** `.js .reveal` and `.js .split .word` stay at `opacity: 0` (L156, L178). Add `@media print { .js .reveal, .js .split .word, .sheet tbody tr { opacity: 1 !important; transform: none !important; } }` and `if (!('IntersectionObserver' in window)) document.querySelectorAll('.reveal,[data-split]').forEach(e => e.classList.add('is-in'))`.
- **Safari ≤17:** `backdrop-filter` (L59, L167) needs `-webkit-backdrop-filter`. `text-wrap: pretty` is ignored in Firefox (fine, progressive). View Transitions need Firefox 144+, and the fallback exists. `@property --angle` needs Firefox 128+; without it there's no sheen, which degrades fine.
- **Palette 5 swatch mismatch:** `PALETTES[4].dots` shows `#0F1C24` (petrol) as the second dot, but the actual `--accent` is `#8A5A12` (brass/brown). The swatch misrepresents the palette the client picks. Use `['#F7F3EC', '#8A5A12', '#0F1C24']`.
- **Highlight never clears:** `.slot.fresh` stays highlighted while a card is active, so with 3 cards on the whole answer is highlighted (end_p3_02) and "what changed" is lost. Remove `.fresh` after `var(--d-hero)` × 2 (`setTimeout(() => el.classList.remove('fresh'), 1600)`), so it fades through the existing 500ms transition.

---

## Contrast table: failures and borderline cases only

Computed with sRGB `color-mix` compositing over the real surfaces. Ratios are WCAG 2.x. Body text, text-2, accent-as-text, on-accent, band text, band CTA, tooltip (bg on text), error and pen all pass in every palette. The lowest passing values are: accent on bg 5.35 (P4/P5), on-accent on accent 5.58 (P4), text-2 on surface 5.73 (P5), band-text-2 on price card 6.83 (P6), band-on on band-accent 6.78 (P1), error on card 6.54.

| Palette | Pair (where) | Ratio | Need | Status | Fix |
|---|---|---|---|---|---|
| P1 Ink & terracotta | focus ring `--accent` vs `--band` (Pricing A, sticky bar) | 2.97 | 3.0 | FAIL | `.band :focus-visible { outline-color: var(--band-accent) }` (6.57) |
| P1 | `.badge` accent on accent 12% / card, 13px | 4.89 | 4.5 | borderline | OK, or use weight 700 |
| P1 | `.day.live b` on-accent at 85% on accent, 13px | 4.68 | 4.5 | borderline | drop the `opacity` |
| P2 Voroneț blue | `.phase` accent-2 `#B8641A` on bg, 15px | 4.05 | 4.5 | FAIL | `--accent-2: #9A5414` (5.40) |
| P2 | focus ring vs band | 2.17 | 3.0 | FAIL | band-accent ring (7.22) |
| P3 Sage & mint | `.phase` accent-2 `#9A6A00` on bg | 4.38 | 4.5 | FAIL | `--accent-2: #8A5E00` (5.28) |
| P3 | focus ring vs band | 2.68 | 3.0 | FAIL | band-accent ring (8.07) |
| P3 | `.day.live b` at 85% | 4.91 | 4.5 | borderline | drop the opacity |
| P4 Raspberry | `.day.live b` at 85% on `#C8195F`, 13px | 4.35 | 4.5 | FAIL | drop the opacity (5.58) |
| P4 | `.badge` accent on tint | 4.57 | 4.5 | borderline | `color: color-mix(in srgb, var(--accent) 85%, #000)` |
| P4 | focus ring vs band | 3.30 | 3.0 | borderline | band-accent ring (7.07) |
| P5 Petrol & brass | focus ring vs band | 2.93 | 3.0 | FAIL | band-accent ring (9.13) |
| P5 | `.badge` / `.day.live b` | 4.99 / 4.77 | 4.5 | borderline | as above |
| P6 Notebook & marker | focus ring `#2340B8` vs `#1A2238` | 1.88 | 3.0 | FAIL | band-accent ring (6.66) |
| Chrome | `.chrome-line` boundary of unpressed controls | 1.46 | 3.0 (1.4.11) | borderline* | *the text label identifies the control; make the pressed ring 2px |
