# Funnel review 1: conversion and UX flow

Reviewer role: CRO and UX-flow specialist for paid cohort courses on cold Meta traffic.
Scope: everything after the landing page. I read the code of index.html (the dialog), plan.html, inscriere.html, confirmare.html, firma.html, funnel.js, funnel/emails.md and funnel/README.md, looked at the shots in `shots/funnel2/`, and clicked through the lead path on the local server at 375 px.

## Overall score: 7.0 / 10

The parts are well made. The checkout is clean, the plan is useful, the emails are honest and well written, and the facts match on every page. I would not put paid traffic on it yet, because the money path has three structural leaks:

1. Most leads can't be emailed. The sales sequence only goes to people who tick an optional box.
2. The plan page doesn't sell. The course appears 6.5 phone screens down, and the second chance to opt in is a small ghost button down there too.
3. Bank-transfer and company buyers drop out of the automation. Nothing chases a pro forma, and the reminder they do get is the wrong one.

None of these is a big rebuild.

## Scores by criterion

| Criterion | Score | One line |
|---|---|---|
| Offer clarity | 8.5 | Price, instalments, VAT, dates, close date, 20 seats and Claude Pro are the same on every page. What's missing: what happens if the group doesn't start, and the instalment and withdrawal rules at the point of choice. |
| Direct-buy path | 8.0 | One tap from the lab, the dialog, the price card, the sticky bar and the closing section. One page, prefilled, email first. No express pay (Apple Pay / Google Pay) before the six fields on a phone. |
| Lead capture | 7.0 | Two required fields, good copy, a direct-buy escape. But a CSS bug shows the call/WhatsApp tick all the time, the optional phone adds a third field, and the dialog opened from the price section forgets the job the visitor already picked. |
| Lead-magnet-to-sale bridge | 5.5 | Great content, weak bridge: generic, too far down, the lesson tags are dead ends, the opt-in-later is buried, and the contabil "try today" says "noiembrie". |
| Checkout | 7.5 | Good order summary, sensible field count, honest withdrawal line by the button. Gaps: no request to start the service early for late enrollers (legal and revenue risk), unclear instalments plus transfer, the consumer-only line also shows for company invoices, and no express pay. |
| Company path | 6.5 | The email-for-the-boss builder is a strong idea. But the email links the boss to a page written for the employee and leaves out the strongest argument (Adobe engineers, certificate). A pro forma request holds no seat and starts no follow-up. Team pricing has no number. |
| Email sequence | 6.5 | The copy is excellent, the dates are right, and real-scarcity rules are honoured. The logic has holes: the consent gate, transfer buyers get the "payment failed" email, nothing follows up a pro forma, A0 makes promises the gate breaks, sales links land on the landing page instead of the checkout, and there's a holiday gap. |

## Ranked issues

### Blockers for a 9

**B1. Most leads never get the sales emails** (index.html `#leadConsent`, emails.md "Consent", README KPIs)
- What happens now: A1–A8 and all of B go only to `marketing = true`. That is an unticked, optional box below a phone field. Everyone else gets A0 and nothing else.
- Why it matters: on cold mobile traffic, an optional unticked box usually gets a minority of ticks. The README's economics (800–1,200 leads, 2% lead-to-buyer) assume every lead can be mailed. If 40% tick, cost per mailable lead is 2.5× the plan. The unticked box is the legally correct choice (Planet49; Law 506/2004), so the fix is to earn the tick, not pre-tick it.
- Fix:
  1. Rewrite the tick as a concrete, job-specific benefit, in its own card above the button: "Da, trimite-mi și următoarele 8 e-mailuri cu exemple pentru {{plural}} (unul la două zile), apoi data de start. Te dezabonezi cu un clic." Fill `{{plural}}` from `PROFS[curKey].plural`.
  2. On `plan.html?nou=1`, move the opt-in into the green welcome box at the top as a full primary button. For example: "Vrei și restul? 8 e-mailuri cu exemple pentru contabili. [Da, trimite-mi-le]". Remove the ghost button from the petrol bridge.
  3. Add a block to A0, the one email every lead gets: one sentence and one link that records the opt-in ("Vrei și următoarele exemple? Un clic aici"). Point it at a confirm-opt-in URL from the email tool.
  4. Add "Lead → marketing opt-in ≥ 60%" to the KPI table in the README, and track it in the December test.

**B2. The plan page doesn't sell** (plan.html: the `.bridge` section, `#optin`, `#intrebari`)
- What I measured at 375 px with `?nou=1`: the bridge title sits at 5,355 px, the opt-in at 5,675 px and the questions at 6,079 px, on a 7,352 px page. Most new leads copy the "Încearcă azi" prompt and leave without ever seeing the course.
- The bridge copy ("La curs le pui la punct pe cazurile tale") is the same for every job. It doesn't name the gap between what the plan gives (prompts you paste in) and what the course gives (the same task done by an agent, on your files, every month).
- Fix:
  1. Add a slim course strip right under the "Încearcă azi" card. For example: "Planul e din cursul AI la lucru: 10 sesiuni live, 2 feb–4 mar, 1.990 lei. [Vezi ce construiești la curs ↓]". It anchors to the bridge.
  2. Add a `bridge` field to each `funnel/plans/*.json` and render it as the bridge lede. It names one task from the plan and what the course turns it into. Contabil example: "Raportul pentru administrator (sarcina 5) îl automatizezi în lecția 7: Claude citește balanțele din folder și scrie raportul pentru fiecare client."
  3. Make each "La curs: lecția N" tag a link to `index.html#program`, or to an anchor for that lesson.
  4. Move the four questions up, right after the "Încearcă azi" card. A lead answers them while still engaged, and "Cine ar plăti? Firma" can route people to firma.html early. Today they sit below the CTA, where almost nobody arrives.

**B3. Bank-transfer and company pro forma buyers fall through the automation** (emails.md section C and triggers; inscriere.html with `method=transfer`; firma.html `#proforma`)
- C triggers on "checkout started, no payment for 1 hour". Someone who chose bank transfer and submitted therefore gets C1 one hour later: "plata nu s-a finalizat… banca cere o confirmare". The confirmation page told them the opposite: you have 3 working days.
- Nothing reminds them to pay. Nothing tells them when the held seat expires.
- firma.html pro forma requests don't store a lead, don't hold a seat and start no sequence at all.
- These are exactly the high-intent buyers.
- Fix:
  1. Add a P sequence and exclude `proforma_trimisa` from C.
     - P1, immediately: the pro forma attached, plus IBAN, amount, payment reference and the exact hold date.
     - P2, at the start of day 2: "Locul tău e păstrat până {{data}}". Include an HR/accounting-friendly forward line.
     - P3, on the morning of the expiry day: "Azi expiră rezervarea. Plătești cu cardul în 1 minut: {{link}}" (a card fallback).
     - P4, after expiry: "Am eliberat locul; dacă vrei, îl rezervăm din nou".
  2. On firma.html, a single-seat pro forma request should do what checkout does: store the lead with `platitor=firma`, hold the seat for 3 working days, and go to `confirmare.html`, which already has the transfer variant.
  3. A request for 2–5 seats starts a short "ofertă echipă" thread: a personal email from Ștefan within one working day.
  4. On the transfer confirmation page, show the IBAN, beneficiary, amount and reference right away (with copy buttons), and the actual hold-until date ("până miercuri, 27 ianuarie") instead of "3 zile lucrătoare". The faster they can pay, the fewer holds lapse.

**B4. Late enrollers can attend part of the course and then withdraw** (inscriere.html, `#terms` area; funnel.js `COHORT.refund`)
- Under OUG 34/2014, if the consumer does not expressly ask for the service to start inside the 14-day window, they can withdraw after it starts. Without that request, they may owe nothing for the sessions they attended.
- Anyone who enrolls after 19 January is still inside their 14 days on 2 February. The README says up to half of enrollments arrive in the last 1–2 weeks.
- With no guarantee as the owner's policy, this is the one place the business is actually exposed. It's also a copy problem: the line under the button says "renunți în 14 zile… fără să spui de ce", with no qualifier.
- Fix (have the lawyer confirm the wording):
  1. When `Date.now()` is after 19 January 23:59, show a required second tick under the terms tick: "Vreau să încep cursul pe 2 februarie, înainte să treacă cele 14 zile. Înțeleg că, dacă renunț după start, plătesc sesiunile ținute până atunci."
  2. Make `COHORT.refund` say the same, and say the same in D1.
  3. Put the parameters in `COHORT` (for example `earlyStartFromISO`) so the dates live in one place.

### Important

**I1. The call/WhatsApp tick in the dialog is always visible** (index.html `#phoneTick`)
- It has `hidden`, but `.dlg-tick { display: flex }` overrides the UA `[hidden]` rule. index.html doesn't load funnel.css, which has `[hidden]{display:none !important}`.
- I confirmed it in the browser: `hidden === true` with computed `display: flex` and an empty phone field. The shots `dlg_lab_phone.png` and `dlg_out_phone.png` show it.
- So the dialog shows two ticks plus three fields to every visitor.
- Fix: add `.dlg-tick[hidden] { display: none; }`, or a global `[hidden]{display:none !important}`, to index.html.

**I2. Drop the phone field from the lead dialog** (index.html `#leadPhone`)
- On a phone, each extra field visibly lowers the opt-in rate, and this dialog is the main conversion step. The phone is useful (15-minute calls sell at 1,990 lei), but it's better asked for once the visitor has the plan.
- Fix:
  1. Remove `#leadPhone` and `#phoneTick` from the dialog.
  2. On plan.html, turn the "Vorbește 15 minute cu Ștefan sau Mihai" card into the place where the phone is asked for, with its call/WhatsApp consent.
  3. The dialog then becomes: job chips (only from outside the lab), first name, email, one consent card, the button and the direct-buy link. On the outside variant that also brings "Rezervă-ți direct locul" back above the fold. Today it falls below the fold at 390 px (`dlg_out_phone.png`).

**I3. The dialog opened from outside the lab forgets the job** (index.html `openPlan(true)`)
- It clears every chip, even when the visitor came from `?pentru=contabil` or picked a job in the lab.
- Fix:
  1. If the visitor arrived with `?pentru=` or touched the lab, preselect `curKey` in `#dlgProf`.
  2. Title the dialog for that job, as the lab variant does.
  3. Keep the chips visible so the visitor can change the job.

**I4. The contabil "Încearcă azi" is tied to the wrong month** (plan.html `PLAN.contabil.today`; `funnel/plans/contabil.json`)
- "Închiderea lui noiembrie vine săptămâna viitoare" and "extrasul de cont pe noiembrie" will be read in December and January.
- Fix: write the month in at render time (the previous calendar month, in Romanian), or use neutral wording: "Închiderea de luna asta", "extrasul de cont pe [luna]". Check the other four JSON files for dates too.

**I5. The boss email sends the boss to the wrong page and leaves out the best argument** (firma.html `parts()`)
- "Detalii: " uses `location.href`, which is firma.html. That page opens with "Ai nevoie doar de un e-mail bun către șef. Ți l-am scris noi." The boss reads that the email was ghost-written to persuade them.
- The email also never says who teaches the course (Adobe AI engineers) and doesn't mention the certificate. Those are the two lines that get a training spend approved.
- Fix:
  1. Link to `index.html?pentru=<job>#program`, or better, to a boss-facing section or anchor: what the course is, the syllabus, the price and invoice, a contact.
  2. Add one sentence: "Predau Ștefan Uifalean și Mihai Niculai, ingineri AI la Adobe." Add "La final primesc un certificat de absolvire, pe baza proiectului."
  3. Copy nit: the placeholder "doamna Popescu" gives the vocative "Bună ziua, doamna Popescu". Use "doamna Popescu" → "Bună ziua, doamnă Popescu", or switch the placeholder to "Ana Popescu".

**I6. Team pricing with no number won't move B2B buyers** (firma.html `.facts` "Pentru echipe")
- "Preț special, stabilit împreună" invites a slow email thread. The 30-day lowest-price rule is a consumer rule, so a stated volume discount on company invoices is fine.
- Fix: state it, for example "De la 3 colegi: 10% reducere pe fiecare loc, cu o singură factură". Keep "scrie-ne pentru mai mult de 5".

**I7. Company buyers who already have approval have no route at the top of firma.html**
- The hero offers "Scrie e-mailul" and "Cere proforma". "Înscrie-te direct, cu factură pe firmă" is only at the very bottom.
- Fix: add a third, text-link action in the hero, "Ai deja aprobarea? Plătește cu cardul firmei →", linking to `inscriere.html?factura=firma`.

**I8. A0 promises things the consent gate breaks, and assumes the lab** (emails.md A0)
- "Mâine îți scriu exact despre asta" goes to every lead, including those who won't get A1.
- "Mai devreme ai încercat cele trei exemple de pe site" is false for leads from the price or closing sections.
- Fix:
  1. Wrap the "Mâine îți scriu" line in `[DACĂ marketing]`. For everyone else, swap in the opt-in link from B1.3.
  2. Add a `sursa` field (`lab` / `pret` / `final`; `planSource` already exists in index.html). Use "Mai devreme ai încercat exemplele" only when `sursa = lab`, and "Ți-am pregătit planul promis" otherwise.

**I9. Sales emails land on the landing page, not the checkout** (emails.md "Merge links": `{{link_inscriere}}` = the landing price section)
- In A7, B6, B7 and B7b the reader has already decided. Sending them to `index.html#pret` adds a tap and a long page.
- Fix:
  1. In A7, B4, B6, B7 and B7b, point `{{link_inscriere}}` at `inscriere.html`, carrying the contact token from the email tool (never the raw email in the URL) so the server can prefill.
  2. Keep the landing link for B1, B2 and B3.
  3. Note: localStorage prefill won't survive the jump from the Facebook in-app browser to the Gmail app or Safari. Prefill and attribution from email need that token.

**I10. December leads get the offer during the holidays, then nothing until 7 January** (emails.md section A timing, plus "Optional, not written here")
- A lead from 1–20 December finishes A8 before Christmas and then goes three weeks without an email.
- A lead from 18–31 December gets A7, "the offer", on 31 December or 2 January.
- Fix:
  1. Pause A sends from 23 December to 3 January (resume on day N + the paused days).
  2. Write the weekly tip per job now. It's listed as optional, but it's what keeps December leads warm for B1.

**I11. The withdrawal line shows on company invoices; instalments plus transfer is unclear** (inscriere.html `sync()`)
- When "Pe firmă" is selected, swap `#refundLine` for something useful: "Factura ajunge în SPV prin e-Factura și pe e-mail."
- When `rate` + `transfer` are selected, the summary still says "Plătești azi 995 lei" with no explanation.
- Fix: add a small line, "Îți trimitem acum proforma pentru prima rată; pe a doua, peste o lună". The confirmation already says this, but the decision happens here.
- Also: emails.md line 32 says "if you quit before session 6, the remaining instalments are cancelled", but D1 only says that for a 14-day withdrawal. Pick one. If the session-6 rule is real, show it on the "În 2 rate" option ("Dacă renunți până la sesiunea 6, a doua rată se anulează"). It's the strongest risk reducer you're allowed to have without a guarantee.

**I12. Say what happens if the group doesn't start** (inscriere.html `.pay-box`; firma.html cost table)
- This is not a guarantee. If the cohort is cancelled, refunding is a legal obligation anyway.
- But 41.7% of Romanian cash-on-delivery buyers cite fear of fraud. One line answers the "what if they disappear?" worry.
- Fix: "Dacă grupa nu pornește pe 2 februarie, îți returnăm integral banii, în 5 zile lucrătoare."

**I13. No express pay before the form on a phone** (inscriere.html)
- With 85% phone traffic, the private buyer who pays in full by card fills in six fields, then meets Stripe's page.
- Fix:
  1. Use Stripe's embedded Payment Element / Express Checkout Element at the top of step 1 ("Plătește rapid cu Apple Pay / Google Pay"). Collect the name, email and billing address from the wallet, so the invoice still has an address.
  2. Keep the form for company invoices, instalments and transfers.
  3. At minimum, pass `customer_email` to Stripe Checkout so the email isn't asked twice.

### Nits

- **N1. inscriere.html prefills only the first name.** The lead stores only the first name, so "Nume și prenume" gets "Ana". Add a hint ("Numele complet, apare pe factură") and require two words when the invoice is to a person.
- **N2. The early-bird bonus is hidden on a phone at checkout.** It's inside the collapsed summary. While it's active, add it to the `#sumToggle` line: "Comanda ta: 1.990 lei · + 1:1 de 30 min".
- **N3. Duplicate bullet in B6.** It lists "înregistrări disponibile 6 luni" twice (lines 911 and 914 of emails.md).
- **N4. The transfer confirmation page shows a success seal.** The check-mark seal and "Locul tău e rezervat" overstate an unpaid hold. Use an hourglass or clock icon and "Locul tău e păstrat până {{data}}".
- **N5. Add a referral line to the confirmation page.** "Vine și un coleg? Trimite-i linkul" gives you a team upsell at peak happiness. Without a discount it doesn't trip any price rule.
- **N6. Track `plan_scroll_bridge`.** Fire it when the bridge enters the viewport on plan.html, so the December test shows how many leads ever see the course.
- **N7. Make the terms text easier to tap.** The checkbox is fine legally, but on failure the error appears under the tick, far from the button. Make "Termenii și condițiile" open a sheet, not a new page, when it goes live.

## What's already good (keep it)

- The facts live in one place (`COHORT`) and the emails repeat the same numbers. Price, dates, the Claude Pro cost and the close date never contradict each other.
- Checkout:
  - It asks for the email first, and discloses the reminder before it's sent.
  - The pay button label follows the choices ("Plătește prima rată: 995 lei", "Trimite-mi proforma").
  - The summary collapses on a phone, and the field order is sensible.
- The real-scarcity rules in B5, with honest wording, and the call-booking exit in A8 and C2 are exactly right for 1,990 lei and a 20-seat group.
- The .ics file and the Google Calendar recurrence are both correct: 10 sessions, 17:00Z, before the 28 March DST change.
- The boss-email builder, with its live highlights, is a genuinely good idea. It needs a better destination and two more sentences.

## What would make this a 9

1. **Earn the marketing opt-in** (B1). Make it a concrete, job-specific card in the dialog, put a second chance in the plan-page welcome box and a third in A0, and track the opt-in rate as a KPI. That alone could close most of the gap in mailable leads.
2. **Put the course on the plan page's first screen** (B2). Add a course strip under "Încearcă azi", a job-specific bridge from the JSON, lesson tags that link, and the questions moved up.
3. **Close the transfer and company loop** (B3). Write a P sequence, take transfer buyers out of C, store firma.html requests and hold their seats, and show the IBAN on the confirmation page.
4. **Ask late enrollers to request an early start** (B4), with the lawyer's wording.
5. **Fix the dialog** (I1–I3): the hidden-attribute bug, no phone field, the job preselected.
6. **Make the boss email work for the boss** (I5–I7): the right link, the Adobe credentials and certificate, a stated team discount, and a "plătește cu cardul firmei" route.
7. **Point late-stage emails straight at the checkout with a contact token** (I9), and **cover the December holidays** (I10).

With B1–B4 done, I would score the funnel 8.5. Adding I1–I9 makes it a 9 I would put Meta budget behind.
