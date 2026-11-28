# Round 2: trust, pricing and compliance re-score

Reviewed 27 November 2026, after `reviews/round1_changes.md`. Re-read: `index.html`, `inscriere.html`, `firma.html`, `plan.html`, `confirmare.html`, `funnel.js`, `funnel/emails.md`.

**Not scored**, per the coordinator:
- the Adobe "not affiliated" line and the Singularity superlative (owner decisions);
- everything listed as pending owner data or decisions: portraits and LinkedIn, company identifiers, the payment processor, T&C and privacy pages, the SAL pictogram, the cookie banner, self-hosted fonts, 990 vs 1,000 for the last instalment, the bonus, weekend answers, team pricing.

This is a risk review, not legal advice.

## Scores

| Area | Round 1 | Round 2 |
|---|---|---|
| **Overall** | 6 | **7.5** |
| Trust signals | 6.5 | 7.5 |
| Price clarity | 7 | 8 |
| Legal and consent safety | 4.5 | 6.5 |
| Honesty of urgency | 7.5 | 8.5 |
| B2B readiness | 6 | 7.5 |

**Fixed well:**
- One refund cutoff (18 February, 19:00), including the rule for remaining instalments.
- The 14-day withdrawal line at checkout.
- "Am citit și accept".
- Auto-debit disclosed before payment.
- The 3,000 total shown in the checkout summary.
- An unticked marketing box in the dialog.
- Checkout blocked after close or when sold out.
- Net price on the company page, and a conditional tax note.

## What still blocks a 9 (7 items, all copy or small JS)

### 1. The new consent box isn't wired to the e-mails (`funnel/emails.md`)
The dialog promises that the plan comes either way and that course e-mails are opt-in. `index.html` stores `marketing: true/false`, but every sequence still targets "every lead who has not bought". Sending A1–B8 to people who left the box unticked breaks the promise on the form.

**Change:**
- Add the contact field `acord_marketing` (true/false, with a timestamp and the exact wording shown).
- **Segments:**
  - A1–A8, all B e-mails and `lista_grupa_urmatoare`: only `acord_marketing = true`.
  - Unticked leads get A0 only.
  - In A0, the `[DACĂ opt-in între 7 și 31 ianuarie]` course paragraph also requires `acord_marketing = true`.
- **"Global settings":** replace "Marketing consent recorded at opt-in (GDPR)" with "Only contacts with `acord_marketing = true` receive A1–A8, B and next-cohort e-mails."

### 2. The frequency stated in the consent box is wrong, and the box sits below the button (`index.html` `#planDialog`)
**Frequency.** "Cel mult două pe săptămână" doesn't match the schedule:
- the first week of A sends day 0, 1, 3 and 5 (four e-mails);
- the compressed window version sends four in five days;
- 25–31 January sends B5, B6, B7 and B7b (four).

Consent based on a false description is weak, and B8 also keeps people for future cohorts, which the box doesn't mention.

**Placement.** The box is placed *after* "Trimite-mi planul", so on a phone people submit before they see it.

**Change:** move the box and the fine print above the submit button, and use:
```
☐ Vreau și e-mailurile despre curs: exemple, programa, data de start și anunțul grupelor următoare. Cam 2–3 pe săptămână până la start; în ultima săptămână de înscrieri, aproape zilnic.
Planul îl primești oricum. Te dezabonezi oricând, cu un clic. Confidențialitate
```
Or keep "cel mult două pe săptămână" and cut the schedule to match: drop B7b, and merge B5/B6 and A1/A2.

### 3. Checkout: no privacy notice, and the abandoned-cart hint contradicts the e-mails (`inscriere.html`, emails C1–C3)
- **Privacy notice.** There's still no privacy link at the point of collection (GDPR art. 13).
- **Contradiction.** The hint promises "îți putem scrie **o dată**", but C1, C2 and C3 are three e-mails.

**Change:**
- **Under the pay button**, above `.secure`:
  ```
  Folosim datele tale pentru înscriere, factură și mesajele despre curs. Detalii în Politica de confidențialitate.
  ```
- **E-mails:** keep only C1 for people without `acord_marketing`. Send C2 and C3 only to `acord_marketing = true`.
- **Or** change the hint to:
  ```
  Dacă nu termini înscrierea, îți scriem de cel mult trei ori, ca să te ajutăm.
  ```

### 4. The purchase e-mail (D1) doesn't carry the withdrawal information, and still has `[DE CONFIRMAT]` (`funnel/emails.md` D1)
OUG 34/2014 requires a confirmation on a durable medium that includes the withdrawal information. Without it, the 12-month extension risk comes back. The instalment rule is already decided on the site, but D1 still marks it as pending.

**Change:**
- Replace D1's refund paragraph and the `[DE CONFIRMAT]` line with:
  ```
  Încă un lucru, ca să știi de la început. Ai dreptul legal să te retragi în 14 zile de la înscriere, fără să spui de ce. În plus, dacă renunți înainte de a șasea sesiune, joi, 18 februarie, la 19:00, îți dăm toți banii înapoi, în 5 zile lucrătoare. Ne scrii un e-mail și atât.
  [DACĂ plan_rate] Dacă plătești în rate și renunți până atunci, îți returnăm ce ai plătit și nu mai plătești ratele rămase. [/DACĂ]
  Termenii pe care i-ai acceptat și formularul de retragere sunt atașați la acest e-mail.
  ```
- **Checkout line:** "în 14 zile" → "în 14 zile de la înscriere".

### 5. A transfer can still extend the close (`inscriere.html`, `firma.html`)
- **Unlimited hold.** "Îți păstrăm locul 3 zile lucrătoare" has no cap. A proforma requested on 29 January holds a seat until 3 February, which contradicts B6's "Nu prelungim termenul".
- **Ungated form.** The `firma.html` proforma form ignores `enrollOpen()` and `seatsLeft`.

**Change:**
- **Transfer option:**
  ```
  Îți trimitem proforma pe e-mail și îți păstrăm locul 3 zile lucrătoare, dar cel mult până duminică, 31 ianuarie, la 23:59. Locul e al tău când plătești proforma.
  ```
- **`firma.html` "Prin transfer":**
  ```
  Ceri proforma aici sau la înscriere. Păstrăm locul 3 zile lucrătoare, dar cel mult până pe 31 ianuarie, la 23:59.
  ```
- **`firma.html` submit:** apply the same guard as checkout (`!F.enrollOpen() || seatsLeft <= 0`), showing:
  ```
  Înscrierile pentru grupa din februarie s-au închis.
  ```

### 6. The Claude Pro cost differs between the landing page and the checkout (`inscriere.html`, `firma.html`, FAQ, `confirmare.html`, `funnel.js`, e-mails)
The price card now says "cam 200 de lei pe toată durata cursului". The checkout summary, `firma.html` (page and boss e-mail), the FAQ, `confirmare.html` and A4, A7, B4, B6, D1 still say "cam 100 de lei pe lună … cât durează cursul". The checkout figure is the one people act on, and it reads as about 100.

**Change:**
- Set `COHORT.claudePro = 'cam 200 de lei în total (două luni de abonament)'` and render it on every page.
- **Checkout `.extra`:**
  ```
  Separat: abonamentul Claude Pro, plătit direct către Anthropic, cam 200 de lei în total (două luni). Îți arătăm cum îl faci înainte de start.
  ```
- **FAQ, firma and e-mails:** "cam 100 de lei pe lună, cât durează cursul" → "cam 100 de lei pe lună; pentru curs îți trebuie două luni, deci cam 200 de lei".

### 7. "Certificat de participare" needs one qualifier, and the e-mails still say "adeverință" (`firma.html`, FAQ, e-mails A7, A8, B4)
To an HR department, a "certificat" suggests accredited training. Many companies have to document training under the Labour Code and will ask.

**Change:**
- Use one term everywhere, e-mails included: "certificat de participare". Replace "adeverința/adeverință de participare" in A7, A8 and B4.
- **On `firma.html`:**
  ```
  La final, primești un certificat de participare emis de noi (nu e o calificare acreditată ANC).
  ```

## Notes, not scored
- **Adobe.** I'd still recommend an independence line for the ads. Meta reviews brand references, and a source for "cel mai folosit" protects the owners if challenged. This is the owner's call.
- **Bonus wording.** If the bonus ships, "Până duminică, 17 ianuarie: 30 de minute doar cu noi…" still needs to say who qualifies. Suggested: "Dacă plătești până duminică, 17 ianuarie, la 23:59: …"
- **Price card.** The guarantee line could carry the time ("…înainte de a șasea sesiune, joi, 18 februarie, la 19:00"). It's consistent as is, so this is optional.

With items 1–7 done, and the owner data and legal pages in place, this is a **9**.
