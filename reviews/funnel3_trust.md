# Funnel review 3: trust, pricing and RO/EU consumer compliance

Re-checked on 27 November 2026, against the files on disk (all saved at 12:09). This is a risk review, not legal advice. Lawyer and owner items are left out, as in rounds 1 and 2.

## Score: 8.5 / 10 (round 2: 8)

| Criterion | R2 | **R3** |
|---|---|---|
| Withdrawal and pre-contract info | 8.5 | **9** |
| GDPR and phone consent | 8.5 | **8.5** |
| Price, instalments, VAT | 7.5 | **9** |
| Certificate honesty | 7 | **7.5** |
| Emails (D1, C and the rest) | 9 | **9** |
| Trust signals | 8.5 | **8.5** |

## Verified as fixed

- **Instalment date:** `inscriere.html` line 232 now caps the date at month-end. 31 January gives 28 February, and 30 January gives 28 February. ✔
- **"de la plată":** `funnel.js` `COHORT.refund` says "…în 14 zile de la plată…", which matches D1. ✔
- **Checkout phone:** the submit handler has `if (!$('#whatsapp').checked) delete order.phone;`, and the WhatsApp tick says "Pot renunța oricând". ✔
- **Certificate on the checkout summary:** line 157 has "(emis de LUCID LABS S.R.L., fără recunoaștere ANC)". It's also qualified in `firma.html` and in every email (A7, A8, B4 and the rules). ✔
- **Early-start checkbox:** the text matches D1 ("după prima sesiune… câte 199 de lei pe sesiune"), and so does the error message. ✔
- **D1:** the withdrawal paragraph is correct:
  - the deadline date runs from payment;
  - contact by email or the form;
  - a refund within 14 days by the same method;
  - the 199-lei clause only when `cerere_incepere`;
  - a cancelled second instalment for instalment buyers;
  - a separate company variant;
  - the T&C and form attached.
  
  There's no refund promise. ✔
- **C emails:**
  - C1 is the one reminder disclosed at checkout.
  - C2 and C3 require `marketing = true`.
  - All three exclude `proforma_trimisa`, exit on payment and stop at close.
  - C3 is honest ("se rezervă doar după plată").
  - There's no fake urgency and no refund wording. ✔

## Remaining blockers for 9 (fixable by us)

**1. The dialog's phone tick still doesn't say consent can be withdrawn (GDPR art. 7(3))**
- **Where:** `index.html` line 804, `#phoneTick`. The text is unchanged: "Vreau să vorbim despre curs la telefon sau pe WhatsApp." The round 2 fix landed only on the checkout.
- **Fix:**
  > Vreau să vorbim despre curs la telefon sau pe WhatsApp. Pot renunța oricând.

**2. The certificate still appears without the qualifier in three places, all outside the checkout**

| Where | Current | Replace with |
|---|---|---|
| `index.html` line 866, price list | `Proiectul final și certificatul de absolvire` | `Proiectul final și certificatul de absolvire LUCID LABS (fără recunoaștere ANC)` |
| `index.html` line 1314, FAQ "Pot plăti în rate…" | `…primești certificatul de absolvire AI la lucru.` | `…primești certificatul de absolvire emis de LUCID LABS S.R.L. (fără recunoaștere națională ANC).` |
| `plan.html` line 151, bridge lede | `…și certificat de absolvire la final.` | `…și certificat de absolvire la final, emis de LUCID LABS S.R.L. (fără recunoaștere ANC).` |

**3. `data_rata_2` has no rule in the email tool configuration**
- **Where:** `funnel/emails.md` line 1602
- **Problem:** the checkout now shows a capped date, but nothing tells whoever sets up Stripe and the email tool to use the same rule. That leaves D1 and D-rate free to show a different date.
- **Fix:** append to the field list:
  > `data_rata_2` (the payment date + 1 month, capped at the last day of that month, exactly as the checkout shows it; the Stripe schedule uses the same date)

With these three in place, this axis scores **9**, pending the lawyer and owner items.

## Nit (not blocking)

- Store the early-start request as `cerere_incepere: true/false`, with the text version and a timestamp. Today `FormData` saves `early: 'on'` or nothing.
