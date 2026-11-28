# Funnel review, round 1: Romanian copy

Reviewer: native Romanian senior copywriter and editor (banks, law firms, education).
Scope: every visible string, JS strings included, in `plan.html`, `inscriere.html`, `confirmare.html`, `firma.html` (with the boss e-mail template), `#planDialog` in `index.html`, `funnel.js`, `funnel/plans/*.json` and `funnel/emails.md`.
The embedded `PLAN` object in `plan.html` is identical to the five JSON files (checked by script). Every plan fix below applies to **both** places.

## Scores

**Overall: 7.5 / 10**

| Criterion | Score | Comment |
|---|---|---|
| Reads as native Romanian (no calques, no slop) | 8 | The profession plans are excellent: precise, local, not translated. The calques sit in the small connective phrases: "îți scriu înapoi", "n-ai ce face", "sunt tot inginer", "1:1", "procesatorului", "se retrage automat". |
| Register and "tu" consistency | 7.5 | "tu" holds everywhere except one dialog checkbox ("Puteți să mă sunați"). The e-mail to the boss is too casual for a bank or a law firm ("AI-ul", "cam 200 de lei", "de la noi"). |
| Clarity and precision | 7.5 | A few lines are ambiguous: "ultima dată", "până marți", "nu din impresii", "fără să-i lași". |
| Factual consistency across the funnel | 6 | The certificate is missing from checkout, plan and most sales e-mails. B4 answers the wrong question. B6 repeats a line. Checkout states as fact the automatic card debit that `emails.md` still marks `[DE CONFIRMAT]`. 1.645 + 21% TVA does not equal 1.990. The accountant plan has a dated "noiembrie". The instalment rules in `emails.md` contradict each other. |
| Legal and trust wording | 7 | "Accept … Dreptul de retragere" is wrong (you don't accept a statutory right). "Diplomă acreditată ANC" is the wrong term. The tax note is loose. There is no money-back promise anywhere, which is correct. |
| Profession content (plans) | 9 | Correct articles (CC 1203, 1522, 2517; CPC 1014), real tools (ReJust, SPV, Saga, Oblio), honest "verifică tu" steps. Only polish is needed. |

Per page: dialog 8 · plan 8.5 · inscriere 7.5 · confirmare 8 · firma 7 · emails 7.

## Facts check (the things you asked me to verify)

| Fact | Status |
|---|---|
| 1.990 lei or 2 × 995 | Consistent everywhere. **But** `firma.html` and the boss e-mail say "1.645 de lei + TVA": 1.645 × 1,21 = 1.990,45. The exact net is **1.644,63 lei** (TVA 345,37). Accountants will catch this. Checkout rounds the TVA to "345 lei", which is acceptable in a summary, but the invoice will show 345,37. |
| No money-back guarantee | Respected. No page and no e-mail promises a refund. Two caveats. (1) The refund line in checkout sits in a `.guarantee` block with a shield icon, so it looks like a guarantee badge although the copy is correct. (2) `emails.md` line 32 says "if you quit before session 6, the remaining instalments are cancelled". That works as a partial refund for instalment buyers, it contradicts D1 ("within 14 days"), and it appears nowhere on the site. **The owner has to choose one rule.** |
| 14-day withdrawal right | Same wording in `funnel.js` and D1. Owner or lawyer to check: someone who enrols on 25 January is still inside the 14 days at session 3. Under OUG 34/2014, a service started inside the withdrawal period needs the consumer's express request and allows proportional payment. Checkout has no such tick box, and "fără să spui de ce" implies a full refund even after sessions. This is not a copy fix, but the copy will have to change once the legal decision is made. |
| Completion certificate | **Missing** from the checkout summary, the plan bridge, confirmation, A7's "Ce primești", B1, B6 and D1. It appears only on `firma.html`, in B4 (and only under the company question) and in the company P.S. lines. |
| Dates | All weekdays check out for 2027: Tue 2 Feb, Thu 4 Mar, Sun 17 and 31 Jan, Thu 7 Jan, and so on. The .ics file (17:00Z = 19:00 EET) and the Google Calendar RRULE are correct. Three problems: the accountant plan says "Închiderea lui noiembrie vine săptămâna viitoare", which will be wrong for December and January traffic; D2 says "Mai e o săptămână" even to late buyers; D-rate mentions an "instalment 3" that does not exist. |
| Automatic second instalment | `inscriere.html` and `confirmare.html` state it as fact. `emails.md` marks it `[DE CONFIRMAT]`. Confirm it, then align the copy. |
| Company page | Every e-mail calls `firma.html` "o pagină pe care o poți trimite șefului … cu programa". In fact the page talks to the **employee** and only links to the syllabus. Worse, the boss e-mail's "Detalii:" link points to `firma.html` itself, so the boss lands on "Cum convingi firma să plătească". |

## Exact replacements

Format: FILE | "old exact string" → "new exact string" | reason | severity.
For `emails.md` the e-mail ID is given after the file name. Plan fixes go into `funnel/plans/<job>.json` **and** the embedded `PLAN` in `plan.html`.

### Blockers (needed for a 9)

- emails.md B4 | "Dacă lipsești la o sesiune, primești înregistrarea a doua zi și faci tema la fel. Înregistrările rămân disponibile 6 luni." → "Ca persoană fizică, ai dreptul legal să renunți în 14 zile de la înscriere, fără să spui de ce. Ca să nu ajungi acolo, scrie-mi înainte: îți spun sincer dacă cursul ți se potrivește." | answers the wrong question | blocker
- firma.html | "location.href.split('#')[0]" → "new URL('index.html', location.href).href" | boss sees employee page | blocker
- inscriere.html | "<span>Feedback scris la fiecare temă</span>" → "<span>Feedback scris la fiecare temă și certificat de absolvire la final</span>" | certificate missing at checkout | blocker
- emails.md A7 | "- proiectul final, analizat de noi." → "- proiectul final, analizat de noi, și certificatul de absolvire, dacă îl predai." | certificate missing in offer | blocker
- emails.md B6 | "- înregistrările fiecărei sesiuni, disponibile 6 luni;" → "- certificat de absolvire, dacă predai proiectul final;" | duplicate line, missing certificate | blocker
- firma.html | "<b>1.645 de lei + TVA</b> (1.990 de lei cu TVA)" → "<b>1.644,63 lei + TVA</b> (1.990 de lei cu TVA)" | 1.645 × 1,21 ≠ 1.990 | blocker
- firma.html | "Costul e de 1.645 de lei plus TVA (1.990 de lei cu TVA), cu factură pe firmă. Se poate plăti prin transfer, pe bază de proformă, sau în 2 rate. Separat, e nevoie de un abonament Claude Pro, cam 200 de lei pe durata cursului." → "Costul este de 1.990 de lei cu TVA (1.644,63 lei + TVA), cu factură pe firmă. Se poate plăti integral sau în 2 rate de 995 de lei, prin transfer pe bază de proformă sau cu cardul firmei. Separat, e nevoie de un abonament Claude Pro, de aproximativ 200 de lei pe durata cursului." | wrong math, mixed payment logic | blocker

### Important

**index.html (#planDialog)**
- index.html | "Puteți să mă sunați sau să-mi scrieți pe WhatsApp despre curs." → "Vreau să vorbim despre curs la telefon sau pe WhatsApp." | breaks the "tu" voice | important
- index.html | "Trimite-mi și e-mailurile despre curs: exemple din munca mea, programa și data de start." → "Vreau și e-mailurile despre curs: exemple din munca mea, programa și data de start." | same voice as phone line | important
- index.html | "return v ? v.toLowerCase() : 'birou';" → "return v ? v.replace(/^\p{Lu}(?!\p{Lu})/u, c => c.toLowerCase()) : 'birou';" | "HR" becomes "hr" | important

**plan.html**
- plan.html | "(job ? job.toLowerCase() : 'birou')" → "(job ? job.replace(/^\p{Lu}(?!\p{Lu})/u, c => c.toLowerCase()) : 'birou')" | "munca de hr" in H1 | important
- plan.html | "Cu feedback scris de la noi la fiecare temă." → "Cu feedback scris de la noi la fiecare temă și certificat de absolvire la final." | certificate missing in bridge | important
- plan.html | "<b>Verifici tu:</b>" → "<b>Partea ta:</b>" | label clashes with imperatives | important (the noun-phrase "check" lines are rewritten below)
- plan.html | "Pentru că ar plăti firma, ți-am pregătit " → "Dacă plătește firma, ai aici " | calque of "since" | important
- plan.html | "un pachet pe care i-l poți trimite șefului" → "un e-mail gata scris pentru șef" | says what it is | important
- plan.html | "Cât timp poți pune deoparte pe săptămână?" → "Câte ore pe săptămână ai pentru curs și teme?" | "deoparte" is for money | important

**inscriere.html**
- inscriere.html | "Cu cardul, a doua rată se retrage automat." → "Cu cardul, a doua rată se debitează automat." | "se retrage" means withdrawal (also: confirm it first) | important
- inscriere.html | "pe pagina securizată a procesatorului" → "pe pagina securizată Stripe" | "procesatorului" sounds translated | important
- inscriere.html | "și <a class="link" href="#" data-stub="Prototip: aici se deschide pagina despre dreptul de retragere.">Dreptul de retragere</a>" → "și am luat la cunoștință <a class="link" href="#" data-stub="Prototip: aici se deschide pagina despre dreptul de retragere.">informațiile despre dreptul de retragere</a>" | a right isn't "accepted" | important

**funnel.js**
- funnel.js | "text: '30 de minute doar cu noi, pentru proiectul tău'," → "text: 'o sesiune individuală de 30 de minute cu unul dintre noi, despre proiectul tău final'," | "doar cu noi" is odd; aligns with e-mails | important

**confirmare.html**
- confirmare.html | " A doua rată se plătește automat de pe card, peste o lună." → " A doua rată se debitează automat de pe card, peste o lună." | banking term, matches checkout | important

**firma.html**
- firma.html | "Scrie e‑mailul pentru șef" → "Completează e‑mailul pentru șef" | "we wrote it" contradiction | important
- firma.html | "<b>Firma plătește</b> proforma sau cu cardul firmei." → "<b>Firma plătește</b> prin transfer, pe proformă, sau cu cardul." | broken parallel structure | important
- firma.html | "<b>Primești factura</b> pe firmă și locul tău în grupă." → "<b>Firma primește factura</b>, iar tu, locul în grupă." | the invoice goes to the company | important
- firma.html | "<label for="fBoss">Numele șefului</label>" → "<label for="fBoss">Cum i te adresezi șefului</label>" | the vocative matters | important
- firma.html | "De exemplu: doamna Popescu" → "De exemplu: doamnă Popescu" | "Bună ziua, doamnă" (vocative) | important
- firma.html | "'[numele șefului]'" → "'[doamnă / domnule …]'" | the vocative placeholder | important
- firma.html | "în care învăț să folosesc AI-ul în munca de zi cu zi. Sesiunile sunt marțea și joia seara, după program, între 2 februarie și 4 martie." → "despre folosirea inteligenței artificiale în munca de zi cu zi. Sesiunile au loc marțea și joia, între 19:00 și 20:30, după program, din 2 februarie până pe 4 martie." | boss register, adds the hours | important
- firma.html | "un proiect final pe un proces real de la noi: " → "un proiect final construit pe un proces real din firmă: " | too colloquial for boss | important
- firma.html | "reguli clare despre ce date putem da unui AI și ce nu;\n- automatizări pe care le pot folosi și colegii." → "reguli clare despre ce date ale firmei pot fi folosite cu AI și ce nu;\n- automatizări pe care le pot folosi și colegii;\n- un certificat de absolvire emis de organizator (neacreditat ANC)." | HR asks about the certificate | important
- firma.html | "Fără ore pierdute de la birou" → "Nu iei ore din programul de lucru" | "de la birou" sounds off | important
- firma.html | "Proiectul final pornește de la o sarcină reală din munca ta și la final funcționează." → "Proiectul final pornește de la o sarcină reală din munca ta și se termină cu o automatizare care chiar merge." | "final… la final", weak | important
- firma.html | "Certificatul e emis de LUCID LABS S.R.L. și nu e o diplomă acreditată ANC. Pentru multe firme, cursul e o cheltuială deductibilă cu pregătirea profesională. Pentru angajat nu e venit impozabil, dacă are legătură cu postul lui. La microîntreprinderi regulile diferă, așa că verifică și cu contabilul firmei." → "Certificatul e emis de LUCID LABS S.R.L. și nu e acreditat ANC. La firmele plătitoare de impozit pe profit, cursul intră de regulă la cheltuielile deductibile cu pregătirea profesională a angajaților. Pentru angajat nu e venit impozabil, dacă formarea are legătură cu postul lui. Microîntreprinderile plătesc impozit pe venituri, așa că deductibilitatea nu contează la ele. Verifică oricum cu contabilul firmei." | "diplomă" wrong, tax note loose | important

**Plans (JSON + embedded PLAN)**
- plans/avocat.json + plan.html | "Cinci sarcini din săptămâna unui avocat pe care AI-ul le grăbește, fără să-i lași termenele procedurale sau jurisprudența." → "Cinci sarcini din săptămâna unui avocat pe care AI-ul le face mai repede. Termenele procedurale și jurisprudența rămân la tine." | "fără să-i lași" is ambiguous | important
- plans/avocat.json + plan.html | "Secretul profesional rămâne obligația ta și în fața unui chat." → "Secretul profesional te obligă și atunci când lucrezi cu AI." | "în fața unui chat" is odd | important
- plans/avocat.json + plan.html (twice: today + task 1) | "listează ce ai înțeles nesigur din notițe" → "listează ce n-ai înțeles sigur din notițe" | ungrammatical adverb | important
- plans/contabil.json + plan.html | "Închiderea lui noiembrie vine săptămâna viitoare." → "Închiderea de lună vine oricum." | goes stale in December | important
- plans/marketing.json + plan.html | "Pornești din exporturi, nu din impresii." → "Pornești din exporturi, nu din bănuieli." | "impresii" is a metric | important
- plans/altceva.json + plan.html | "cu prompturi gata de lipit." → "cu texte gata de lipit în chat." | jargon, used only here | important
- plans/contabil.json + plan.html | "Că lista din fiecare mesaj e identică cu fișa ta de documente pe client și că AI-ul n-a adăugat termene sau amenzi." → "Compară lista din fiecare mesaj cu fișa ta de documente pe client și șterge orice termen sau amendă adăugată de AI." | fits the "Partea ta:" label | important
- plans/contabil.json + plan.html | "Fiecare potrivire „probabil” și „neclar”, cu extrasul original și cu fișa partenerului din Saga/SmartBill înainte de înregistrare." → "Verifică fiecare potrivire „probabil” și „neclar” cu extrasul original și cu fișa partenerului din Saga/SmartBill, înainte de înregistrare." | fits the label | important
- plans/contabil.json + plan.html | "Termenul și data comunicării, în actul original din SPV și în Codul de procedură fiscală; sumele, în fișa sintetică din SPV." → "Verifică termenul și data comunicării în actul original din SPV și în Codul de procedură fiscală, iar sumele, în fișa sintetică din SPV." | fits the label | important
- plans/contabil.json + plan.html | "Data intrării în vigoare și forma actualizată a articolului pe legislatie.just.ro; dacă au apărut normele sau ordinul ANAF." → "Verifică pe legislatie.just.ro data intrării în vigoare și forma actualizată a articolului, apoi dacă au apărut normele sau ordinul ANAF." | fits the label | important
- plans/contabil.json + plan.html | "Fiecare cifră din tabel, cu contul indicat în balanța din Saga/SmartBill; rezultatul cumulat, cu soldul contului 121." → "Verifică fiecare cifră din tabel cu contul indicat în balanța din Saga/SmartBill, iar rezultatul cumulat, cu soldul contului 121." | fits the label | important
- plans/antreprenor.json + plan.html | "Că fiecare mesaj pomenește exact produsul și valoarea din oferta trimisă și nu promite reduceri sau termene pe care nu le dai." → "Verifică dacă fiecare mesaj pomenește exact produsul și valoarea din oferta trimisă și nu promite reduceri sau termene pe care nu le dai." | fits the label | important
- plans/antreprenor.json + plan.html | "Fiecare preț și cantitate față de lista ta, adunările din tabel și termenul de livrare: e unul pe care chiar îl poți ține?" → "Verifică fiecare preț și cantitate față de lista ta, refă adunările din tabel și întreabă-te dacă poți ține termenul de livrare." | fits the label | important
- plans/antreprenor.json + plan.html | "Că răspunsul nu promite mai mult decât ai scris și, la garanție sau retur, că se potrivește cu contractul și termenii tăi." → "Verifică dacă răspunsul promite doar ce ai scris tu și, la garanție sau retur, dacă se potrivește cu contractul și termenii tăi." | fits the label | important
- plans/antreprenor.json + plan.html | "Totalul față de cel afișat în SmartBill sau Oblio pe aceeași lună, iar neîncasatele față de încasările din extrasul de bancă." → "Compară totalul cu cel afișat în SmartBill sau Oblio pe aceeași lună, iar neîncasatele, cu încasările din extrasul de bancă." | fits the label | important

**emails.md**
- emails.md A0 | "Mai devreme ai încercat cele trei exemple de pe site, așa că ți-am pregătit planul promis:" → "[DACĂ sursa = lab]Mai devreme ai încercat exemplele de pe site, așa că ți-am pregătit planul promis:[/DACĂ][DACĂ sursa ≠ lab]Ți-am pregătit planul promis:[/DACĂ]" | the price-section leads skipped the lab | important (store `source` in `lead`)
- emails.md A0 | "Dacă ai timp pentru una singură azi, începe cu asta." → "Dacă vrei ceva și mai scurt decât planul, încearcă asta, în cinci minute:" | clashes with the plan's "Încearcă azi" | important
- emails.md A2, A3, A4, A5 | "{{link_inscriere}}" (the link after "Programa completă e aici:" / "Programa e aici:" / "Programa, lecție cu lecție, e aici:") → "{{link_program}}" (index.html#program) | link must match its label | important
- emails.md A6 | "Mai multe despre noi și despre curs găsești aici:" → "Programa și înscrierea, aici:" | label must match the link | important
- emails.md A6 | "Eu sunt tot inginer AI la Adobe" → "Și eu sunt inginer AI la Adobe" | "tot" reads as "still" | important
- emails.md A4 | "Mi-ai spus că ai mai puțin timp pe săptămână." → "Mi-ai spus că ai sub 3 ore pe săptămână." | match the plan chips | important (and change `[DACĂ ore_saptamana < 4]` to `[DACĂ ore_saptamana = sub3]`: the chips store sub3 / 3-6 / peste6)
- emails.md A7 | "Dacă ai întrebări înainte să te hotărăști, răspunde-mi la e-mailul ăsta. Îți spun sincer dacă cursul ți se potrivește sau nu." → "" (delete; the same call to action closes the e-mail) | duplicate call to action | important
- emails.md A7 | "am pregătit o pagină pe care o poți trimite mai departe, șefului sau celor de la HR: programa, cum se face factura și certificatul de absolvire. O găsești aici:" → "am pregătit un e-mail gata scris pentru șef sau pentru HR, cu prețul, factura pe firmă și certificatul de absolvire. Îl găsești aici:" | describes the real page | important
- emails.md A8 | "Ți-am trimis în ultimele două săptămâni cam tot ce știm despre curs." → "În ultimele două săptămâni ți-am scris cam tot ce e de știut despre curs." | the authors know everything | important
- emails.md A8 | "Pagina pentru șef sau pentru HR, cu programa și certificatul de absolvire, e aici:" → "E-mailul gata scris pentru șef sau pentru HR, cu prețul și certificatul de absolvire, e aici:" | describes the real page | important
- emails.md B1 | "până marți vrem ca fiecare să aibă Claude instalat" → "până la prima sesiune vrem ca fiecare să aibă Claude instalat" | which Tuesday? | important
- emails.md B3 | "Dacă te-ai înscris deja, n-ai ce face:" → "Dacă te-ai înscris deja, nu trebuie să faci nimic:" | idiom means "no choice" | important
- emails.md B4 | "Da. Pe lângă factură primești programa cursului, iar la final, dacă îți predai proiectul, un certificat de absolvire." → "Da. Alegi factura pe firmă la înscriere sau ceri o proformă. La final, dacă îți predai proiectul, primești un certificat de absolvire emis de LUCID LABS S.R.L. (neacreditat ANC)." | answers the actual question | important
- emails.md B4 | "pagina pe care i-o poți trimite e aici:" → "ai aici un e-mail gata scris pentru el:" | describes the real page | important
- emails.md C1 | "Îți scriu înapoi azi." → "Îți răspund azi." | calque of "write back" | important
- emails.md D4 | "Îți scriu înapoi în aceeași zi." → "Îți răspund în aceeași zi." | calque of "write back" | important
- emails.md C2 | "E în regulă: 1.990 de lei nu sunt o decizie de luat în grabă." → "E în regulă: o decizie de 1.990 de lei nu se ia în grabă." | money isn't a decision | important
- emails.md C2 | "pagina pe care o poți trimite șefului sau celor de la HR e aici:" → "e-mailul gata scris pentru șef sau pentru HR e aici:" | describes the real page | important
- emails.md C3 | "Îți scriu ultima dată despre înscrierea începută acum câteva zile." → "E ultimul meu e-mail despre înscrierea începută acum câteva zile." | "ultima dată" = "last time" | important
- emails.md D1 | "ai și 30 de minute doar cu mine sau cu Mihai, ca să stabilim proiectul final." → "ai și o sesiune individuală de 30 de minute cu mine sau cu Mihai, ca să stabilim proiectul final." | "s-o programăm" needs a noun | important
- emails.md D2 | "Mai e o săptămână până la prima sesiune." → "[DACĂ plata înainte de 24 ianuarie]Mai e o săptămână până la prima sesiune.[/DACĂ][DACĂ plata din 24 ianuarie încolo]Prima sesiune e marți, 2 februarie.[/DACĂ]" | wrong for late buyers | important
- emails.md D-rate | "Suma se retrage automat de pe cardul" → "Suma se debitează automat de pe cardul" | banking term | important
- emails.md D-rate | "3 days before instalment 2 and 3 days before instalment 3, at 09:00" → "3 days before instalment 2, at 09:00" | there are only 2 instalments | important
- emails.md (rules) | "plus the instalment rule: if you quit before session 6, the remaining instalments are cancelled." → "plus the instalment rule: if you withdraw within the 14 days, the second instalment is cancelled." | contradicts D1, an implicit refund | important (owner decision)

### Nits

- index.html | "'Planul tău pentru meseria ta'" → "'Planul pentru munca ta'" | "tău… ta", "meserie" is narrow | nit
- plan.html | "Ai folosit ChatGPT sau Claude la muncă?" → "Cât de des folosești ChatGPT sau Claude la lucru?" | matches the answer options | nit
- plan.html | "La curs le pui la punct pe cazurile tale" → "La curs le adaptezi la cazurile tale" | more natural | nit
- plan.html | "Îți poți retrage acordul pentru e‑mailuri oricând, din orice e‑mail." → "Te poți dezabona oricând, din linkul de la finalul oricărui e‑mail." | says how | nit
- plan.html + inscriere.html | "`Mai sunt ${C.seatsLeft} locuri din ${C.seatsTotal}`" → "`${C.seatsLeft === 1 ? 'Mai e un singur loc' : 'Mai sunt ' + C.seatsLeft + ' locuri'} din ${C.seatsTotal}`" | "1 locuri" | nit
- inscriere.html | "(opțional, dar necesar pentru WhatsApp)" → "(opțional, doar pentru WhatsApp)" | shorter, clearer | nit
- inscriere.html | "Același total, fără cost în plus." → "Același total, fără dobândă sau comision." | more concrete | nit
- inscriere.html | "Caută în ANAF" → "Completează din ANAF" | says what it does | nit
- inscriere.html | "Scrie-ne numele tău." → "Scrie numele și prenumele." | matches the other error messages | nit
- inscriere.html | "Îți arătăm cum îl faci înainte de start." → "Îți arătăm cum te abonezi, înainte de prima sesiune." | "îl faci" is vague | nit
- confirmare.html | "`Ți-ai rezervat locul, ${first}.`" → "`Bine ai venit în grupă, ${first}.`" | paid ≠ reserved; matches D1 | nit
- confirmare.html | "<p>Instalezi Claude pas cu pas, apoi verificăm împreună că totul merge." → "<p>Urmezi ghidul video și instalezi Claude, apoi verificăm împreună că totul merge." | mentions the guide in the title | nit
- confirmare.html | "Păstrăm locul 3 zile lucrătoare, cel mult până pe 31 ianuarie. După ce vine plata, primești factura." → "Îți păstrăm locul 3 zile lucrătoare, dar nu mai târziu de 31 ianuarie." | repeated in step 2 | nit
- firma.html | "Subiect: Aprobare pentru un curs de AI" → "Subiect: Cerere de aprobare pentru un curs de AI" | clearer request (change the mailto subject too) | nit
- firma.html | "Deschide în e‑mail" → "Deschide în aplicația de e‑mail" | clearer action | nit
- firma.html | "Numele participantului" → "Numele participanților" | the form allows up to 5 seats | nit
- firma.html | "cu oferta pentru ${seats} colegi" → "cu oferta pentru ${seats} locuri" | "colegi" excludes you | nit
- plans/avocat.json + plan.html | "iar limitarea răspunderii sau clauza penală scapă când ești grăbit" → "iar limitarea răspunderii sau clauza penală îți scapă când ești grăbit" | needs the dative | nit
- plans/avocat.json + plan.html | "cu temeiurile lăsate de completat de tine" → "cu temeiurile lăsate necompletate, pentru tine" | double "de" | nit
- plans/avocat.json + plan.html | "Ce să verific: dacă ICCJ a dat pe tema asta" → "Ce să verific: dacă ICCJ a pronunțat pe tema asta" | legal register | nit
- plans/contabil.json + plan.html | "Până la 100 de linii odată." → "Câte cel mult 100 de linii o dată." | "odată" ≠ "o dată" | nit
- plans/contabil.json + plan.html | "Nu lipi în AI nimic" → "Nu lipi în chat nimic" | same as the other plans | nit
- plans/marketing.json + plan.html | "Landing page-ul verificat contra reclamei" → "Landing page-ul, comparat cu reclama" | "contra" is a calque | nit
- plans/altceva.json + plan.html | "pe care trebuie să-l tranșezi" → "pe care trebuie să-l închizi" | you settle a dispute, not a thread | nit
- emails.md A7, B1, B3 | "sesiune 1:1" / "sesiuni 1:1" → "sesiune individuală" / "sesiuni individuale" (subject and table row included) | "1:1" is an anglicism | nit
- emails.md A6 | "îți spune unde s-a rupt" → "îți spune unde te-ai împotmolit" | odd metaphor | nit
- emails.md A2 | "numeri greșelile pe cazuri din munca ta" → "măsori cât greșește pe cazuri din munca ta" | clearer verb | nit
- emails.md A3 | "o bancă de care nu mai ai în stoc" → "o bancă de grădină care nu mai e în stoc" | "bancă" is ambiguous | nit
- emails.md A7 | "Factura o poți primi pe tine sau pe firmă." → "Factura o emitem pe numele tău sau pe firmă." | "primi pe tine" is awkward | nit
- emails.md B3-alt | "Ce facem în fiecare dintre cele zece sesiuni" → "Ce facem în cele cinci săptămâni" (subject and table row) | the body is by week | nit
- emails.md D1 | "Mulțumesc. Locul tău în grupa din februarie e rezervat." → "Mulțumesc. Locul tău în grupa din februarie e confirmat." | paid, not reserved | nit
- emails.md D2 | "Pregătim totul pentru lecția 0" → "Pregătim totul pentru prima sesiune" (subject and table row) | "lecția 0" exists nowhere else | nit
- emails.md B4 | "feedbackul" → "feedback-ul" | the landing page uses the hyphen | nit

## What would make it a 9

1. **Fix the seven blockers.** B4's "nu mi se potrivește" answer, the boss e-mail link, the certificate in checkout, A7 and B6, the B6 duplicate line, and the 1.644,63 net price.
2. **One set of facts, said one way.** Put the certificate line ("certificat de absolvire, dacă predai proiectul final") in every price summary: checkout, plan bridge, A7, B1, B6. Pick one instalment rule (the 14-day one) and delete the "before session 6" rule, or publish it. Confirm the automatic card debit before checkout states it. Use "se debitează" everywhere. Use "rezervat" only for the bank-transfer hold and "confirmat" / "bine ai venit" after card payment.
3. **Call `firma.html` what it is.** It is an e-mail builder for the employee, not a page for the boss. Either add a short block for the boss (syllabus by week, certificate, invoice, "neacreditat ANC") and send the boss link there, or change every "pagina pe care o trimiți șefului" line in the e-mails, as above. Raise the boss e-mail to bank or law-firm register: vocative "doamnă / domnule", no "AI-ul", no "cam".
4. **Remove the last calques.** "Îți scriu înapoi", "n-ai ce face", "tot inginer", "1:1", "procesatorului", "se retrage automat", "pune deoparte", "nu din impresii", "Pentru că ar plăti firma".
5. **Make each link match its label.** "Programa e aici" must open the syllabus, not checkout. In A0, the "today" exercise must not compete with the plan's "Încearcă azi".
6. **Remove dates that go stale and branches that never trigger.** The "noiembrie" in the accountant plan, D2's "o săptămână" for late buyers, `ore_saptamana < 4` against the stored sub3 / 3-6 / peste6, and "instalment 3".
7. **Get a lawyer's line on the withdrawal right for a service that starts inside the 14 days**, then word checkout and D1 accordingly. Until then, keep "fără să spui de ce" and never pair it with anything that sounds like "banii înapoi".
