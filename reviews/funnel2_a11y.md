# Funnel review 2: accessibility (WCAG 2.2 AA)

**Score: 7.5 / 10.** Round 1 was 8.

All the round-1 blockers are fixed. Score is lower because round 1 introduced two new AA failures. Fix both and the funnel is a 9.

## What I re-checked in Chromium

| Round-1 item | Status | How I checked |
|---|---|---|
| firma: live region on the preview | **Fixed.** `#mailBody` is no longer live. `#mailState` has `role="status"` and changed once over 3 keystrokes. | MutationObserver |
| Bottom bar clipping at 320 px | **Fixed.** The span ends at 136 px and the button starts at 148 px; nothing overflows. | Measured at 320 × 640 |
| plan: duplicate names | **Fixed.** 11 buttons and summaries, 0 duplicates ("Copiază textul pentru sarcina N", "Textul pentru AI, sarcina N"). The visible label starts each name, so 2.5.3 passes. | Read every accessible name |
| inscriere: error count | **Fixed.** "7 câmpuri trebuie corectate." Focus goes to the first error. The CUI error is no longer a live region. | Submitted the empty form |
| inscriere: empty `aside` on phones | **Fixed.** `hidden` below 900 px. | DOM check |
| firma: optional participant field | **Fixed.** Marked "(opțional)". | Read the label |
| New: rate note | **OK.** Plain text just above the pay button and updated on change. It doesn't need a live region because the button label changes too. | Switched payment plans |
| New: firma share button | **OK.** Shown only when the device has a touch screen and `navigator.share` exists; it has a real name. | Read the markup |
| New: confirmation bank card | **OK.** Uses `<dl>` with dt/dd under an `h2`. The `dt` passes 7:1 and the card has no overflow at 320 px. | Contrast and reflow check |
| New: early-start checkbox | **Partly.** Details in nits A and B. | `?azi=2027-01-25` |

## Criteria scores

| Criterion | Score |
|---|---|
| Contrast | 9.5 |
| Keyboard and focus | 7 (new focus on an invisible element) |
| Names and roles | 9 |
| Status messages | 9 |
| Reflow | 6 (plan task cards on every phone) |
| Motion | 9.5 |

## Remaining blockers for 9

### 1. BLOCKER (1.4.10 Reflow): plan.html, `.lesson-tag`: task cards run off the screen on every phone

The tags now carry lesson titles, for example "La curs: lecția 3, Experiența ta, transformată în rețete", about 353 px wide. With `white-space: nowrap` they set the minimum width of the `.tasks` grid track at 392 px. Each `.task` card therefore ends at x = 413 whatever the screen width, so every phone up to 430 px is affected. `body { overflow-x: clip }` then cuts the right side of every card.

I saw it at 375 px: the ends of lines like "…nu apar[e în SPV]" and the right edge of the card are cut off. It happens on all five plans.

**Fix (plan.html `<style>`):**
```css
.lesson-tag { white-space: normal; }
.tasks { grid-template-columns: minmax(0, 1fr); }
@media (min-width: 900px) { .tasks { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
```
With `white-space: normal` alone, cards end at 355 px at a 375 px width. The `minmax(0, …)` rules guard against the next long string.

### 2. BLOCKER (2.4.7 Focus Visible, and 2.4.3): index.html: invisible "Vezi prețul" in the nav stays focusable

When the bottom bar shows on a phone, `.nav.bar-on .nav-inner > .btn { opacity: 0; pointer-events: none; }` hides the button, but it is still in the tab order and the accessibility tree. I focused it while the bar was showing: opacity was 0 and `inert` was false. Keyboard and switch users land on an invisible control, and screen readers announce a button nobody can see.

**Fix (index.html `onScroll()`):**
```js
const navBtn = $('.nav-inner > .btn');
const hideNavBtn = show && innerWidth < 900;
if (hideNavBtn && navBtn === document.activeElement) $('#pret').focus({ preventScroll: true });
navBtn.inert = hideNavBtn;
nav.classList.toggle('bar-on', hideNavBtn);
```

## Nits (not blocking 9)

- **A. inscriere, early start: the requirement isn't stated up front.** Within 15 days the checkbox is required, but it has no `required` and gets no `aria-invalid`. The same is true of `#terms`.
  - Fix in `syncLegal()`: `$('#early').required = earlyRequired();`
  - In `validate()`: set `aria-invalid` on `#early` and on `#terms` according to whether each one failed.
- **B. inscriere: the terms error sits under the wrong checkbox.** `#terms-err` is rendered after the early-start box, so on screen it reads as that box's error. Move `<span class="err" id="terms-err">` directly after `#terms-links`.
- **C. inscriere: a repeated error count isn't re-announced.** If the count is the same on a second failed submit, `#formStatus` text doesn't change, so it stays silent. Clear the text first, then set it in `requestAnimationFrame`.
- **D. funnel.js `toast()`: still unchanged.** Identical messages may stay silent and the timeout is a fixed 2.6 s. Same fix as round 1 #10.
- **E. confirmare: number spans not hidden.** `.next .n` spans still need `aria-hidden="true"`, and `#gcal` still needs the "(se deschide într-o filă nouă)" text.
- **F. plan: a button inside the welcome status.** `#welcome` has `role="status"` and now contains a button. Drop the role, since the banner is static content at the top of the page.
