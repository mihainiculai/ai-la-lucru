# Funnel review 3: conversion and UX flow

What I checked: I read `funnel2_changes.md`, then re-read plan.html, index.html (the dialog), firma.html, confirmare.html and funnel/emails.md, and looked at the shots in `shots/funnel4/`.

Accepted as owner or lawyer items, so not scored down:
- IBAN;
- a numeric team price;
- whether the second instalment is charged automatically;
- the early-start and 14-day wording;
- CECCAR/UNBR hours;
- whether a one-click opt-in link may go to people who didn't tick consent.

## Overall score: 8.8 / 10 (R1 7.0, R2 8.0)

| Criterion | R2 | R3 | Note |
|---|---|---|---|
| Offer clarity | 8.5 | 9.0 | The second-instalment date, "de la plată" and the certificate qualifier are now on the checkout. |
| Direct-buy path | 8.5 | 9.0 | Clean on phones. The choice cards read well. |
| Lead capture | 7.5 | 8.5 | The consent line names the job. Focus and padding are fixed. One copy error, below. |
| Lead-magnet-to-sale bridge | 7.5 | 9.0 | No horizontal scroll any more (`phone_plan_contabil_01.png`). Course strip at the top, solid opt-in button in the welcome box, "La curs" line on each task. |
| Checkout | 8.5 | 9.0 | |
| Company path | 7.5 | 9.0 | A one-seat pro forma now becomes a reservation and goes to confirmare.html with the bank details. |
| Email sequence | 8.0 | 8.5 | Logic is sound. Its cadence contradicts the consent line, below. |

## Remaining fixable blocker for 9

**B1. The consent line understates how often we email** (index.html, the `#leadConsentText` setter, about line 1169)
- The tick now promises "un exemplu nou pe săptămână".
- Sequence A actually sends A1–A8 every two days (days 1–15). Then B adds dated emails, up to two on 31 January.
- Consent given for a weekly cadence and then hit with eight emails in 15 days:
  - is weak consent under GDPR (not properly informed);
  - leads to unsubscribes and spam complaints in the exact weeks that sell, which hurts deliverability for B6/B7.
- Fix: describe the real cadence.
  - Job variant: "Trimite-mi și e-mailurile pentru ${pl}: în primele două săptămâni, câte un exemplu la două zile, apoi programa și data de start."
  - Generic variant: the same text with "despre curs" in place of "pentru ${pl}".
  - Use the same wording in plan.html `#optinBtn` / `#optinDone` if they mention frequency. Today they don't, which is fine.

## Nit (not blocking)

- **confirmare.html still says "3 zile lucrătoare" instead of a date.** P1 promises a date (`data_expirare_rezervare`). Compute it from `order.at` (skip weekends, cap at 31 January) and show it: "Îți păstrăm locul până miercuri, 27 ianuarie".

## What would make this a 9

Fix B1, which is one string in two variants. With that done I'd score the funnel 9 and would put the December test budget on it.
