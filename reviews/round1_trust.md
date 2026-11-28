# Round 1: trust, pricing and Romanian/EU compliance review

Reviewed 27 November 2026. Pages: `index.html` (price card, FAQ, footer, `#planDialog`), `plan.html`, `inscriere.html`, `confirmare.html`, `firma.html`, `funnel.js` (`COHORT`), `funnel/emails.md`, `funnel/README.md`, `reviews/funnel_research.md`, screenshots in `shots/review1/`.

This is a risk review, not legal advice. Where I propose wording, it is the *safer* wording; the T&C, refund policy and privacy policy still need a Romanian lawyer before ads go live. Placeholders (`[Firma SRL]`, CUI, e-mail, phone, `[procesator]`) were **not** scored down; they are listed in section 4.

---

## 1. Overall score: **6 / 10**

The honesty instincts are better than almost any Romanian course page I've seen:
- a real close date, and a seat-count email that only goes out when the number is true;
- no fake testimonials, and the B2 email even says "grupa din februarie e prima";
- a bonus instead of a fake discount;
- the refund rule next to the pay button;
- VAT shown, the 3 × 1,000 total stated, and the Claude Pro cost disclosed.

What keeps it at 6 is the legal plumbing, not the tone:
- The statutory 14-day withdrawal right is never mentioned.
- The refund cutoff is worded two different ways.
- Marketing consent is bundled into the free plan.
- The checkout has no privacy notice, but captures the e-mail on blur for abandoned-cart e-mails.
- The instalment terms (auto-debit, what happens after a refund or after session 6) are undecided.
- The company tax claim is too broad.
- Nothing says the course is independent of Adobe.

All of these are fixable in copy and a few lines of JS.

## 2. Scores

| Area | Score | One-line reason |
|---|---|---|
| Trust signals | **6.5** | Named founders, refund next to the button, ANPC links, no fake proof. But: no photos, surnames or LinkedIn, no "independent of Adobe" line, no "this is the first cohort" on the site, and SAL is a text chip, not the pictogram. |
| Price clarity | **7** | VAT inclusive, the instalment total is on the landing page, and Claude Pro is disclosed. But: the checkout summary hides the 3,000 total, auto-debit isn't said before payment, Claude Pro is understated (it's really about 2 months), "fără costuri ascunse" sits next to an extra cost, and there's no net price for companies. |
| Legal and consent safety | **4.5** | No 14-day withdrawal info (risk: the withdrawal period extends by 12 months). Bundled marketing consent with no privacy link. Checkout e-mail captured without notice. Tax claim. No cookie consent layer planned for the pixel. Google Fonts from Google's CDN. |
| Honesty of urgency | **7.5** | Close date and seat rules are exemplary in the e-mails. But: the checkout still accepts orders after close and when sold out, a proforma "hold" can run past close, and the bonus is live while marked "proposal". |
| B2B readiness | **6** | Proforma, CUI, e-Factura, an e-mail for the boss, invoices per instalment. Missing: net + VAT breakdown, supplier ID block, refund/storno rule for companies, participant names on the proforma, accurate certificate wording, a safe tax line. |

---

## 3. Ranked issues

Severity key: **B** = blocker for a 9, **I** = important, **N** = nit.

### B1. The statutory 14-day right of withdrawal is missing everywhere (B)
**Pages:** `inscriere.html`, `index.html` FAQ, `confirmare.html`, the D1 e-mail, and the T&C/refund-policy stubs.

OUG 34/2014 requires the withdrawal information *before* the contract and on a durable medium *after* it, plus the model withdrawal form. If that information is missing, the withdrawal period is extended by 12 months. In practice a student could then ask for their money back after the course has ended.

Your commercial guarantee (until 18 February) always runs longer than the statutory 14 days. Even the latest enrollee (31 January) has a statutory window only until 14 February. So stating the legal right costs you nothing, and leaving it out creates real exposure.

**Change:**
- **Checkout,** under the pay button, replacing `#refundLine` (driven from `COHORT.refund`; see B2 for the canonical sentence):
  > **Banii înapoi.** Dacă renunți până joi, 18 februarie 2027, la ora 19:00 (înainte de sesiunea a șasea), îți returnăm tot ce ai plătit, în cel mult 5 zile lucrătoare de la e-mailul tău. Separat, legea îți dă 14 zile de la înscriere ca să te retragi fără niciun motiv. [Politica de rambursare și formularul de retragere]
- **FAQ:** add a question.
  > **Ce drept de retragere am?** Ca orice cumpărător online, ai 14 zile de la înscriere ca să renunți, fără să ne spui de ce (OUG 34/2014). Garanția noastră merge mai departe: îți dăm toți banii înapoi până la sesiunea a șasea, joi, 18 februarie 2027, ora 19:00. Ne scrii la salut@[domeniu].ro sau folosești formularul de retragere.
- **D1 e-mail and the purchase confirmation:** attach or link the T&C and the withdrawal form (OUG 34/2014, Annex 1 B), and repeat both rules.
- **Refund-policy page:** state that the refund goes back by the same payment method, within 14 days at the latest (you promise 5 working days, which is better).

### B2. The refund cutoff is worded two ways, and the details are undefined (B)
**Pages:** `index.html` price card and FAQ, `funnel.js` `COHORT.refund`, `firma.html` e-mail, and e-mails A7, A8, B3, B4, B6, C2, D1, D4.

- **Checkout and confirmation:** "înainte de a șasea sesiune (joi, 18 februarie)". That means until 19:00 on the 18th.
- **E-mails A7, B4 and D1:** "înainte de a șasea sesiune, **adică înainte de joi, 18 februarie**". That means until 17 February at 23:59.

Someone who writes on 18 February at 10:00 is inside the rule on one reading and outside it on the other. That is the kind of ambiguity ANPC resolves in the consumer's favour.

The landing page also leaves several things undefined:
- how to ask (e-mail to what address?);
- the 5 working days, counted from when?
- what happens to unpaid instalments (marked `[DE CONFIRMAT]` in D1);
- what happens after session 6;
- whether the rule also applies when a company pays;
- what happens if a session is moved (then "the 6th session" moves too).

**Change:** use one canonical rule with a fixed date and time, everywhere.
- **`COHORT.refund`** (checkout, confirmation, refund policy):
  > Dacă renunți până joi, 18 februarie 2027, la ora 19:00 (înainte de sesiunea a șasea), îți returnăm tot ce ai plătit, în cel mult 5 zile lucrătoare de la e-mailul tău. Dacă plătești în rate, ratele rămase se anulează.
- **Price card, short form** (`index.html`, `.guarantee`):
  > Te răzgândești? Până joi, 18 februarie, ora 19:00, îți dăm toți banii înapoi.
- **FAQ "Și dacă nu mi se potrivește?":**
  > Ne scrii un e-mail până joi, 18 februarie 2027, la ora 19:00, când începe sesiunea a șasea, și îți returnăm tot ce ai plătit în cel mult 5 zile lucrătoare, pe același card sau în același cont. Dacă plătești în rate, ratele rămase se anulează. Regula e aceeași și când plătește firma.
- **E-mails A7, B4 and D1:** replace "adică înainte de joi, 18 februarie" with "adică până joi, 18 februarie, la ora 19:00".
- **T&C and the rates option:** add what happens afterwards, decided by the owners. Suggested:
  > După această dată nu mai returnăm banii, iar ratele rămase se plătesc în continuare.

### B3. The lead-dialog consent is bundled, understated and has no privacy link (B)
**Page:** `index.html` `#planDialog` (`.dlg-fine`). Also `plan.html` footer and the e-mail program.

Current text: "Îți mai scriem câteva e-mailuri despre AI la muncă și despre curs. Te dezabonezi cu un clic, din orice e-mail."

The problems:
1. Law 506/2004 (art. 12) requires *prior express* consent for commercial e-mail. Under GDPR art. 7(4), consent made a condition of getting the free plan is hard to call "freely given".
2. "Câteva" is not accurate. The program is A0–A8 (9 e-mails in 15 days), plus B1–B8 (up to 9 dated e-mails), plus the next-cohort list. Up to about 18 e-mails in two months is more than "a few".
3. There's no link to the privacy policy at the point of collection (GDPR art. 13).
4. The `plan.html` footer already says "Îți poți retrage acordul", which presumes a consent you never cleanly collected.

**Change (safest, recommended for a 9):** add an unticked, optional box. Deliver the plan either way.
```
☐ Da, vreau și e-mailurile despre AI la muncă și despre curs: cam două pe săptămână, până la începutul grupei din februarie, și apoi anunțul grupelor următoare. Mă pot dezabona oricând, cu un clic.
Planul ți-l trimitem oricum. Cum folosim datele: Politica de confidențialitate.
```
- Only tagged opt-ins enter A1–A8, B and the next-cohort list. People who don't tick get only A0 (the plan they asked for).
- Store the consent with a timestamp, the exact wording shown and the form ID.
- Expect a lower list size. This is the price of a clean list, and in Romania it's the safer side of ANSPDCP practice.

**Minimum fallback, if the owners accept more risk after asking a lawyer.** Keep it without a box, but make it explicit, add the privacy link and use double opt-in:
```
Primești planul și, apoi, cam două e-mailuri pe săptămână despre AI la muncă și despre curs, până la începutul grupei. Te dezabonezi cu un clic. Detalii în Politica de confidențialitate.
```

### B4. Checkout: no privacy notice, e-mail captured on blur, and "Am citit" instead of "accept" (B)
**Page:** `inscriere.html`, and e-mails C1–C3.

- **Silent capture.** The e-mail is stored on `blur` and starts C1–C3 with no notice. C2 and C3 are persuasive, so they count as marketing. Abandoners are not customers, so the Law 506/2004 "soft opt-in" for existing customers doesn't cover them.
- **Terms checkbox.** "Am citit Termenii și condițiile și Politica de rambursare" records that the buyer read the terms, not that they accepted them.
- **No privacy policy link** anywhere in checkout.

**Change:**
- **E-mail hint** (`#email-hint`):
  > Aici primești factura, linkurile de Zoom și înregistrările. Dacă nu termini înscrierea, îți putem scrie de cel mult trei ori ca să te ajutăm s-o termini.
- **Terms checkbox:**
  > Am citit și accept [Termenii și condițiile]. Am înțeles [Politica de rambursare] și dreptul de retragere de 14 zile.
- **One line under the pay box (information, not a checkbox):**
  > Folosim datele tale pentru înscriere, factură și mesajele legate de curs. Detalii în [Politica de confidențialitate].
- **E-mails:** keep C1 as the service reminder. Make C2 and C3 conditional on marketing consent, or accept and document the legitimate-interest risk with a lawyer.
- **Refunded buyers:** don't move them to `lista_grupa_urmatoare` (automation 6) unless they consented to marketing.

### B5. Instalments: auto-debit not disclosed before payment, total hidden, refund rule undecided, and a 10-lei cost of credit (B)
**Pages:** `inscriere.html` (rates option and summary), `confirmare.html`, `firma.html`, D1, D-rate.

- **Auto-debit.** The checkout says "1.000 lei acum, apoi peste o lună și peste două luni". Only the confirmation page reveals "se plătesc automat de pe card". Merchant-initiated card charges need the buyer's clear agreement *before* the first payment.
- **Hidden total.** In rates mode the summary shows "Plătești azi 1.000 lei" and "3 × 1.000 lei". The 3,000 total and the 10-lei difference appear only on the landing page.
- **Credit risk.** 3 × 1,000 = 3,000 against a cash price of 2,990. That 10-lei difference is a cost of paying in instalments. It can pull the plan toward consumer-credit rules: the transposition of Directive 2023/2225 applies from 20 November 2026 and narrows the old exemptions. Zero cost removes the question entirely.

**Change:**
- **Best option:** make the instalments add up to exactly 2,990. Rates option text:
  > **În 3 rate** · 1.000 lei azi, 1.000 lei pe [data] și 990 lei pe [data]. Fără dobândă și fără costuri în plus: totalul e tot 2.990 lei.
  - If you keep 3 × 1,000, add a summary row "Total, în 3 rate: 3.000 lei (cu 10 lei mai mult decât integral)". Ask the lawyer whether the instalment plan then needs credit disclosures.
- **Above the pay button,** when rates are selected:
  > Plătind prima rată, ești de acord ca ratele 2 și 3 să fie retrase automat de pe același card, pe [data] și [data]. Îți scriem cu 3 zile înainte de fiecare. Poți schimba cardul oricând.
- **Decide and print the refund rule for instalments:** "Dacă renunți până pe 18 februarie, ora 19:00, îți returnăm ratele plătite și le anulăm pe cele rămase." Remove `[DE CONFIRMAT]` from D1.
- **Third instalment for late enrollees:** someone who enrolls on 31 January pays the 3rd rate around 31 March, after the course ends on 4 March. State the actual dates at checkout, computed from today.

### B6. The tax claim on `firma.html` is too broad (B)
**Page:** `firma.html` `.note`.

Current text: "Codul fiscal o tratează de regulă ca deductibilă pentru firmă și neimpozabilă pentru angajat."

The claim holds only under conditions:
- **Employee side:** not taxable only when the employer pays for training *related to the employee's work for that employer*, and the participant is an employee. A collaborator or a PFA doesn't qualify.
- **Company side:** most small Romanian SRLs are micro-enterprises taxed on revenue, so "deductible" doesn't apply to them.

A finance person who reads "deductibilă" and is a micro-enterprise will feel misled.

**Change:**
> Multe firme trec un astfel de curs la pregătirea profesională a angajaților. Când cursul are legătură cu postul angajatului, de regulă nu e venit impozabil pentru el, iar la firmele care plătesc impozit pe profit cheltuiala e, în general, deductibilă. Microîntreprinderile plătesc impozit pe venit, deci deducerea nu le privește. Tratamentul exact îl confirmă contabilul firmei.

If you want zero risk, use a shorter version:
> Tratamentul fiscal depinde de tipul firmei și de legătura cursului cu postul. Întrebați contabilul firmei.

### B7. Adobe: implied association, an unverifiable superlative and possible employer confidentiality (B)
**Pages:** `index.html` (H1, meta description, hero, founders, lesson 8), `firma.html`, `inscriere.html` summary, e-mails A5 and A6.

"Inginer AI la Adobe" is a factual job title and is fine. The risks are elsewhere:
- **Implied association.** The H1 "alături de doi ingineri de la Adobe" is the main hook (and will be the ad hook), and nothing says the course is independent. That can read as Adobe-backed.
- **Unproven superlative.** "Cel mai folosit agent AI intern de la Adobe" (`index.html`, `firma.html`, A5, A6, lesson 8) can't be substantiated publicly. Under the UCPD, a claim you can't back up is misleading.
- **Confidentiality.** "Povestea lui Singularity" as a lesson discloses internal Adobe information. Check the employment contract (outside activities, confidentiality, IP, use of the employer's name) and get written OK.

**Change:**
- **Footer of every page, and the T&C:**
  > AI la lucru este un curs independent, organizat de [Firma SRL]. Nu este afiliat, sponsorizat sau aprobat de Adobe. Adobe este marcă înregistrată a Adobe Inc. Claude este marcă a Anthropic; nu suntem afiliați Anthropic.
- **Replace the superlative** everywhere unless Adobe approves it in writing:
  > A construit Singularity, un agent AI folosit intern la Adobe.
- **Lesson 8:** "Plus povestea lui Singularity" → "Plus cum am dus un agent AI de la prototip la colegi, într-o firmă mare." Unless approved.
- **Credentials:** use the exact degree titles (e.g. the precise ASE and Bocconi programme names), not "Master în AI".

### B8. Close date and seat cap are not enforced by the flow (B)
**Pages:** `inscriere.html`, `index.html`, `plan.html`, `funnel.js`.

- **After close:** `enrollOpen()` only rewrites `#closeLine`, and the form still submits. The index page, sticky bar and `plan.html` still say "Rezervă-ți locul". Meanwhile B6 promises "Nu prelungim termenul". If a sale goes through on 2 February, the deadline was fake.
- **Sold out:** there's no state for it. If `seatsLeft === 0` the checkout still sells a 21st seat, which breaks "doar 20 de locuri".
- **Proforma holds:** "Păstrăm locul 3 zile lucrătoare". A proforma requested on 29 January holds a seat until 3 February, after both the close and the first session.

**Change:**
- **When `!enrollOpen()` or `seatsLeft === 0`:**
  - disable the form;
  - change every "Rezervă-ți locul" CTA to "Intră pe lista pentru grupa următoare";
  - on checkout, show:
    > Înscrierile pentru grupa din februarie s-au închis [sau: Toate cele 20 de locuri s-au ocupat]. Lasă-ne e-mailul și îți scriem primii când deschidem grupa următoare.
- **Proforma rule** (transfer option and `firma.html`):
  > Locul e rezervat 3 zile lucrătoare, dar cel târziu până duminică, 31 ianuarie, la 23:59. Comanda devine fermă abia când plătești proforma; dacă nu o plătești, rezervarea expiră, fără alte obligații.
- **Seat count:** count unpaid proforma holds toward `seatsLeft` while they're active, so you never sell seat 21 against a pending transfer.

### B9. A cookie consent layer must come before GA4 / Meta Pixel / CAPI; self-host the fonts (B, before any ad spend)
**Pages:** all.

The tracking is a `dataLayer` stub today. Once GA4 and the Meta Pixel go in, you need a consent banner:
- "Refuz" must be as easy as "Accept";
- nothing non-essential loads before consent;
- Meta's Conversions API must respect the same choice.

Google Fonts loads from `fonts.googleapis.com` on every page, which sends visitor IPs to Google without consent (the line taken by LG München in 2022). Self-host Hanken Grotesk and Newsreader instead. It's also faster.

E-mail open tracking (used by B7b) belongs in the privacy policy.

### B10. Purchase confirmation on a durable medium (B)
**Pages:** `confirmare.html`, D1.

D1 must contain, or attach:
- the order summary (price, VAT, instalment dates);
- the T&C version accepted;
- the withdrawal information and form;
- the refund guarantee;
- the seller's identity.

The page itself is fine. Add one line under the refund text:
> Termenii acceptați și formularul de retragere sunt în e-mailul de confirmare.

---

### I1. Claude Pro cost is understated, and the price headline contradicts it (I)
**Pages:** `index.html` (price card H2 and fine print, FAQ), `inscriere.html` `.extra`, `firma.html`, `confirmare.html`, e-mails.

- **Duration.** "Cam 100 de lei pe lună, cât durează cursul" reads as one month. But setup is about 25–28 January and the course runs 2 February – 4 March. Your own D2 e-mail says "îți ajung, de obicei, două luni".
- **Price.** The subscription is billed in USD/EUR plus 21% VAT. Check today's figure; it's likely closer to 110 lei.
- **Headline.** "Un singur preț, fără costuri ascunse." sits right above a second cost and a 10-lei instalment surcharge. It's disclosed, but the headline over-promises.

**Change:**
- **H2:** "Un preț, spus întreg." or "Tot ce plătești, spus de la început."
- **Fine print:**
  > Separat: abonamentul Claude Pro, plătit direct către Anthropic, cam 110 lei pe lună. Pentru curs îți trebuie, de obicei, 2 luni (cam 220 de lei). Planul gratuit nu ajunge pentru agenți.
- Apply the same wording in checkout, `firma.html`, FAQ, A7, B4, B6, D1 and D2. Put the number in `COHORT.claudePro` and render it from there.

### I2. B2B: net price, supplier identity, company refunds, participant names, certificate wording (I)
**Pages:** `firma.html`, the `inscriere.html` company branch, the e-mail for the boss.

**Prices:**
- Finance teams think net. Show: "2.990 lei cu TVA (2.471,07 lei + TVA 21% 518,93 lei). În 3 rate: câte o factură pentru fiecare plată."
- Add the same to the boss e-mail: "Costul e de 2.990 lei cu TVA inclus (2.471,07 lei fără TVA)…"
- If you keep 3 × 1,000, give the per-instalment VAT too.

**Supplier block** on `firma.html` (purchasing needs it to onboard a vendor):
> **Furnizor:** [Firma SRL] · CUI [RO…] · Reg. Com. [J…] · [sediul] · [plătitor / neplătitor de TVA] · IBAN [ … ], [banca] · Facturile se transmit prin RO e-Factura.

**Refunds for companies:**
> Garanția se aplică și când plătește firma: banii se întorc în contul din care s-a plătit, pe baza unei facturi de stornare transmise prin e-Factura.

**Proforma form:**
- Add "Numele participanților" (one per seat) and a contact person.
- Note that seats count toward the 20.
- Change "Pentru mai mult de 5 colegi, scrie-ne: facem o grupă separată" to "…ne scrieți și vedem împreună o grupă separată". A promise you may not keep is itself a risk.

**Certificate wording:**
- Pick one term. The FAQ and e-mails say "adeverință de participare"; `firma.html` says "certificat de participare".
- Add: "Adeverința nu este un certificat acreditat ANC."
- HR departments that need accredited training (Codul muncii, arts. 192–197) must know this before they approve.

### I3. The early-bird bonus is live while marked "proposal", and its condition is vague (I)
**Pages:** `funnel.js` (`bonus.enabled: true`), price card, checkout summary, `plan.html`, A7, B1, B3, D1.

- **Owner decision.** Decide before any traffic. Once a bonus is published, you must honour it for everyone who qualifies.
- **Vague wording.** "Până duminică, 17 ianuarie: o sesiune 1:1 de 30 de minute pentru proiectul tău." doesn't say who gets it or what counts as "enrolled": paid, or proforma requested?

**Change:**
> Bonus dacă plătești până duminică, 17 ianuarie, la 23:59: o sesiune 1:1 de 30 de minute cu unul dintre noi, ca să stabilim proiectul tău final. (Prin transfer: contează data la care ceri proforma, dacă o plătești în 3 zile lucrătoare.)

### I4. SAL: use the official pictogram, not a text chip (I)
**Pages:** all footers.

ANPC Order 449/2022 requires the **SAL pictogram** in the prescribed format, visible, linking to ANPC's SAL page. The 2026 draft amendment specifies a 250 × 50 px icon, per your research. The current footers show text chips "ANPC" and "SAL".

**Change:**
- Use the official image, linked to `https://anpc.ro/ce-este-sal/`, on every page, and keep it visible on checkout.
- Don't add the EU ODR/SOL link: that platform closed in July 2025.

### I5. What happens if the cohort is cancelled, moved, or a session is missed on your side (I)
**Pages:** `index.html` FAQ, T&C.

For a first cohort, a cautious buyer asks: "What if you don't fill it, or one of you gets sick?"

**Change (FAQ):**
> **Ce se întâmplă dacă grupa nu pornește sau se mută o sesiune?** Dacă anulăm grupa, îți dăm toți banii înapoi în 5 zile lucrătoare. Dacă mutăm o sesiune, te anunțăm cu cel puțin 48 de ore înainte și primești înregistrarea; termenul pentru banii înapoi rămâne joi, 18 februarie, ora 19:00.

### I6. Recordings and homework contain personal data, including your students' clients' data (I)
**Pages:** `index.html` ("primești înregistrarea"), T&C, privacy policy.

- **Recordings.** They show participants' faces and voices.
- **Homework.** It's done "pe un caz din munca ta". For lawyers and accountants this touches professional secrecy and client data you would then receive.

**Change.** In the T&C and privacy policy, plus one line in the "O săptămână din curs" step 1:
> Sesiunile se înregistrează și sunt disponibile doar celor din grupă, 6 luni. Dacă nu vrei să apari, ține camera oprită și scrie întrebările în chat.

In the homework rules:
> Temele ni le trimiți doar cu date anonimizate: fără nume de clienți, CNP, numere de dosar sau IBAN-uri.

### I7. Say on the site that this is the first cohort (I)
**Pages:** `index.html` FAQ (the B2 e-mail already says it).

A cautious buyer will notice there are no reviews. Saying why turns that into a trust signal.

**Change (FAQ):**
> **Câți au mai făcut cursul?** Grupa din februarie e prima, așa că nu avem încă păreri de la cursanți și nu inventăm. De aceea îți dăm toți banii înapoi până la a șasea sesiune: ai timp să vezi cum lucrăm înainte să decizi.

### I8. Real people: photos, full names, LinkedIn (I)
**Pages:** `index.html` hero and founders, checkout summary, `plan.html`.

Placeholders aside, there is no route to *verify* the founders.
- Add LinkedIn links on both founder cards ("Profilul pe LinkedIn").
- Add a real photo of each founder.
- If possible, add a 60-second video of the two of them explaining the course. For a 2,990-lei purchase from strangers, that does more than any badge.
- Link Lucid Labs to its site, if it has one.

### I9. WhatsApp opt-in and the phone field (I)
**Page:** `inscriere.html`.

The unticked, purpose-specific box is good. Fix the rest:
- **Purpose.** The phone field doesn't say what it's for. Hint text:
  > Îl folosim doar dacă e o problemă cu plata sau cu accesul.
- **Checkbox wording:**
  > Vreau pe WhatsApp mementouri înainte de sesiuni (doar atât, fără reclame). Pot renunța oricând, cu un mesaj „STOP”.
- **Validation.** If the box is ticked, require the phone number.
- **Records and policy.** Store the consent with a timestamp. Name WhatsApp (Meta) as a processor in the privacy policy.

### I10. Promises the two of you must be able to keep (I)
**Pages:** `index.html` ("Cu noi în fiecare zi" week view, steps), e-mails.

- **Feedback load.** "Feedback scris la fiecare temă, înainte de sesiunea următoare" with 20 students × 2 assignments a week means 40 written reviews a week, from two people with full-time jobs.
- **Weekend.** "Răspundem în grup și în weekend". Also "de obicei în aceeași zi", "în aceeași zi" (WhatsApp), and "Proforma ajunge … în aceeași zi lucrătoare".

A promise you miss becomes a misleading claim and a refund trigger. Keep only what you can staff. Otherwise:
- "Răspundem în grup în zilele lucrătoare."
- "Feedback scris la fiecare temă, în cel mult 2 zile."

### I11. "TVA inclus" depends on VAT registration (I)
**Pages:** price card, checkout summary (`din care TVA 519 lei`), `firma.html`, e-mails.

- **If the selling SRL is a VAT payer:** keep "TVA inclus" and show "(TVA 21%: 518,93 lei)".
- **If it is not:** replace with "Preț final. [Firma SRL] nu este plătitoare de TVA." and remove the VAT row. Today the page would state a tax that isn't charged.

### I12. Transfer button: make it clear the order is not yet binding (I)
**Page:** `inscriere.html`.

"Trimite-mi proforma" is fine as a label. Add under it:
> Comanda devine fermă abia când plătești proforma.

This also squares the transfer option with B7's "locul se rezervă în momentul plății".

---

### N1. Index close line has no time (N)
"Înscrierile se închid pe 31 ianuarie." → "Înscrierile se închid duminică, 31 ianuarie 2027, la 23:59 (ora României)."

### N2. E-mail footer (N)
The footer is "added by the email tool". Make sure it includes:
- the company identity;
- the unsubscribe link;
- the reason for receiving: "Primești acest e-mail pentru că ai cerut planul gratuit pe [domeniu].ro."

### N3. The A5 data claim (N)
"cum te asiguri că conversațiile tale nu sunt folosite la antrenarea modelelor" → "cum setezi contul ca să ceri ca discuțiile tale să nu fie folosite la antrenarea modelelor". You control the setting, not the vendor's practice.

### N4. Prototype storage (N)
`localStorage` holds the lead's name and e-mail and the order. In production, keep only what the next page needs, and clear it after purchase.

### N5. One spelling of the refund numbers (N)
"5 zile lucrătoare" appears in the FAQ, checkout and e-mails but not on the price card. That's fine once the B2 canonical sentence is used everywhere.

### N6. Sticky bar (N)
"Grupa din februarie, 20 de locuri". Once the counter is real, use "Mai sunt X locuri din 20". Until then it's fine.

### N7. `plan.html` footer (N)
"Îți poți retrage acordul pentru e-mailuri oricând" should only show to people who actually opted in (see B3).

---

## 4. Owner-data checklist (fill in before ads)

**Company identity** (every footer, T&C, invoices, proforma, e-mail footer):
- [ ] Legal name of the selling company (Lucid Labs SRL or another), legal form
- [ ] CUI (with or without the RO prefix, per VAT status), Reg. Com. number, registered office address
- [ ] VAT status (plătitor / neplătitor), which decides the copy in I11
- [ ] IBAN and bank, for proformas
- [ ] Domain, contact e-mail, phone, WhatsApp number, postal address for complaints

**Payments:**
- [ ] Payment processor name (Netopia / Stripe) and logo for `[procesator]`
- [ ] Instalment mechanism: auto-charge or pay-by-link; the exact amounts (1,000/1,000/990 or 3 × 1,000); whether Oney is used
- [ ] Invoice issuing tool and timing ("atașată" or "în cel mult o zi lucrătoare"), including e-Factura for B2C and B2B, and storno for refunds

**Founders:**
- [ ] Ștefan's surname, real photos of both, LinkedIn URLs, exact degree titles
- [ ] Written confirmation that mentioning Adobe and Singularity is allowed (employment contract, communications policy), or the replacement copy from B7

**Decisions:**
- [ ] Refund: confirm the exact cutoff (18 Feb 2027, 19:00), the rule for unpaid instalments, the rule after session 6, and that it applies to companies
- [ ] Early-bird bonus on or off, and what counts as "enrolled" (paid, or proforma requested)
- [ ] Cancellation and rescheduling policy, and any minimum number of participants
- [ ] Support promises you will staff (weekend, same-day, feedback turnaround)
- [ ] Setup-check dates (`{{data_verificare}}`) and when recordings are available
- [ ] Current Claude Pro price in lei, and whether the free plan is truly insufficient

**Legal pages:**
- [ ] T&C, refund policy with the withdrawal form, privacy policy, cookie policy, reviewed by a lawyer
- [ ] Data map for the privacy policy: e-mail tool, payment processor, Zoom, WhatsApp/Meta, Cal.com, hosting, GA4/Meta Pixel, the invoicing tool, retention periods, transfers outside the EEA, ANSPDCP complaint right

**Assets:**
- [ ] Official ANPC SAL pictogram
- [ ] Cookie consent tool

---

## 5. What would make this a 9

1. **One refund sentence, with date and time, everywhere** (B2), plus the 14-day statutory right stated next to it and the withdrawal form in D1 (B1, B10). This is the single biggest legal and trust gain.
2. **Clean consent:** an unticked marketing box in the plan dialog, privacy links at both points of collection, a notice on the checkout e-mail capture, and "Am citit și accept" (B3, B4).
3. **Instalments without surprises:** exact dates, auto-debit agreed before paying, a total equal to 2,990 (or the 3,000 total shown in the summary), and the refund rule for unpaid instalments printed (B5).
4. **A flow that keeps the urgency honest:** the checkout closes at 23:59 on 31 January and when seat 20 is paid, proforma holds never outlive the close, and the bonus is decided before launch (B8, I3).
5. **Independence and verifiable people:** the "not affiliated with Adobe" line, no unprovable superlative, real photos, surnames and LinkedIn, and "this is the first cohort" said openly (B7, I7, I8).
6. **A finance-ready company page:** net + VAT, the supplier ID block, the storno/refund rule, participant names, the "adeverință, not ANC" wording, and a conditional tax line (B6, I2).
7. **Total cost of ownership:** Claude Pro as about 2 months (about 220 lei), and a headline that doesn't say "no hidden costs" above a second cost (I1).
8. **Before the first ad:** a consent banner, self-hosted fonts, the SAL pictogram, real company data, and lawyer-checked T&C and privacy policy (B9, I4, section 4).

With items 1–7 done in copy and JS, I'd score it **8.5**. With item 8 and the owner data in place, a cautious Romanian professional has every reason to trust it with 2,990 lei, and a lawyer would find nothing risky. That's a **9**.
