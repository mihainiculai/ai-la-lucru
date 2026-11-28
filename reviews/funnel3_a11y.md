# Funnel review 3: accessibility (WCAG 2.2 AA)

**Score: 8.5 / 10.** Round 2 was 7.5.

One blocker is left, and it needs one line of CSS. With it fixed, the funnel is a 9.

## What I re-checked in Chromium

| Item | Result |
|---|---|
| Nav "Vezi prețul" while the bottom bar shows | **Fixed.** `inert === true` while `.bar-on` is set, so it leaves the tab order and the accessibility tree. Focus is rescued to `#pret`. |
| Dialog focus on open | **OK.** With real clicks and keys: focus lands on `#planDlgTitle`, which has `tabindex="-1"`. A screen reader reads the heading. Tab goes on to the job chips, Escape closes the dialog, and focus returns to `#planOpen2`. |
| plan task index (5 links to `#sarcina-N`) | **OK.** The link names are unique, and no names repeat across the page's buttons and summaries. |
| Reflow at 320 px: inscriere (`?azi`, rates), firma, confirmare | **OK.** No element extends past the viewport. |
| Reflow: plan.html | **Not fixed.** See below. |

## Remaining blocker for 9

### plan.html line 28: `.lesson-tag` still says `nowrap`

The round-2 change added `white-space: normal;`, but the same rule still ends with `white-space: nowrap;`, and the later declaration wins. I checked the computed style: it is `nowrap`. The tag "La curs, lecția 6: Sarcini care pornesc singure" therefore stays 301 px wide at its narrowest. That widens the card's inner grid track to 300.7 px:

- **At 320 px:** card content runs to x = 341, so 21 px is clipped by `body { overflow-x: clip }`. This fails 1.4.10, on all plans.
- **At 375 px:** text runs 21 px into the card's right padding and touches the card edge.

The outer `.tasks` fix (`minmax(0, 1fr)`) is in place, but it can't help because the overflow happens inside `.task`.

**Fix:** delete the trailing `white-space: nowrap;` from the `.lesson-tag` rule on line 28. As a guard against the next long string, also add:
```css
.task { grid-template-columns: minmax(0, 1fr); }
```

## Still open from round 2 (nits, not blocking 9)

- `#terms-err` still comes after the early-start box. Move it right after `#terms-links`.
- `#early` needs `required` when `earlyRequired()` is true, and `#early` and `#terms` need `aria-invalid` when they fail.
- `toast()` in funnel.js:
  - clear the text before setting it, so a repeated message is announced again;
  - scale the 2.6 s timeout to the message length.
- confirmare: `.next .n` spans need `aria-hidden="true"`, and `#gcal` needs the "(se deschide într-o filă nouă)" text.
