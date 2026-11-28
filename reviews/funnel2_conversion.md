# Funnel review 2: conversion and UX flow

What I checked: I read `funnel1_changes.md`, then re-read index.html (the dialog), plan.html, inscriere.html, confirmare.html, firma.html, funnel/emails.md and the shots in `shots/funnel3/`. I measured plan.html in the browser at 360 px.

Accepted, so not scored down:
- The phone field stays in the dialog (owner decision).
- The items the changes file lists as owner items: IBAN, the lawyer's wording check, a numeric team price, CECCAR/UNBR hours.

## Overall score: 8.0 / 10 (round 1: 7.0)

Most of round 1 landed well:
- the P sequence, and transfer buyers taken out of C;
- early-start consent at checkout;
- the course strip near the top of the plan page;
- the holiday pause and H1;
- checkout links in the late emails;
- a consent-aware A0;
- the dialog fixes;
- the boss email linking to the landing page and naming the teachers.

Three fixable gaps still stand between this and a 9.

| Criterion | R1 | R2 | Note |
|---|---|---|---|
| Offer clarity | 8.5 | 8.5 | Consistent everywhere. The instalment note at the button helps. |
| Direct-buy path | 8.0 | 8.5 | One tap from everywhere. Double taps and the back button are handled. |
| Lead capture | 7.0 | 7.5 | The bugs are fixed and the chosen job is kept. The consent copy is still generic. |
| Lead-magnet-to-sale bridge | 5.5 | 7.5 | Course strip at 1,362 px, a "la curs" line on each task, the questions moved up. Broken on phones by B1 below. |
| Checkout | 7.5 | 8.5 | Early-start consent, neutral withdrawal line, the company variant. |
| Company path | 6.5 | 7.5 | The boss email is fixed. The single-seat pro forma is still a dead end (B3). |
| Email sequence | 6.5 | 8.0 | P1–P2, H1 and the consent gating are correct. A0 gives non-consenters no way back in (B2). |

## Remaining blockers for 9 (fixable by us)

**B1. The plan page scrolls sideways on phones** (plan.html, `.lesson-tag`)
- The lesson tags now carry the lesson title ("La curs: lecția 3, Experiența ta, transformată în rețete") and keep `white-space: nowrap`.
- The widest tag is 353 px. It pushes the `.tasks` grid track to 393 px, so the page is 413 px wide on 360 px and 390 px phones.
- The task cards are clipped on the right, and the whole lead magnet pans sideways. You can see it in `phone_plan_contabil_01.png`: the card has no right edge and the text is cut.
- Fix: in plan.html set `.lesson-tag { white-space: normal; }` and `.tasks { grid-template-columns: minmax(0, 1fr); }`. Keep the 2-column rule at ≥ 900 px as `minmax(0,1fr) minmax(0,1fr)`.
- Then re-check all five plans at 360 px: `document.documentElement.scrollWidth === innerWidth`.

**B2. The marketing opt-in is still the weakest step, and A0 closes the door** (index.html `#leadConsent`; plan.html `#optinBtn`; emails.md A0 `[DACĂ marketing = false]`)
- Every sale from email depends on this tick, so it needs to win the comparison against "just the plan".
- Dialog: the copy is still generic. Make it name the job and the count, from `PROFS[curKey].plural`. For example: "Da, vreau și cele 8 e-mailuri cu exemple pentru contabili, unul la două zile, apoi data de start." Fall back to "pentru munca ta".
- Welcome banner: the second chance is now in the right place, but it's a small ghost button with the same generic label. Make it a solid `btn sm` with that same job-specific line.
- A0 for non-consenters: it ends with "Acesta e singurul e-mail de la noi". Add one line with a one-click opt-in link from the email tool. For example: "Dacă vrei și următoarele exemple pentru {{meserie}}, un clic aici: {{link_optin}}". Add `{{link_optin}}` to the merge links and triggers (it sets `marketing = true` and starts A at A1).

**B3. A single-seat pro forma on firma.html is still a dead end** (firma.html, `#proforma` submit)
- emails.md (trigger 5) now says a single-seat request from firma.html gets `proforma_trimisa`, P1/P2 and a 3-working-day seat hold. The page does none of that:
  - it doesn't store the order;
  - it shows no hold date;
  - it doesn't show the bank-transfer card that confirmare.html now has.
- The company buyer, the highest-intent visitor on the site, ends on "Proforma ajunge… într-o zi lucrătoare" with no reserved seat and nothing to do next.
- Fix: when `seats === 1`, do the same as a checkout transfer:
  1. `F.store.set('order', { method: 'transfer', who: 'firma', firm, cui, email, name, plan: 'integral', source: 'firma', at: Date.now() })`.
  2. `track('proforma_requested')`.
  3. Redirect to `confirmare.html`, which already renders the transfer variant with the bank card and hold text.
- Keep the inline message only for 2–5 seats (the team offer).
- Also: confirmare.html still says "3 zile lucrătoare". It should compute and show the actual hold-until date, capped at 31 January. That's what P1 promises (`data_expirare_rezervare`).

## What would make this a 9

Fix B1, B2 and B3. B1 is a CSS change, B2 is copy plus one merge link, and B3 is about 15 lines of JS. With those done I'd score the funnel 9, and the remaining owner items wouldn't block a December test budget.
