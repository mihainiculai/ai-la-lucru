# Use-case research (2026-11-28)

The owners' rule: every use case on the site must be one these people actually hit, and specific enough to make them say "that's me".

The files:
- `antreprenor.md` holds the entrepreneur research.
- The lawyer, accountant and marketing findings are summarised below.
- Backups of everything changed are in `tools/pre_usecases/`.

## What changed, per profession

**Avocat**
- Task 1: the input is now the "soluția pe scurt" from portal.just.ro. The output adds the next hearing and what's needed from the client.
- Task 2: adds the page number (fila) and contradictions. This mirrors UNBR's AI tender: 17.7M lei, a platform for chronologies and contradictions, StartupCafe, Aug 2026.
- Task 4: was a punere în întârziere, now a **somație before the ordonanță de plată**. Under art. 1015 CPC, the 15 days and the delivery method decide whether the claim is admissible.
- Task 5: opens with the CEDO case. On 13 Nov 2026, CEDO's president barred a lawyer from the Iași bar for two years over unverified AI citations, under art. 44D of the Rules of Court. Sources: Spotmedia, Observator, Irish Legal News.
- Mistake demo: the 5-year prescription error stays. The land-sale error is replaced by an **invented ÎCCJ decision dated 31 April**.

**Contabil**
- Task 1: missing documents are requested payment by payment, straight from the bank statement.
- Task 2: payments without an SPV invoice are flagged separately, as possible advances.
- Task 3: was a generic SPV notice, now the **ANAF "risc fiscal la TVA" notices**. Accountants complained they don't say what's wrong. About 6,800 firms received them for 2024, and ANAF re-sent them. Sources: StartupCafe, profit.ro, alba24.
- Task 5: adds "profit, but no cash" and 3 questions for the administrator.
- Mistake demo: VAT 19% vs 21% stays. The Declarația unică date is replaced by **dividend tax 10% vs 16% (2026)**.
- Agent demo: one flag is now "paid, but no invoice in SPV".
- Not used, and why:
  - The e-TVA notificare de conformare was abolished in 2026 (avocatnet).
  - Receipt photos from WhatsApp was a strong demo, but the evidence came only from vendors.

**Marketing**
- Context demo: the LinkedIn post is replaced by **a Facebook ad built from the ads that worked plus customer reviews**.
- Mistake demo: the photo-from-Google error is replaced by a **discount calculated from the list price instead of the lowest price in the last 30 days**.
  - ANPC fined 11 shops 275,000 lei on the first day of Black Friday 2021 (digi24).
  - The same violations were reported again in 2025 (wall-street.ro).
- Task 2: becomes the flagship check of the 30-day lowest price. It also absorbs the old landing-page task: price and end date must match between ad, email and page.
- Task 4: adds a rule against fake reviews. OUG 58/2022 fines them 20,000–100,000 lei.
- Task 5: product titles and descriptions from a supplier feed. This is the biggest missing time sink in e-commerce.
- Agent demo: one flag is now "zero conversions since 12 Nov", meaning measurement is broken, not the campaign.

**Antreprenor**
- New task 1 and "try today": **the same customer questions, answered once**, using your own rules and handing money matters to a human. This is the owner's real support case, and support is also the top case in the research.
- Old task 5 becomes **unpaid invoices plus reminders**. In Romania, 42% of B2B invoices are paid late (Atradius 2025).
- The complaint task now also covers the 1-star review.
- Dropped: the follow-up on quotes that went silent. It had weaker evidence.
- Mistake demo: now a support bot that says "am verificat" without checking, and promises a 14-day return on a made-to-measure table. Both are the owner's real failure modes.

## Facts not to claim
- Any Romanian statistic on how many lawyers, accountants or marketers use AI. None exists.
- "80% of sales need 5 follow-ups". It has no source.
- Exact e-Factura obligations for lawyers and for people working under a CNP. Sources conflict.
