# Round 3: mobile UX re-score (phone, 390×844)

**Method.** I ran my own headless Edge sessions over CDP with mobile emulation (touch, `pointer: coarse`) against the current files. Each temp profile was removed with `shutil.rmtree`, and 0 `mobrev_*` dirs remain.

**What I measured:**
- section heights;
- the demo across professions and slides, with the chips toggled;
- a 20px-step scroll sweep of the sticky bar;
- checkout Enter handling, by dispatching Enter on the email field;
- the lead sheet: open, close timing, the sticky bar while open, and a hit-test of the grabber.

I also looked at the review3 screenshots.

## Overall: 8.5 / 10

| Criterion | R2 | R3 |
|---|---|---|
| Tap targets and reach | 7.5 | 8.5 |
| One-screen fit (390×844) | 9 | 9 |
| Readability | 8 | 8.5 |
| Forms | 7.5 | 8.5 |
| Navigation and orientation | 8 | 8.5 |
| Interaction quality | 8 | 8.5 |

### Verified fixed
- **Sections:**

  | Section | Height |
  |---|---|
  | hero | 693 |
  | pentru-cine | 676 |
  | demo | 708–741 |
  | cum | 721 |
  | program | 731 |
  | echipa | 632 |
  | pret | 760 |
  | intrebari | 588 |
  | final | 419 |

  All of them fit, with no horizontal overflow.
- **Demo:** the height is identical across the three slides.
- **Sticky bar:** now visible when each bar section is aligned (true for all 3 in my sweep), and hidden while the dialog is open.
- **Checkout:** Enter on email is `preventDefault`-ed and moves focus to name, with 0 errors painted. `enterkeyhint="next"` and `autocapitalize="words"` are on the name and address fields.
- **Sheet exit and keyboard:** the sheet still has `open` 100ms after close and is closed by 600ms, so the exit animation runs. The `visualViewport` lift is present. Consent now sits above submit.

---

## Remaining blocker for a 9

### Swipe-to-close only works on a 4px line. Page: index. Element: `#dlgGrab` (`.dlg-grab`).
- The grabber is a 40×4px `<span>`, and it is the only element with the pointer handlers. The 12px transparent `box-shadow` does not enlarge the hit area. `elementFromPoint` 6px above or below its centre misses it.
- A thumb drag on the sheet's top edge or title, where people actually swipe, does nothing.
- There is no `pointercancel` handler. If iOS steals the gesture, `transform: translateY(…)` stays on the sheet and leaves it stranded mid-drag.
- Snap-back is instant.

**Fix.**
1. Make the drag zone a full-width strip at the top of the sheet:
   ```html
   <div class="dlg-drag" id="dlgGrab" aria-hidden="true"><span class="dlg-grab"></span></div>
   ```
   ```css
   .dlg-drag { position: absolute; inset: 0 56px auto 0; height: 48px; touch-action: none; cursor: grab; display: grid; place-items: start center; padding-top: var(--sp-2); }
   @media (min-width: 600px) { .dlg-drag { display: none; } }
   ```
   The right inset keeps the 44px close button tappable. Remove `margin`, `box-shadow` and `touch-action` from `.dlg-grab`, so it is purely visual.
2. Handle cancel and animate the snap-back:
   ```js
   const reset = () => { y0 = null; dlg.style.transition = 'transform 320ms cubic-bezier(0.34,1.2,0.64,1)'; dlg.style.transform = ''; };
   grab.addEventListener('pointercancel', reset);
   grab.addEventListener('lostpointercapture', () => { if (y0 != null) reset(); });
   // in pointerup: if (dy > 80 || dy / (e.timeStamp - t0) > 0.5) closePlan(); else reset();
   ```
   Record `t0 = e.timeStamp` in `pointerdown`.

---

These do not block a 9:
- `#email` and `#phone` have no `enterkeyhint`, so the key reads "Go"/"return" but moves to the next field. Add `enterkeyhint="next"` for a matching label.
- The week-day columns are 37px wide (100px tall).
- The week cell labels are 11px.
- The "pe firmă" inline link is 59×21px.

Fix the grabber and mobile reaches 9.
