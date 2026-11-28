# Round 2: persona panel re-review

Inputs: `reviews/round1_changes.md`, `shots/review2/phone_*` and `lab_phone_*`, and the current `index.html`, `demos.js` and `plan.html`.

Scored as if the pending owner data is filled in (portraits, surnames, LinkedIn links, company identifiers, payment processor, T&C) and the owner decisions are accepted. None of those cost points.

## Ratings

| Persona | Email R1 → R2 | Pay R1 → R2 | What moved them |
|---|---|---|---|
| Mirela, accountant | 6 → 8 | 3 → 6 | The VAT example now belongs to a VAT-paying company. The status line reads "Plătit 2.430, factura 2.340". The FAQ on client data is specific, and the real total (about 200 lei for Claude) is stated. |
| Andrei, lawyer | 5 → 7 | 3 → 6 (7 if the firm pays) | The commercial lease removes the art. 1825 problem. Both deviations are visible on phone. The plan follows its own data rule. Refunds now cover instalments, and the 14-day withdrawal right is shown at checkout. |
| Ioana, marketing | 8 → 9 | 4 → 6 | "Folosești ChatGPT doar ca pe un chat" includes her. Lead ads and the LinkedIn CTA are now right. |
| Radu, furniture | 6 → 8 | 4 → 7 | The agent demo is now his week: quote requests, "Lipsesc dimensiunile", "Termen cerut: 2 săpt. (noi: 6)". The made-to-measure exception shows. Net-of-VAT price for firms on the company page. |

**Overall panel score: 7.5/10** (round 1: 6).

All round-1 content and accuracy issues are fixed. I re-checked the lawyer, accountant, business-owner and marketing demos and found no remaining factual errors.

The pay scores sit at 6–7 because of two things the site still leaves open. Both can be fixed with swaps.

## Remaining changes that block a 9

### 1. FAQ #1 now raises a cost question (Mirela, Andrei)

**Page:** index, FAQ "Pot lucra cu documentele clienților mei?"

**Problem.** Rule three ("pentru documente cu date personale … folosești un cont de firmă (Claude Team)") reads as *"I have to buy another plan"*. That plan is not in "Tot ce plătești, spus de la început", and Claude Team is sold for a minimum number of seats, which a one-person office won't want. Mirela stops at "how much is that?". Andrei forwards it to his IT partner, and the decision stalls.

**Fix.** Make it clear that Team is optional and not needed for the course. Replace the answer with:

> „Da, cu trei reguli. Unu: nu lipești nume, CNP-uri, adrese sau numere de dosar; le înlocuiești cu [Client A]. Doi: setezi contul ca datele tale să nu fie folosite la antrenarea modelelor; îți arătăm unde, în prima săptămână. Trei: la curs lucrăm doar pe documente anonimizate, deci îți ajunge Claude Pro. Dacă mai târziu vrei să lucrezi cu documente nemodificate ale clienților, ai nevoie de un cont de firmă (Claude Team), cu contract de prelucrare a datelor. În lecția 4 îți spunem când merită.”

This also adds the final period that is currently missing.

### 2. The price card says what you pay, not what you get or what you risk (Ioana, Mirela)

**Page:** index, pricing section subtitle. This is a swap, so the section's height doesn't change.

**Problem.**
- Ioana still compares 2,990 lei with Udemy. Nothing beside the price turns it into hours and people.
- Mirela and Andrei, with no testimonials to lean on, need the risk reversal to register. The refund is in one small line under the CTA, as the owner wants, so they skim past it.

**Fix.** Replace „Doar 20 de locuri, ca să avem timp pentru fiecare.” with:

> „15 ore live și 10 teme corectate de noi, nu de un algoritm. Primele cinci sesiuni le încerci fără risc: dacă renunți, îți dăm banii înapoi.”

This doesn't bring back the guarantee box the owner removed. The "20 de locuri" message is still in the hero, the sticky bar and the closing section.

---

Not blocking, for the record: the checkout states the refund twice, once in the "În plus…" line above the pay button and again in the shield line below it. Drop the second half of the line above: „…În plus, îți dăm banii înapoi dacă renunți înainte de a șasea sesiune.”
