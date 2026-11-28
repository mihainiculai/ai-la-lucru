# P2 engineering review: index.html (landing page, round 2, 964 lines)

**SCORE: 8/10** (up from 7). This is a production-quality prototype with **no blockers left**. All three round-1 blockers are fixed, and the follow-up changes are solid:
- the picker is now plain buttons with `aria-pressed`;
- curriculum tabs are 44px, have Home/End and `aria-controls`, and sit in a 2×2 grid on phones;
- inactive carousel slides are `inert`, and the sticky bar uses `inert`;
- the headline words only move, so LCP is no longer delayed;
- the second font is gone (2 families);
- stepper states are announced through sr-only text;
- non-breaking spaces are in the source, and glue re-runs after dynamic renders.

What's left is polish plus one contrast failure that only shows up in Firefox.

How I checked:
- Read the full source.
- Reviewed all 13 phone and 13 desktop shots.
- Re-measured every section in headless Edge at 390×844, 390×664 and 1440×900, in every demo state, against the *real* nav and bar heights.
- Recomputed contrast for the new pairs.

---

## Round-1 blockers: status

| # | Round-1 blocker | Status |
|---|---|---|
| B1 | Carousel opens on the wrong slide (the async View Transition update) and focus is lost | **Fixed.** `swapView` returns `updateCallbackDone`. `goTo(first)` runs inside the update and again on the next frame, then the tab is focused and `#demo` scrolled into view. "Schimbă meseria" puts focus back on the pressed option. The slide observer is suppressed during programmatic scrolls, `goTo` is measured from slide 0, and the track is clipped by `.track-clip`. |
| B2 | "One screen" measured against the wrong area | **Fixed.** The bar now shows only over `[data-bar]` sections (pentru-cine, echipa, parere), decided by a mid-viewport test. My measurement at 390×844 with the real nav (64) and bar (78 + 8 gap = 86): demo **711/764** (context, the tallest slide), 640 (mistake), 591 (agent), 540 (agent finished); pentru-cine 609/694; echipa 576/694; parere 348/694; everything else fits under 780. Desktop: largest section 649/836. Every phone shot shows the demo content clear of the bar. |
| B3 | Invisible skip link; focus can hide under the bar | **Fixed.** `.skip` slides in on focus. `scroll-padding-bottom: calc(var(--bar-h) + var(--sp-6))`. |

---

## BLOCKERS

None.

---

## SHOULD FIX

1. **The placeholder fails contrast in Firefox** (L189).
   - `::placeholder { color: var(--text-2) }` is right, but Firefox's default stylesheet also applies `opacity: 0.54` to placeholders. That brings it to **2.47:1**.
   - Fix: `.other-row input::placeholder { color: var(--text-2); opacity: 1; }` gives 7.12.
2. **The context-demo View Transition breaks if the page scrolls during it** (L820; shots desk_04, desk_05, desk_06).
   - Every context-card click starts a document-wide transition that captures `nav`, `bar`, `letter` and the four `slot-*` elements.
   - If the page scrolls during those 320ms, the overlay shows the *captured* geometry over the live page. The desktop shots taken this way show:
     - **two navs at once**: the full-width bar captured at the top plus the floating pill;
     - **a fragment of the letter outside the carousel's clipping** at the far left of desk_05;
     - overlapping text near "Cum arată o săptămână" in desk_06.
   - The screenshot tool causes this (it clicks and then scrolls). A real user triggers the same thing by tapping a context card and then flicking the page.
   - Fix: don't use a *document* transition for this small in-card change. Crossfade the changed slot text (opacity at `--d-hover`), and animate the letter's height with a `grid-template-rows` or ResizeObserver height transition at `--d-panel`. Keep `startViewTransition` for the picker-to-carousel swap only. If you keep it, at least skip it when `!isFullyInView(letter)` and while a scroll is in progress.
3. **The step swap morphs the inner parts separately** (L174, L219, L532–535).
   - During picker → carousel, `demo-body` morphs. But `.letter` and the `slot-*` paragraphs have their own names, so they're captured as separate groups. They fade in at their final positions while the container around them is still growing.
   - Fix: turn off the inner names for that swap. Move the slot names from inline `style` attributes into CSS, then use `html.vt-step .letter, html.vt-step .slot { view-transition-name: none; }`, adding the class just before `startViewTransition` and removing it on `finished`.
4. **The 700ms observer suppression can be shorter than a smooth scroll** (L771). A two-slide jump on desktop (about 2400px) can take longer than 700ms, and the tab flicker comes back. Clear the flag on `scrollend`, keeping the timeout only as a fallback for Safari, which doesn't fire `scrollend`.
5. **The one-screen rule only holds for the full 844px.** At 390×664 (Safari with its toolbar showing on that phone) these sections overflow:

   | Section | Height | Visible (664 − 64) |
   |---|---|---|
   | demo (context slide) | 711 | 600 |
   | demo (mistake slide) | 640 | 600 |
   | cum | 630 | 600 |
   | program | 746 | 600 |
   | pret | 739 | 600 |

   The client's rule is 844, so this passes. If the intent is "no scrolling inside a section on a real phone", the target should be about 750 (Safari with the toolbar collapsed), and `program` and `pret` would need trimming. Also, `tools/measure.html` hard-codes `bar = 80` while the real bar takes 86px (78px bar + 8px gap). It still passes, but read the values from the page (`bar.offsetHeight + gap`, `nav.getBoundingClientRect().bottom`) so it can't drift.
6. **Sticky bar small issues** (L681, L726).
   - If the bar's link has focus when `inert` turns on (the user tabbed to it, then scrolled), focus drops to `<body>`. Check `if (!show && bar.contains(document.activeElement)) document.querySelector('#pret').focus()`, or simply don't hide it while it has focus.
   - The bar comes after the footer in the DOM, so keyboard users reach it last. Consider placing it right after `</main>`.
7. **The "Altceva" text is collected and then thrown away** (L793). `goOther` ignores `otherInput.value`. Either use it (in the title, with the plural problem handled, or for analytics) or drop the input and let "Altceva" continue straight away. Asking someone to type something that has no effect undermines trust.
8. **Leftover raw spacing values:**
   - `.ctx { gap: 2px }` on phones (L276), which is off the 4px grid. Use `var(--sp-1)`.
   - `margin-top: 2px` (L180, L230), `text-underline-offset: 3px` (L173), `vertical-align: -1px` / `border-radius: 3px` (L293).
   - `.bad { border-radius: var(--sp-1) }` uses a spacing token as a radius. Add `--r-xs: 4px`.
9. **Type:**
   - `.demo-head h2` is a fixed 20px/18px heading without `clamp()`. Use `clamp(18px, 1.6vw, 20px)`.
   - `.week-notes` "19:00" lacks `tabular-nums`.
   - The dynamic `#whyText` isn't glued, so "AI-ul" can break at the hyphen. Call `glue(whyText)` in `showWhy`.
10. **Remove the test hooks** (L953–960) before going live. They're harmless now, but they bypass the real flow.

---

## Contrast: failures and borderline only

All text pairs pass:
- text-2 on surface: 5.73
- curriculum-tab small text, unselected (85%): 4.87
- curriculum-tab small text, selected: 7.15
- success on card: 5.32
- error on its tint: 5.53
- sticky-bar text: 9.27
- price-card fine print: 7.75
- radio dot (now 55%): 3.90

Focus rings: accent on surface 7.41, band-accent on band 9.13.

| Pair | Ratio | Need | Status | Fix |
|---|---|---|---|---|
| `#otherInput` placeholder in **Firefox** (text-2 at the 0.54 default opacity) | 2.47 | 4.5 | **FAIL** | add `opacity: 1` |
| `.btn.ghost` outline (text 35% on bg), e.g. "Încearcă și tu" in the hero | 2.16 | 3.0 (1.4.11) | borderline* | *the label identifies it; 55% would give about 3.9 |
| `.photo-box` initials (45%) | 2.76 | 3.0 | borderline* | *photo placeholder, `aria-hidden` |
