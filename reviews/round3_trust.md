# Round 3: trust, pricing and compliance re-score

Reviewed 27 November 2026, after `reviews/round2_changes.md`. Re-read: `index.html`, `inscriere.html`, `firma.html`, `plan.html`, `confirmare.html`, `funnel.js`, `funnel/emails.md`.

**Not scored**, as before: the Adobe owner decisions, and all pending owner data and decisions. This is a risk review, not legal advice.

## Scores

| Area | R1 | R2 | **R3** |
|---|---|---|---|
| **Overall** | 6 | 7.5 | **8** |
| Trust signals | 6.5 | 7.5 | 8 |
| Price clarity | 7 | 8 | 8.5 |
| Legal and consent safety | 4.5 | 6.5 | 7.5 |
| Honesty of urgency | 7.5 | 8.5 | 9 |
| B2B readiness | 6 | 7.5 | 8.5 |

**Verified as fixed:**
- The consent box sits above the button, with no frequency promise.
- The later opt-in on `plan.html` works.
- The transfer hold is capped at 31 January.
- The `firma.html` pro forma respects the close date and seats.
- Claude Pro is "cam 200 de lei" on all pages.
- The certificate is "emis de noi (nu e o diplomă acreditată)".
- The checkout has a 14-day line and a privacy link.

## Remaining blockers for 9 (4 items, all copy)

### 1. D1: the rule is in the header, but the e-mail body doesn't follow it (`funnel/emails.md`, D1)
The new rule says D1 must include the 14-day right, the T&C and form, and the instalment rule. But the D1 body still:
- has no withdrawal sentence;
- still has `[DACĂ plan_rate] [DE CONFIRMAT: …]`;
- still says "Claude Pro, cam 100 de lei pe lună".

Whoever pastes D1 into the e-mail tool will send it as is.

**Change.** Replace the refund paragraph and the `[DE CONFIRMAT]` line with:
```
Încă un lucru, ca să știi de la început. Ai dreptul legal să te retragi în 14 zile de la înscriere, fără să spui de ce. În plus, dacă renunți înainte de a șasea sesiune, joi, 18 februarie, la 19:00, îți dăm toți banii înapoi, în 5 zile lucrătoare. Ne scrii un e-mail și atât.
[DACĂ plan_rate] Dacă plătești în rate și renunți până atunci, îți returnăm ce ai plătit și nu mai plătești ratele rămase. [/DACĂ]
Termenii pe care i-ai acceptat și formularul de retragere sunt atașați la acest e-mail.
```

In step 4, change:

| Current | Replace with |
|---|---|
| "Abonamentul Claude Pro, cam 100 de lei pe lună." | "Abonamentul Claude Pro, cam 100 de lei pe lună, deci cam 200 de lei pe durata cursului." |

### 2. Abandoned-cart and next-cohort e-mails ignore consent (`funnel/emails.md`, section C and automations 6–7)
- **Section C.** The checkout now promises "îți putem trimite **un memento**", but section C still sends C1, C2 and C3 to every abandoner. The consent rule covers only A and B.
- **Automations.** Automations 6 (refund) and 7 (close) add `lista_grupa_urmatoare` to everyone, including people who never opted in.

**Change.**
- **Section C header:** add
  > **Consent.** C1 goes to every abandoner (it's the one reminder the checkout mentions). C2 and C3 go only to contacts with `marketing = true`.
- **Automation 6:**
  > Remove `a_cumparat`, stop D and D-rate. Add `lista_grupa_urmatoare` only if `marketing = true`.
- **Automation 7:**
  > Pause A7, A8 and C. Add `lista_grupa_urmatoare` to non-buyers with `marketing = true`.

### 3. The checkout privacy line says "doar", which is inaccurate (`inscriere.html`)
"Datele tale le folosim doar pentru înscriere și factură." The same form also uses the e-mail for:
- Zoom links and recordings;
- the abandoned-cart reminder;
- WhatsApp reminders.

A "doar" that isn't true is the kind of line a lawyer strikes.

**Change:**
```
Folosim datele tale pentru înscriere, factură și mesajele despre curs, inclusiv un memento dacă nu termini înscrierea. Confidențialitate
```

### 4. "Fără risc" is an absolute claim (`index.html`, price lede)
"Primele cinci sesiuni sunt fără risc: dacă renunți, îți dăm banii înapoi."

It isn't literally true: the Claude Pro subscription (about 200 lei, paid to Anthropic) and the buyer's time aren't refunded. A "risk-free" claim with exceptions is a classic misleading-claim target under the UCPD.

**Change:**
```
15 ore live și 10 teme corectate de noi. Dacă renunți în primele cinci sesiuni, îți dăm toți banii înapoi.
```

## Nit, not blocking
- `funnel.js` `COHORT.claudePro` still reads "cam 100 de lei pe lună" and nothing renders it. Update it to "cam 200 de lei pe toată durata cursului" or delete it, so it can't bring the old figure back.

With items 1–4 done, plus the pending owner data and lawyer-checked legal pages, this is a **9**.
