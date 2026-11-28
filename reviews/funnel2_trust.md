# Funnel review 2: trust, pricing and RO/EU consumer compliance

Re-checked on 27 November 2026, against `reviews/funnel1_changes.md`. This is a risk review, not legal advice. Lawyer and owner items are left out: the T&C, withdrawal and privacy pages, the 199 lei/session figure, the IBAN, the SAL pictogram and the cookie banner.

**What I checked:**
- **Code:** `inscriere.html` (`syncLegal`, `validate`, submit), `funnel.js` `COHORT.refund`, the lead dialog in `index.html` (lines 799–803, 1172, 1206), and the certificate mentions across all funnel files.
- **Emails:** `funnel/emails.md`: the rules, A0, H1, B, C, P, D1, D2, D-rate and the tool configuration.
- **Phone screenshots** of the checkout, taken with `tools/snap.py`:
  - `?azi=2027-01-25`
  - `?azi=2027-01-31&plan=rate`

## Score: 8 / 10 (round 1: 6.5)

| Criterion | R1 | **R2** | Note |
|---|---|---|---|
| Withdrawal right and pre-contract info | 5 | **8.5** | The early-start checkbox works: shown from 11 January, required from 18 January, for individuals only. The withdrawal line is neutral with no shield, and company invoices get their own line. The line still says the 14 days run "de la înscriere". |
| GDPR and phone/WhatsApp consent | 7 | **8.5** | The dialog keeps the phone number only with the tick. The dialog tick doesn't say consent can be withdrawn, and the checkout keeps the phone number without the WhatsApp tick. |
| Price, instalments, VAT | 8 | **7.5** | The instalment note above the button is right in principle, but **it shows the wrong date at month-end** (see 1). B2B net figure fixed (1.644,63 + TVA). |
| Certificate honesty | 6 | **7** | Emails and `firma.html` now use the qualifier. The checkout summary, the plan bridge, A7 and the landing page still say a bare "certificat de absolvire". |
| Emails | 6 | **9** | B, H1, C2/C3 and A1–A8 are gated on consent in the rules, segments and triggers. A0 has a plan-only variant. The refund and third-instalment leftovers are gone. D1 has the full withdrawal paragraph with the early-start and company variants. P is correctly transactional. |
| Trust signals | 8.5 | **8.5** | Unchanged and strong. |

**Verified as fixed:**
- B1 (early-start checkbox). Required from 18 January 19:00. That's slightly earlier than strictly needed, which is harmless.
- B2 (withdrawal line).
- B3 (consent segments).
- B4 (D1 paragraph).
- I1 (instalment leftovers).
- I3 (note above the button).
- I4 (A0).
- I5 in the dialog (phone stored only with the tick).
- I7 (B2B figures).
- I10–I11 (contract on payment for transfers, the terms checkbox wording).

## Remaining blockers for 9 (all fixable by us)

**1. The instalment note shows a wrong charge date at month-end**
- **Where:** `inscriere.html`, `syncLegal()`, `d2.setMonth(d2.getMonth() + 1)`
- **Problem:** JS rolls over the month end. Tested results:
  - 31 January gives "**3 martie**", which I saw on the phone screenshot.
  - 30 January gives "2 martie".
- **Why it matters:** that date is a payment commitment shown directly before the order button, and the busiest sales days are exactly 29–31 January. It has to match what Stripe actually charges and what D1 says (`{{data_rata_2}}`).
- **Fix:** clamp to the last day of the next month. Use the same rule wherever the Stripe schedule is created.
  ```js
  const d2 = new Date(now), dd = d2.getDate();
  d2.setDate(1); d2.setMonth(d2.getMonth() + 1);
  d2.setDate(Math.min(dd, new Date(d2.getFullYear(), d2.getMonth() + 1, 0).getDate()));
  ```
  This gives 31 January → 28 February.
- **Also:** add a line to the `emails.md` tool configuration: "`data_rata_2` = the payment date + 1 month, capped at the last day of that month (same as the checkout)."

**2. The withdrawal period still runs "de la înscriere" at checkout and confirmation**
- **Where:** `funnel.js` `COHORT.refund`, which feeds `#refundLine` in `inscriere.html` and `#refund` in `confirmare.html`
- **Problem:** D1 and the email rules say the 14 days run from payment, and a transfer buyer's contract starts at payment. The checkout must say the same.
- **Fix:**
  > `refund: 'Ca persoană fizică, ai dreptul legal să te retragi în 14 zile de la plată, fără să spui de ce.'`

**3. "Certificat de absolvire" without the qualifier in five places**
- **Problem:** the emails' own rule (line 20) says to always qualify the certificate, but these five places don't. The checkout summary is pre-contract information, so it matters most.
- **Fixes:**

| Where | Fix |
|---|---|
| `inscriere.html` line 154, order summary | `Feedback scris la fiecare temă și certificat de absolvire LUCID LABS (fără recunoaștere ANC)` |
| `plan.html` line 146, bridge lede | `…și certificat de absolvire emis de LUCID LABS S.R.L. (fără recunoaștere ANC) la final.` |
| `emails.md` A7, line 688 | `- proiectul final, analizat de noi, și, dacă îl predai, un certificat de absolvire emis de LUCID LABS S.R.L. (fără recunoaștere națională ANC).` |
| `index.html` line 862, price list | `Proiectul final și certificatul de absolvire LUCID LABS (fără recunoaștere ANC)` |
| `index.html` FAQ, "Pot plăti în rate…" | Replace `certificatul de absolvire AI la lucru` with `certificatul de absolvire emis de LUCID LABS S.R.L. (fără recunoaștere națională ANC)` |

`firma.html` line 116 is fine as it is, because the `.note` right below it carries the qualifier.

**4. The phone consent is missing two small pieces**
- **Dialog (GDPR art. 7(3)):** you must say consent can be withdrawn *before* it's given. The dialog's "Te poți dezabona oricând" only covers email. Change `#phoneTick`:
  > Vreau să vorbim despre curs la telefon sau pe WhatsApp. Pot renunța oricând.
- **Checkout (data minimisation):** the label says "doar pentru WhatsApp", but `FormData` keeps the phone number even when `#whatsapp` is unticked. In the submit handler, after building `order`:
  ```js
  if (!order.whatsapp) delete order.phone;
  ```

## Nits (not blocking)

- Store the early-start request as `cerere_incepere: true/false`, with the text version and a timestamp, not just `early: 'on'`. The email tool field already expects that name.
- When the early-start checkbox is required, say so before submit: add "(obligatoriu, cursul începe în mai puțin de 14 zile)" to the label, or show a hint.
- Buyers from 11 to 17 January who leave the checkbox unticked still get D2 and the early-bird 1:1 inside their 14 days. There's no cost exposure, because the 199-lei rule only charges for live sessions. It's tidier to send them after `data_limita_retragere`.
- Add the controller to the dialog fine print: "Datele le folosește LUCID LABS S.R.L. doar pentru ce ai bifat."

With fixes 1–4 in place, this axis is a **9**, pending the lawyer and owner items listed in round 1.
