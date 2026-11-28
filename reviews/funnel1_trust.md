# Funnel review 1: trust, pricing and RO/EU consumer compliance

Reviewed 27 November 2026. I read `funnel_brief.md`, then the code: the `#planDialog` markup and JS in `index.html`, `plan.html`, `inscriere.html`, `confirmare.html`, `firma.html`, `funnel.js`, `funnel/emails.md` (all of it, including the automation rules) and `funnel/README.md`. I also checked the `shots/funnel2/` phone screenshots of the checkout and the dialog.

I took the owner's decisions as fixed: **no money-back guarantee**, only the statutory 14-day withdrawal right, and a LUCID LABS completion certificate that is not ANC-accredited. My fixes refine those choices. None of them reverses one.

**This is a risk review, not legal advice.** I cite articles from memory of the consolidated texts (OUG 34/2014, Legea 363/2007, GDPR, Legea 506/2004, OG 129/2000). A Romanian consumer-law lawyer should check the T&C and the wording marked ⚖ before launch.

---

## Score: 6.5 / 10

| Criterion | Score | One-line reason |
|---|---|---|
| Withdrawal right and pre-contract info (OUG 34/2014) | **5** | There's no express request to start early, although the course starts within 14 days for every buyer from 19 January. The withdrawal line also misses the proportional-cost rule. |
| GDPR and ePrivacy consent | **7** | The dialog is good: unticked, granular, and the plan isn't conditional on consent. But the B-sequence segment ignores consent, A0 promotes to non-consenters, and the phone number is kept without a purpose. |
| Price, instalments and VAT accuracy | **8** | Prices are all-in, the Claude Pro cost is disclosed up front, and the 21% VAT is right. The B2B net figure (1.645) doesn't match the invoice, and the total isn't shown at the button in instalment mode. |
| Certificate honesty (UCPD) | **6** | `firma.html` has a disclaimer. Everywhere else it says just "certificat de absolvire", which is the name of the ANC document. |
| Emails (`emails.md`) | **6** | The scarcity and deadline rules are exemplary. But there are refund-policy leftovers, an evasive "what if it doesn't suit me" answer, and the D1 withdrawal text ignores early start. |
| Trust signals | **8.5** | Full legal identity on every page, Stripe, real deadline, real seat count, no fake proof, founder replies. Still missing: SAL pictogram, card-statement name, live legal pages. |

The landing page's earlier 9 in `round4_trust.md` depended on a refund promise that has since been removed ("Dacă renunți în primele cinci sesiuni…"). The funnel now runs on the statutory right alone, so the early-start mechanism is no longer optional.

---

## The key question: what happens when the course starts within 14 days of purchase?

**The flow doesn't handle it today.** Here's why it matters, in date terms:

| Buyer pays on | 14-day withdrawal period ends | What we deliver inside that period |
|---|---|---|
| before 11 Jan | before 25 Jan | nothing (except the early-bird 1:1, if it's booked early) |
| 11–18 Jan | 25 Jan – 1 Feb | D2 video guide (25 Jan), setup check, early-bird 1:1 |
| **19–31 Jan** | **2–14 Feb** | everything above, **plus up to 4 live sessions** (2, 4, 9 and 11 Feb) |

The law works like this (OUG 34/2014; article numbers follow Directive 2011/83 and should be checked ⚖):
- **Art. 8(8):** if the consumer wants a service to start during the withdrawal period, the trader must ask for an *express request*.
- **Art. 14(3)–(4):** with that request, a consumer who withdraws pays a proportional amount for what was delivered. **Without it, they pay nothing.**
- **Art. 16(a):** the right disappears only for a service *fully performed*. The course ends on 4 March, so this exception never applies.
- **Art. 16(l):** don't rely on the "leisure activity on a specific date" exception. A professional course is very unlikely to qualify.

As built, someone who pays on 30 January can attend 4 sessions, withdraw on 12 February, and lawfully get **all 1,990 lei back**. D1 even tells them "Ne scrii un e-mail și atât", which is true today *only because* no request is collected. If the withdrawal information is missing or wrong, art. 10 extends the period by up to 12 months.

**The fix (blocker B1 below)** has five parts:
1. a dated checkbox at checkout;
2. a proportional rule simple enough to state in one line: **199 lei per live session held** (1,990 ÷ 10);
3. confirmation of the request on a durable medium in D1;
4. a stored record of the request;
5. holding back the onboarding for early buyers who don't tick the box.

---

## Ranked issues

Severity: **blocker** (must fix for a 9) / **important** / **nit**. ⚖ = have the lawyer confirm the wording.

### Blockers

**B1. No express request to start during the withdrawal period** ⚖
- **Page:** `inscriere.html` step 4, above `#terms`
- **Also affects:** `funnel.js` `COHORT`, `confirmare.html`, D1 and D2 in `emails.md`
- **Fix:**
  1. Add `COHORT.earlyStartRequiredFrom: '2027-01-18T00:00:00+02:00'` and `earlyStartOptionalFrom: '2027-01-11T00:00:00+02:00'`.
  2. When the invoice goes to a person (`who = pf`), show this checkbox. It is never pre-ticked. It is **required** from 18 January and **optional** between 11 and 17 January. The cutoff is 18 January, not 19: for an 18 January buyer the period ends on 1 February, which leaves no time for setup before the first session.
     > ☐ Vreau să încep cursul înainte să treacă cele 14 zile de retragere: ghidul de instalare, verificarea și sesiunile live. Am înțeles că, dacă mă retrag în acest termen, plătesc doar partea de curs primită până atunci: 199 de lei pentru fiecare sesiune live ținută.
  3. Error message when it's required and unticked:
     > Cursul începe în mai puțin de 14 zile, așa că avem nevoie de acordul tău ca să-l poți începe la timp.
  4. If a buyer from 11 to 17 January leaves it unticked, send D2, the setup check and the early-bird 1:1 **only after their day 14**. That's 1 February at the latest, so it still works.
  5. Save `{earlyStart: true|false, text_version, at}` in the order record, and in Stripe metadata in the real version.
  6. ⚖ Whether a required checkbox is acceptable for a fixed-date course is the one point to confirm. It's common practice in the EU, but the Directive only says the trader "shall require" the request. If the lawyer says it must stay optional, keep it optional and accept the risk: an unticked late buyer can withdraw with a full refund after up to 4 sessions.

**B2. The checkout withdrawal line is incomplete and is styled like a guarantee badge** ⚖
- **Page:** `inscriere.html` `#refundLine` and `.guarantee`
- **Also affects:** `COHORT.refund` in `funnel.js`
- **Problems:**
  - The shield-with-tick icon in a `.guarantee` slot, placed right under the pay button, presents a statutory right as a selling feature. UCPD blacklists this: Legea 363/2007, Anexa 1, pct. 10.
  - The line also omits the proportional cost (art. 6(1)) and doesn't say how to withdraw.
  - "de la înscriere" is vague when someone pays by bank transfer.
- **Fix:**
  1. Replace the shield with a neutral info icon or no icon, and rename the class.
  2. Replace the text for a person (PF):
     > Legea îți dă 14 zile de la plată ca să te retragi, fără să spui de ce. Dacă între timp au început sesiunile, plătești doar sesiunile ținute. [Cum te retragi]
  3. Show this text when "Pe firmă" is selected:
     > Pentru factura pe firmă nu se aplică dreptul de retragere de 14 zile; el e doar pentru persoane fizice. Condițiile sunt în Termeni.
  4. Also show the PF text in `confirmare.html` `#refund`, with the actual deadline date (see B4).

**B3. The B sequence goes to leads without marketing consent** (GDPR art. 6 and 7; Legea 506/2004 art. 12)
- **Page:** `emails.md`, the line 611 note "every lead who has not bought and is not unsubscribed", plus the "Leads not bought" segment and automation step 2
- **Problems:**
  - These conflict with the rule at line 31, which says only `marketing = true` gets A1–A8 and B.
  - Automation step 1 ("Start A") also lacks the consent gate.
  - Whoever sets this up will follow the segment definitions, not the prose.
- **Fix:** define `Leads not bought` as `lead AND marketing = true AND NOT a_cumparat`. Change step 1 to: "Start A0 for everyone; A1–A8 only if `marketing = true`." Make B7's "always sent" exception also depend on consent.

**B4. D1's withdrawal paragraph doesn't match the law once the course has started** ⚖
- **Page:** `emails.md` D1, lines 1138–1140
- **Problems:**
  - "Ne scrii un e-mail și atât" stops being true once B1 is in.
  - There's no deadline date and no refund timing.
  - There's no confirmation of the express request, which art. 8(7) requires on a durable medium.
- **Fix:** replace it with:
  > Dreptul de retragere. Ca persoană fizică, te poți retrage până pe {{data_limita_retragere}} (14 zile de la plată), fără să spui de ce. Ne scrii la {{email_contact}} sau ne trimiți formularul atașat. Îți returnăm plata în cel mult 14 zile, pe același card sau în același cont.
  > [DACĂ cerere_incepere] Ai cerut să începi cursul înainte de această dată. Dacă te retragi după ce au început sesiunile, păstrăm 199 de lei pentru fiecare sesiune live ținută până atunci și îți returnăm restul. [/DACĂ]
  > [DACĂ plan_rate] Dacă te retragi în acest termen, a doua rată nu se mai încasează. [/DACĂ]
  > [DACĂ plata_firma] Factura e pe firmă, așa că dreptul de retragere de 14 zile nu se aplică. Condițiile sunt în Termeni. [/DACĂ]
  > Termenii pe care i-ai acceptat și formularul de retragere sunt atașați.
  
  Add the `data_limita_retragere` and `cerere_incepere` fields to the field list in "What to configure".

**B5. The legal pages are stubs** (art. 6, art. 10)
- **Page:** every "Termenii și condițiile", "Dreptul de retragere" and "Confidențialitate" link (`data-stub` or `#`)
- **Why it's a blocker:** payments are an accepted stub, but these pages aren't. The 12-month extension under art. 10 depends on them existing.
- **Fix:** before launch, the T&C must state:
  - that the contract is concluded **at payment** (card) or **when the pro forma is paid** (transfer);
  - the withdrawal information in the model text of Annex 1 (B), and the model form from Annex 2;
  - the 199-lei-per-session rule;
  - that B2B buyers have no withdrawal right;
  - the instalment terms (see I1);
  - the certificate conditions;
  - complaints contact and SAL.

### Important

**I1. A refund-policy leftover is still in the email rules**
- **Page:** `emails.md` line 32 ("if you quit before session 6, the remaining instalments are cancelled"), D-rate ("instalment 3", `data_rata_3`), and D's goal line ("before 18 February")
- **Problems:**
  - This is the old "refund before session 6" policy.
  - If it reaches D1 or the T&C, instalment buyers get a cancellation right that full payers don't. That's an unequal, unplanned partial refund policy, and it contradicts the owner's decision.
- **Fix:** delete the rule. Keep only the statutory text from B4. Remove instalment 3 and `data_rata_3`. Change the D goal to "catch anyone who is falling behind".

**I2. "Certificat de absolvire" without a qualifier** (UCPD art. 7, misleading omission; OG 129/2000)
- **Pages:** `index.html` price list and FAQ, emails A7 P.S., A8, B4
- **Problem:** under OG 129/2000, "certificat de absolvire" is the name of the nationally recognised ANC document. HR departments read it that way. `firma.html` is the only place with a disclaimer, and it says "diplomă".
- **Fix:** keep the certificate and its name (the owner's choice), but always add the issuer:
  > certificat de absolvire emis de LUCID LABS S.R.L. (fără recunoaștere națională ANC)
  
  In `firma.html` `.note`, replace the first sentence with:
  > Certificatul de absolvire e emis de LUCID LABS S.R.L. și nu are recunoaștere națională (nu e un certificat ANC). Dacă firma are nevoie de un curs autorizat ANC, de exemplu pentru planul de formare, cursul acesta nu îl înlocuiește.
  
  Print the same sentence on the certificate itself. A lower-risk alternative, if the owners want one: "certificat de finalizare".

**I3. The total and recurring charge aren't directly before the button in instalment mode** (OUG 34/2014 art. 8(1)–(2))
- **Page:** `inscriere.html` `.pay-box`
- **Problem:** on a phone the order summary is collapsed. The button says "Plătește prima rată: 995 lei", and the 1,990 total and the automatic second charge only appear back in step 2.
- **Fix:** add one line directly above the button, filled in by `sync()`:
  > Total 1.990 lei, TVA inclus. A doua rată, 995 lei, se retrage automat de pe card pe {{data}}.
  
  The full-price and transfer modes get the same line:
  > Total 1.990 lei, TVA inclus. Locul devine al tău când plătești proforma.

**I4. A0 promotes the course to leads who didn't opt in, and promises emails they won't get**
- **Page:** `emails.md` A0 (it goes to "every new lead")
- **Problems:** "Mâine îți scriu exact despre asta" and the launch-window block ("Îți scriu despre ea în zilele următoare") are promotional, and for non-consenters they promise email that, correctly, never arrives.
- **Fix:** wrap both in `[DACĂ marketing = true]`. Non-consenters get this instead:
  > Dacă vrei să primești și exemplele următoare, din munca de {{meserie}}, apasă aici: {{link_optin}}. Altfel, acesta e singurul e-mail de la noi.

**I5. The phone number is kept even when contact isn't allowed** (GDPR art. 5(1)(c) and art. 13)
- **Page:** `index.html` `#leadPhone` and `#leadCall`; the lead store saves `phone` unconditionally
- **Fix:**
  1. Change the label:
     > Telefonul (opțional, doar dacă vrei să te contactăm așa)
  2. Change the checkbox text:
     > Mă puteți suna sau îmi puteți scrie pe WhatsApp despre curs și înscriere. Pot renunța oricând, cu un mesaj „STOP”.
  3. Add a hint under the checkbox:
     > Fără bifă, nu păstrăm numărul.
  4. In the JS: `phone: call ? phone : ''`.
  5. Apply the same rule at checkout: drop the phone if WhatsApp reminders aren't ticked.

**I6. B4's "Și dacă nu mi se potrivește?" is evasive**
- **Page:** `emails.md` B4
- **Problem:** it answers a refund question with the missed-session answer, which is already above it. Readers notice dodges, and B4 sends people to the FAQ.
- **Fix:**
  > Și dacă nu mi se potrivește? Legea îți dă 14 zile de la plată ca să te retragi. Dacă între timp au început sesiunile, plătești doar sesiunile ținute. După aceste 14 zile, plata nu se mai returnează. Tocmai de aceea, întreabă-ne înainte: răspunde-mi aici sau alege 15 minute cu noi. Îți spunem sincer dacă e cursul potrivit.

**I7. The B2B net price doesn't match the invoice**
- **Pages:** `firma.html` `.facts` and the email to the boss
- **Problem:** 1,645 + 21% = 1,990.45. The invoice will show 1,644.63 + 345.37 = 1,990.00, and procurement compares the two.
- **Fix:** "1.644,63 lei + TVA 21% (345,37 lei) = 1.990 lei". In the boss email: "1.990 de lei cu TVA inclus (1.644,63 lei fără TVA)". On the checkout, show the VAT with two decimals: "din care TVA 21%: 345,37 lei", or 172,69 lei per instalment. Use `Intl.NumberFormat('ro-RO', {minimumFractionDigits: 2})` for that row only.

**I8. No cookie consent layer before tracking**
- **Pages:** all funnel pages; `track()` is meant to become GA4, Meta Pixel and CAPI
- **Rule:** Legea 506/2004 art. 4(5) requires prior consent for non-essential cookies and pixels. CAPI with hashed emails needs the same consent. A marketing-email opt-in doesn't cover ad tracking.
- **Fix:** add a CMP with "Refuz" as prominent as "Accept", and enable Consent Mode v2, before any tag goes live.

**I9. ANPC/SAL is shown as text links, not the pictogram**
- **Pages:** footer on every page
- **Rule:** Order ANPC 449/2022 requires the SAL pictogram. Removing SOL is correct, since the EU ODR platform closed in July 2025.
- **Fix:** use the official SAL image (about 250×50, per the 2026 draft) linking to `https://anpc.ro/ce-este-sal/`, with alt text "ANPC – Soluționarea alternativă a litigiilor".

**I10. When the contract is concluded on the transfer path is undefined**
- **Pages:** `inscriere.html` (transfer), `confirmare.html` (transfer branch)
- **Fix:** under the "Trimite-mi proforma" button, add:
  > Locul devine al tău când plătești proforma. Cele 14 zile de retragere încep de atunci.
  
  Put the same sentence in the T&C.

**I11. The terms checkbox "accepts" a right**
- **Page:** `inscriere.html` `#terms`
- **Fix:**
  > Am citit și accept Termenii și condițiile. Am citit informațiile despre dreptul de retragere.
  
  Keep privacy out of this checkbox, as it is now.

### Nits

- **N1.** Add the controller to the first layer of the dialog fine print (`.dlg-fine`, GDPR art. 13):
  > Planul îl primești oricum, fără nicio bifă. Datele le folosește LUCID LABS S.R.L. doar pentru ce ai bifat. Te poți dezabona oricând, cu un clic. Confidențialitate
- **N2.** Make the marketing purpose explicit in the dialog checkbox:
  > Trimite-mi și e-mailurile despre curs: exemple din munca mea, programa, data de start și înscrierea.
- **N3.** Record proof of consent (GDPR art. 7(1)). Store `consent_text_version`, `source` (lab / price / closing / plan-later) and the timestamp with every opt-in, server side. This includes the one-click opt-in on `plan.html`.
- **N4.** The `firma.html` pro forma form has no privacy line. Add:
  > Folosim datele doar pentru proformă și înscriere. Confidențialitate
- **N5.** Card-statement name: brand ≠ company is a common cause of chargebacks. Under the Stripe line, add:
  > Pe extras apare LUCID LABS.
  
  Set the Stripe statement descriptor to `LUCIDLABS AI LA LUCRU`.
- **N6.** The instalments are LUCID LABS's own deferred payment, interest-free with no fees. Keep it that way, with no late fees, so it stays outside consumer-credit rules. If Netopia/Oney BNPL is added (README), that's third-party credit, and it needs the provider's own disclosures. ⚖
- **N7.** e‑Factura: since 2025, B2C invoices go through RO e‑Factura too. The checkout correctly doesn't ask for a CNP (the invoicing tool uses the 13-zero placeholder). Don't add a CNP field. Make sure the invoicing tool emails the PDF to the person as well.
- **N8.** B6 lists the recordings twice ("înregistrări disponibile 6 luni" and "înregistrările fiecărei sesiuni, disponibile 6 luni"). Delete one.
- **N9.** In the confirmation wish form, add "Fără nume sau date ale clienților." to the helper text, for consistency with the plan page rule.
- **N10.** `funnel/README.md` decision 1 says the bonus "avoids Romania's lowest-price-in-30-days rule". That rule covers announced price reductions, and a bonus isn't one, so the reasoning still holds. Just be sure the 1:1 is actually delivered to everyone who paid by 17 January, including people who paid before B3 went out, as B3 already promises.
- **N11.** CJEU C‑654/23 (Inteligo Media, 2025, a Romanian case) may widen the soft opt-in for free sign-ups. Don't rely on it without the lawyer. The explicit tick is the right default.

---

## What's already strong (keep it)

- **Full company identity** on every funnel page (name, CUI, Reg. Com., address). Many Romanian course sellers don't do this.
- **No drip pricing.** The Claude Pro cost (about 200 lei) is disclosed on the price card, the checkout summary, the confirmation page and every offer email.
- **Honest urgency.** The deadline is real and explained. The seat counter is hidden until it's real. B5 has a strict send rule, including updating the count after withdrawals. B2's project is labelled as an example ("grupa din februarie e prima"). No fake testimonials.
- **Consent design** in the dialog. The plan is delivered regardless of consent (GDPR art. 7(4)). The marketing and phone/WhatsApp ticks are separate and unticked, and the phone tick only appears when it's relevant. The checkout discloses the abandoned-checkout reminder at the email field, and C2 and C3 are gated on consent.
- **Prices with VAT** everywhere. The VAT amount is shown at checkout, and the 21% rate is right. The company invoice goes through e‑Factura with an ANAF lookup.
- **Tax note in `firma.html`.** It's hedged correctly: the deduction is "for many companies", the employee benefit isn't taxable when job-related, and micro-enterprises are told to check with their accountant.
- **Human contact** at every step: WhatsApp, a 15-minute call, and replies from the founders.

---

## What would make this a 9

1. **B1–B4 done:** the dated early-start checkbox with the 199-lei-per-session rule, the neutral withdrawal line with a B2B variant, consent-gated B segments, and a D1 that confirms the request and states the deadline date.
2. **I1–I3 and I7 done:** the old instalment rule removed, the certificate qualified everywhere, the total and recurring charge directly above the button, and B2B net figures to the cent.
3. **Owner and lawyer items before ads go live:** real T&C, withdrawal and privacy pages (B5), the SAL pictogram (I9), and the CMP before any pixel (I8).

With those in place, I'd score the funnel 9 on this axis. The trust architecture is already right. The gap is that the refund promise was removed without adding the statutory mechanics that now have to carry the weight.
