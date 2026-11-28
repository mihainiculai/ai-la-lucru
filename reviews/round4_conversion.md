# Round 4: conversion and UX-flow re-score

Inputs: reviews/round3_changes.md, shots/review4/, and a fresh read of index.html and the funnel pages. I did not run headless Edge.

As before, I did not score down the owner decisions or the pending owner data.

## Overall: 9 / 10 (R1 6.5, R2 7.5, R3 8.5)

Both round-3 blockers are fixed, and I checked each in the code and the screenshots.

1. **The capture links now read correctly.** Both open with "Primește gratuit planul pentru meseria ta" (index.html lines 846 and 869). screen_phone_pret.png and screen_phone_final.png read cleanly.
2. **Click and lead events have the right names.**
   - Only links to inscriere.html log `cta_enroll`; everything else logs `cta_click` (line 1338).
   - Leads carry `source: lab | pret | closing` through `planSource` (lines 1146–1148 and 1176).

I found no regressions:
- Every phone section I checked still fits at 390×844.
- The compact type scale stays readable on phone: body text about 15–16px, fine print about 13px.
- The plan page task titles now take the full row (phone_plan_00.png).
- The price lede states the refund plainly without "fără risc".

| Criterion | R3 | R4 |
|---|---|---|
| Clarity of the offer in 5 seconds | 8.5 | 9 |
| Trust (pending owner data excluded) | 8 | 8.5 |
| Lead-capture flow | 8.5 | 9 |
| Checkout friction | 8.5 | 9 |
| CTA hierarchy and consistency | 8.5 | 9 |
| Objection handling | 8.5 | 9 |
| Mobile journey | 8.5 | 9 |

Trust stays at 8.5 only because the faces and company identifiers are still pending owner data. Nothing within our control is holding it back.

## Remaining blockers for 9 within our control

None.

## Before paid traffic (not blockers; owner-side or operational)

- **Owner data.** Fill in the portraits, Ștefan's surname, LinkedIn links, company identifiers, the processor, the legal pages and the WhatsApp and Cal.com links. Those are the last trust points.
- **Analytics.** Wire `cta_enroll`, `lead` (with `source` and `marketing`), `checkout_email` and `purchase` to GA4, Meta Pixel and Meta CAPI. Track the share of leads who opt in to emails from day one.
- **Landing after close.** Before cohort 2 traffic, give index.html a closed or waitlist state after 31 January. Checkout and firma already block purchases.
- **Marketing lab button.** The phone label still wraps to two lines ("…pentru oameni de marketing"). This is cosmetic.
