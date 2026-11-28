# Demos per profession: target-user review, fact check, Romanian copy edit

Source: `website/demos.js`, all 5 sets (avocat, contabil, marketing, antreprenor, altceva).
I also read the rendering code in `index.html` (`CHIP_KEYS = [['b'], ['c'], ['a','d']]`, column 3 hidden on phones) to check what users actually see in each chip state.

Readers:
- **Mihaela** (lawyer, Cluj)
- **Dan** (accountant, Brașov)
- **a Romanian marketer** (agency or in-house, ~35)
- **a small-business owner** (online shop or workshop)

---

## SCORE: 8/10

Each set now reads as written *for* that job, not adapted from a generic example. The jobs are real: lease review, month-end document chasing, a LinkedIn launch post, a late-order apology, order confirmations. The "before" texts are the kind of AI text each profession actually rolls its eyes at ("Suntem bucuroși să vă anunțăm o noutate!", "Ne pare rău pentru neplăcerile create.").

The key facts the coordinator listed are all correct. Two things keep it from 9:
- **two blockers** (register mixing while chips are half-selected, and the "office" agent contradicting the page's "nothing without your approval" promise);
- a handful of expert nitpicks that a lawyer, an accountant or a marketer would catch.

| Set | Score | "I want this"? |
|---|---|---|
| Avocat | 8.5 | **Yes.** Checking 50 leases against the firm's template is a junior's week. The prescription and land-sale traps are exactly what she fears AI would get wrong. |
| Contabil | 8 | **Yes.** Reconciliation is his daily pain. The month-end e-mail is spot on, apart from one SPV detail. |
| Marketing | 7.5 | **Yes** for the LinkedIn post and the photo-rights trap. The agent table is the weakest (title vs rows). |
| Antreprenor | 8 | **Yes.** Order confirmations plus a stock check is a real morning chore. The returns trap is useful. |
| Altceva | 6.5 | Fine, but the mistakes (31 June, 12.000 : 8) feel trivial, and the agent contradicts the approval promise. |

---

## FACT CHECK

| Claim in demos.js | Verdict | Note |
|---|---|---|
| Wrong: prescription 5 years → correct: **3 years, art. 2517 C. civ.** | ✅ Correct | The general prescription term is 3 years (art. 2517). The wrong value is clearly wrong. The explanation "AI-ul a amestecat reguli din alte țări" is plausible but stated as fact. Soften it with "probabil" and give the concrete example (France, art. 2224 C. civ. fr., 5 years). |
| Wrong: land sale under private signature → correct: **authentic form, otherwise void** | ✅ Correct | Art. 1244 C. civ. requires authentic form for contracts transferring real rights to be registered in the land register, under **absolute** nullity. Add the article and "nulității absolute": Mihaela will look for both. Note: a *promise* of sale (antecontract) under private signature is valid, which is why the wrong sentence is tempting. That's good, keep it. |
| Wrong: standard VAT 19% → correct: **21% from 1 Aug 2025** | ✅ Correct | |
| Wrong: declarația unică 15 March → correct: **25 May** | ✅ Correct | |
| Unmarked: "Declarația unică se depune… online prin SPV **sau pe hârtie**" | ⚠️ Verify | This sentence is presented as *true*. Paper filing is still accepted for many individuals, but online-only obligations have been extended to more categories in recent years. Have Dan's real-world counterpart confirm, or drop "sau pe hârtie" (safe either way). |
| Wrong: Google photo OK if you credit the source → correct: **you need the author's consent or a licence** | ✅ Correct (Legea 8/1996) | Two tweaks. (1) The statement is about a *LinkedIn post*, but the explanation says *"într-o reclamă"*; the rule applies to any public use by a company, so say "postare". (2) "riști o plângere" understates it: the real risk is a demand for **damages**. |
| Wrong: "87% dintre români cumpără după recomandări de pe Instagram" → "Cifră inventată" | ⚠️ Debatable | We can't *prove* no such study exists, so "AI-ul n-a citit niciunul" is itself an unsupported claim. Make the correction self-evident: not all Romanians even use Instagram, so 87% of Romanians cannot be right. Label it "Cifră fără sursă". |
| Wrong: 120 × 45 = 4.400 → **5.400** | ✅ Correct | "AI-ul nu calculează" is an overstatement (modern assistants can calculate with tools). Say "Fără un instrument de calcul, AI-ul ghicește…". It still makes the point and is defensible. |
| Wrong: 30 days to return online → **14 days** | ✅ Correct (OUG 34/2014) | Add "de la primirea produsului"; that is what an owner needs to know. Debatable for *this* shop: Atelier Lemn makes furniture, and **made-to-order goods are exempt** from the withdrawal right (art. 16 lit. c). Not wrong as written, but if the persona is a custom workshop, a sharp owner may ask. Fine to leave; just don't add a custom-furniture example here. |
| Wrong: "marți, 31 iunie" → June has 30 days | ✅ Correct | |
| Wrong: 12.000 : 8 = 1.600 → **1.500** | ✅ Correct | |
| Agent marketing: "Retargeting 64 lei: **De 3 ori** peste medie" | ⚠️ Slightly off | The average of the 7 campaigns with data is 162 / 7 ≈ 23 lei, so 64 is **≈ 2,8×**. Say "De aproape 3 ori". A marketer *will* do this sum. |
| Agent contabil: a client asked for "facturile de achiziție" | ⚠️ Expert nitpick | Since 2024, domestic B2B purchase invoices also arrive through e-Factura/SPV. Dan would ask "why is she requesting invoices I already have in SPV?" What accountants actually chase now is the bank statement, receipts, and invoices from foreign suppliers (Google, Meta, Amazon…). |

No dangerous falsehoods. Every deliberately wrong statement is clearly wrong, and every correction is right.

---

## BLOCKERS

1. **Register flips mid-letter while the chips are half-selected (contabil, antreprenor).**
   - Only the third chip ("Cum scriu eu" / "Cum vorbim noi") changes the greeting and closing. But some chip-1/chip-2 sentences are in **tu**.
   - Users tap left to right, so almost everyone sees the in-between state:
     - **Contabil**, chip 2 on and chip 3 off: "Bună ziua, … **Te rog** să le urci în dosarul comun… Cu stimă,"
     - **Antreprenor**, chip 1 on: "Bună ziua, / **Comanda ta**… Trebuia să **te** anunțăm. / Vă vom contacta…"
   - In a demo whose point is tone, a formal greeting followed by "te rog" looks like the AI (or the authors) got it wrong.
   - *Fix:* make every chip-1/chip-2 sentence **register-neutral**, so only the tone chip switches between dumneavoastră and tu. See copy fixes C3, A1, A2. Avocat (always formal), marketing (neutral) and altceva (always tu) are already consistent.
2. **"Altceva" agent says meetings were *put in the calendar*, then says they *await your confirmation*.**
   - okLabel "Pusă în calendar" and "Celelalte 6: puse în calendar" contradict the result "așteaptă doar confirmarea ta".
   - They also contradict the page's promise (FAQ, lesson 4) that the AI does nothing without the user's OK. The other four sets get this right ("Mesaj gata… așteaptă doar aprobarea ta").
   - "Două conflicte" is also inaccurate, because "Lipsește ora" is not a conflict.
   - *Fix:* O1–O4.

---

## SHOULD FIX (by set)

**Avocat**
- Step "Scoate clauzele de **reziliere**": the rows are about notice and penalty, which is *încetare / denunțare*. We fixed the same confusion in the letter rounds ago.
- "la 50 de contracte, înseamnă **zile întregi**" is an overclaim. If 8 take an hour, 50 take about 6 hours, i.e. **o zi întreagă**.
- Explanations: add the article for the land sale and soften the "other countries" claim (fact check above).

**Contabil**
- Generic line "Pentru închiderea lunii **aveți** nevoie…": the accountant is the one who needs the documents. Even the "bad" version shouldn't be illogical. Use "avem nevoie".
- The SPV detail (fact check above).
- Chip "Cine sunt eu" changes the line about the deadline and shared folder, which is *how I work*, not *who I am*. Rename it "Cum lucrez eu".

**Marketing**
- Title "Opt campanii, **două platforme**…": the rows include Newsletter, Webinar and E-mail clienți, which are not ad platforms. A marketer spots it at once. Drop "două platforme" (cheapest) or rename the rows to Meta/Google campaigns.
- "Video Reels: — / Bugetul s-a terminat pe 12": if the budget ran until the 12th, there *was* spend, so "—" in Cost/client means **no clients**. Say so.
- "De 3 ori" → "De aproape 3 ori".
- Optional: "post de LinkedIn" is common marketer jargon, but "postare" is the standard word. Either is natural; I'd use "postare" for consistency with the rest of the site's plain Romanian.

**Antreprenor**
- Brand consistency: the letter is from **Atelier Lemn** (furniture), the agent sells tables and benches, but the maths trap sells **lumânări**, and the apology blames a missing **mărime** (a clothing word). Use wooden products and "o piesă" so the three demos tell one story.
- Chip "Comanda lui" → "Comanda clientului" (clearer out of context).
- "Mersi de răbdare" → "Mersi pentru răbdare" (slightly more polished; both are natural).

**Altceva**
- "Client X" looks like an unfilled placeholder. Use a name.
- Chip "Cine sunt eu" actually changes "Ți-l trimit vineri… rezumat pentru ședința de luni", which is *my plan*. Rename it "Planul meu".
- The two "mistakes" are easy to spot. That's fine for a generic set, but if a better one is wanted, use a wrong weekday for a real date (e.g. "joi, 4 februarie 2027" written as "vineri"), which is more realistic.

**All sets**
- The maths explanations say "AI-ul nu calculează": soften as in the fact check.
- Column 3 is hidden on phones (Penalitate, Plătit, Cost/client, Stoc, Ora). Every flagged status still makes sense without it. ✅

---

## Romanian copy check

- **Diacritics:** clean. Only comma-below ș/ț, no cedilla forms (ş ţ), nothing missing ă/â/î, and correct „…” quotes. (The 4 straight quotes are in the file's code comment.)
- **Naturalness:** very good. Nothing reads as translated except where the "generic" version is *meant* to sound like translated corporate AI text, which works well. Particularly native:
  - "Programări la telefon? Gata cu ele."
  - "Recepția scapă de telefoane"
  - "le primesc de la financiar joi"
  - "Ne pare rău pentru neplăcerile create" (perfect as the bad version)
  - "Sursa nu înseamnă licență"
- **tu / dumneavoastră per letter:**

| Letter | Register | Verdict |
|---|---|---|
| Avocat → client | Formal throughout | ✅ correct |
| Contabil → client | Formal → tu via the tone chip ("Bună, Andrei") | ✅ plausible for a long-standing small-business client, **but** see blocker 1 |
| Marketing (LinkedIn post) | Generic "vă" → tone chip "Vrei…?" | ✅ normal for Romanian LinkedIn B2B |
| Antreprenor → customer | Formal → tu via the tone chip ("Salut, Mihai") | ✅ fits a small brand, **but** see blocker 1 |
| Altceva → colleague | Tu throughout | ✅ correct |

---

## COPY FIXES (OLD copied exactly from demos.js)

### Blocker fixes
| # | OLD | NEW | Why |
|---|---|---|---|
| C3 | `'Te rog să le urci în dosarul comun până pe 5 noiembrie.'` | `'Le aștept în dosarul comun până pe 5 noiembrie.'` | Register-neutral (blocker 1). |
| A1 | `'Comanda ta a plecat cu două zile întârziere, pentru că ne lipsea o mărime. Trebuia să te anunțăm.'` | `'Comanda a plecat cu două zile întârziere, pentru că am așteptat o piesă de la furnizor. Trebuia să anunțăm din timp.'` | Register-neutral (blocker 1); "mărime" fits clothing, not furniture. |
| A2 | `'Ți-am trimis pe e-mail un cod de 15% pentru următoarea comandă, cu transport gratuit.'` | `'Am trimis pe e-mail un cod de 15% pentru următoarea comandă, cu transport gratuit.'` | Register-neutral (blocker 1). |
| O1 | `okLabel: 'Pusă în calendar',` | `okLabel: 'Gata de confirmat',` | Nothing is done without approval (blocker 2). |
| O2 | `sum: 'Celelalte 6: puse în calendar',` | `sum: 'Celelalte 6: gata de confirmat',` | Same. |
| O3 | `result: ['Două conflicte', ', găsite în 40 de secunde. Celelalte șase întâlniri așteaptă doar confirmarea ta.'],` | `result: ['Două cereri de lămurit', ', găsite în 40 de secunde. Celelalte șase întâlniri așteaptă doar confirmarea ta.'],` | "Lipsește ora" isn't a conflict. |
| O4 | `'Marchează conflictele'` | `'Marchează problemele'` | Same. |

### Fact and precision fixes
| # | OLD | NEW | Why |
|---|---|---|---|
| L1 | `'Termenul general de prescripție este de 3 ani (art. 2517 Cod civil). AI-ul a amestecat reguli din alte țări și le-a prezentat ca sigure.'` | `'Termenul general de prescripție este de 3 ani (art. 2517 Cod civil). AI-ul a amestecat, probabil, reguli din alte țări (în Franța, de exemplu, termenul general e de 5 ani) și le-a prezentat ca sigure.'` | Don't state a guess about the AI's reasoning as fact; a concrete source of the 5 is persuasive. |
| L2 | `'Vânzarea unui teren se face în formă autentică, la notar; altfel contractul este nul. AI-ul a scris ce i s-a părut logic, fără să verifice.'` | `'Vânzarea unui teren se încheie în formă autentică, la notar, sub sancțiunea nulității absolute (art. 1244 Cod civil). AI-ul a scris ce i s-a părut logic, fără să verifice.'` | Lawyer precision; matches L1's citation style. |
| L3 | `'Scoate clauzele de reziliere'` | `'Scoate clauzele de încetare'` | Notice and penalty are termination clauses, not *reziliere*. |
| L4 | `', găsite în 40 de secunde. De mână, cam o oră de citit; la 50 de contracte, înseamnă zile întregi.'` | `', găsite în 40 de secunde. De mână, cam o oră de citit; la 50 de contracte, o zi întreagă.'` | The maths: about 6 hours, not days. |
| C1 | `'Pentru închiderea lunii aveți nevoie, în general, de toate documentele contabile ale firmei.'` | `'Pentru închiderea lunii avem nevoie, în general, de toate documentele contabile ale firmei.'` | Logic: the accountant needs them. |
| C2 | `'Pentru octombrie îmi trebuie extrasul de cont, facturile de achiziție și bonurile de combustibil. Facturile de vânzare le iau din SPV.'` | `'Pentru octombrie îmi trebuie extrasul de cont, bonurile de combustibil și facturile de la furnizorii din străinătate. Pe celelalte le iau din SPV.'` | Domestic purchase invoices are in SPV (e-Factura). Dan would notice. |
| C4 | `chips: ['Dosarul clientului', 'Cine sunt eu', 'Cum scriu eu'],` | `chips: ['Dosarul clientului', 'Cum lucrez eu', 'Cum scriu eu'],` | The chip changes the deadline and process line. |
| C5 | `'. Declarația unică se depune o dată pe an, la ANAF, online prin SPV sau pe hârtie. '` | `'. Declarația unică se depune o dată pe an, la ANAF, de obicei online, prin SPV. '` | "sau pe hârtie" is presented as true but is shrinking or uncertain; verify, or use this safe version. |
| M1 | `['Sursa nu înseamnă licență', 'Ca să folosești o fotografie într-o reclamă îți trebuie acordul autorului sau o licență. Dacă doar treci sursa, tot riști o plângere pentru drepturi de autor.'],` | `['Sursa nu înseamnă licență', 'Ca să folosești o fotografie într-o postare a firmei îți trebuie acordul autorului sau o licență. Dacă doar treci sursa, tot încalci drepturile de autor și poți plăti despăgubiri.'],` | Matches the statement (a post, not an ad); states the real risk. |
| M2 | `['Cifră inventată', 'Ce studiu? AI-ul n-a citit niciunul: a generat o cifră și o sursă care sună credibil. Cere mereu linkul și verifică-l.'],` | `['Cifră fără sursă', 'Ce studiu? Nici măcar toți românii nu folosesc Instagram, deci cifra nu are cum să fie reală. AI-ul poate genera cifre și surse care sună credibil. Cere mereu linkul și verifică-l.'],` | Makes the error self-evident instead of asserting that no study exists. |
| M3 | `['Retargeting', '1.500 lei', '64 lei', 'De 3 ori peste medie']` | `['Retargeting', '1.500 lei', '64 lei', 'De aproape 3 ori peste medie']` | 64 / 23 ≈ 2,8. |
| M4 | `['Video Reels', '800 lei', '—', 'Bugetul s-a terminat pe 12']` | `['Video Reels', '800 lei', '—', 'Buget terminat pe 12, niciun client']` | Explains the "—". |
| M5 | `title: 'Opt campanii, două platforme, un raport pentru client.',` | `title: 'Opt campanii, un singur raport pentru client.',` | Newsletter, Webinar and E-mail aren't ad platforms. |
| E1 | `'120 × 45 = 5.400. AI-ul nu calculează, ci ghicește o cifră care arată plauzibil. Pentru calcule, pune-l să folosească un tabel.'` | `'120 × 45 = 5.400. Fără un instrument de calcul, AI-ul ghicește o cifră care arată plauzibil. Pentru calcule, pune-l să folosească un tabel.'` | Defensible wording. |
| E2 | `'Legea îi dă cumpărătorului online 14 zile ca să se răzgândească. Cele 30 de zile sunt politica unor magazine mari, nu regula.'` | `'Legea îi dă cumpărătorului online 14 zile de la primirea produsului ca să se răzgândească. Cele 30 de zile sunt politica unor magazine mari, nu regula.'` | Says when the 14 days start. |
| O5 | `'12.000 : 8 = 1.500. AI-ul nu calculează, ci ghicește o cifră care arată plauzibil.'` | `'12.000 : 8 = 1.500. Fără un instrument de calcul, AI-ul ghicește o cifră care arată plauzibil.'` | Same as E1. |

### Polish (optional)
| # | OLD | NEW | Why |
|---|---|---|---|
| E3 | `'Dacă vinzi 120 de lumânări a câte 45 de lei, '` | `'Dacă vinzi 120 de tocătoare din lemn a câte 45 de lei, '` | One brand story (Atelier Lemn). |
| E4 | `chips: ['Comanda lui', 'Ce putem oferi', 'Cum vorbim noi'],` | `chips: ['Comanda clientului', 'Ce putem oferi', 'Cum vorbim noi'],` | Clearer out of context. |
| E5 | `d: [['Cu stimă, echipa'], ['Mersi de răbdare,', 'Ana, de la Atelier Lemn']],` | `d: [['Cu stimă,', 'Echipa'], ['Mersi pentru răbdare,', 'Ana, de la Atelier Lemn']],` | Standard closing layout; slightly more polished thanks. |
| P1 | `ask: '„Scrie un post de LinkedIn despre noul nostru serviciu.”',` | `ask: '„Scrie o postare de LinkedIn despre noul nostru serviciu.”',` | Standard word (and change `how0` to `'Ceri o postare de LinkedIn'`). |
| O6 | `chips: ['Despre proiect', 'Cine sunt eu', 'Cum scriu eu'],` | `chips: ['Despre proiect', 'Planul meu', 'Cum scriu eu'],` | The chip changes "Ți-l trimit vineri…". |
| O7 | `['Client X', 'Ofertă', 'Marți 15:00', 'ok']` | `['Firma Delta', 'Ofertă', 'Marți 15:00', 'ok']` | "Client X" looks like a placeholder. |
