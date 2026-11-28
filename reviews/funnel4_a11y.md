# Funnel review 4: accessibility (WCAG 2.2 AA)

**Score: 9 / 10.** Round 3 was 8.5.

No AA failures and no blockers are left.

## What I re-checked in Chromium

- **plan.html, all 5 jobs, at 320 px and 375 px** (with `&nou=1` and every `details` element open):
  - `.lesson-tag` now computes to `white-space: normal`.
  - At 320 px, card content ends at x = 265 inside a card that ends at x = 285. At 375 px, the figures are 320 and 340.
  - No element extends past the viewport.
  - 1.4.10 passes.
- **index.html, inscriere.html (`?azi=2027-01-25&plan=rate&factura=firma`), firma.html and confirmare.html at 320 px:** no overflow.
- **Earlier fixes**, verified in round 3 and not touched since: the nav button is inert while the bar shows; on open, focus lands on the dialog title and returns to the opener on close; the firma status counter; the checkout error-count status; unique names on the plan buttons and summaries.

## Nits that would take it to 9.5 (not blocking)

- inscriere: move `#terms-err` right after `#terms-links`.
- inscriere: `#early` needs `required` when `earlyRequired()` is true, and `#early` and `#terms` need `aria-invalid` when they fail.
- funnel.js `toast()`:
  - clear the text before setting it, so a repeated message is announced again;
  - scale the 2.6 s timeout to the message length.
- confirmare: `.next .n` spans need `aria-hidden="true"`, and `#gcal` needs the "(se deschide într-o filă nouă)" text.
