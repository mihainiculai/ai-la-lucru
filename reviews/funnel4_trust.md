# Funnel review 4: trust, pricing and RO/EU consumer compliance

Re-checked on 27 November 2026, against `reviews/funnel3_changes.md` and the files on disk. This is a risk review, not legal advice.

## Score: 9 / 10 (round 3: 8.5)

| Criterion | R3 | **R4** |
|---|---|---|
| Withdrawal and pre-contract info | 9 | **9** |
| GDPR and phone consent | 8.5 | **9** |
| Price, instalments, VAT | 9 | **9** |
| Certificate honesty | 7.5 | **9** |
| Emails | 9 | **9** |
| Trust signals | 8.5 | **8.5** |

## Verified as fixed

- **Phone tick** (`index.html` line 804): "Vreau să vorbim despre curs la telefon sau pe WhatsApp. Pot renunța oricând." ✔
- **Certificate qualifier** is now on every page:
  - price list, line 866: "(emis de noi, fără recunoaștere ANC)"
  - FAQ, line 1314: "emis de LUCID LABS S.R.L., fără recunoaștere ANC"
  - plan bridge, line 151
  - checkout summary, line 157
  - `firma.html`
  - every email mention (lines 20, 688, 714, 741, 1013, 1105)
  
  "Emis de noi" is fine on the site pages, because the footer names LUCID LABS S.R.L. ✔
- **`data_rata_2`** (`emails.md` line 1602): payment date + 1 month, capped at month-end, the same as the checkout and the Stripe schedule. ✔
- **Marketing consent text** now states the real frequency, which is more transparent than before. ✔

## Remaining blockers for 9 (fixable by us)

**None.**

The 9 still depends on the lawyer and owner items from round 1:
- the T&C, withdrawal and privacy pages, with the withdrawal form;
- the lawyer confirming the early-start wording and the 199 lei/session rule;
- the SAL pictogram;
- the cookie banner before any pixel;
- the IBAN and the real contact details.

## Nits (optional)

- In the profession-specific consent text ("Vreau și e-mailurile pentru avocați: …"), keep the word "curs" so the purpose is explicit. For example: "Vreau și e-mailurile despre curs, pentru avocați: …".
- That consent text now changes with the job chip, so save the exact text shown at sign-up (or a version ID) with the consent record.
- Store the early-start request as `cerere_incepere: true/false`, with the text version and a timestamp. Today it saves `early: 'on'`.
