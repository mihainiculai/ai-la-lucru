# Funnel review, round 2: Romanian copy

Reviewer: native Romanian senior copywriter and editor (banks, law firms, education).
Re-read after `reviews/funnel1_changes.md`: every visible string, JS included, in the funnel pages, `#planDialog`, `funnel.js`, the five plans (still identical to the embedded `PLAN`) and `funnel/emails.md`.
This file lists **only what remains**.

## Scores

**Overall: 8 / 10** (round 1: 7.5)

| Criterion | Score | Comment |
|---|---|---|
| Reads as native Romanian | 8.5 | Most calques are gone. A few new ones came in with the new copy: an orphan clause under the terms box, a fronted object missing "de", "Secretul profesional rămâne al tău". |
| Register and "tu" consistency | 8.5 | The dialog and the boss e-mail are fixed. |
| Clarity and precision | 8 | Two issues: the plan strip attaches the feedback to the automation, and the checkout's transfer note says you pay today. |
| Factual consistency | 7.5 | Confirmation shows the consumer withdrawal right on company invoices. The certificate is still missing from B6. A7 and A8 still describe `firma.html` as a page for the boss. |
| Legal and trust wording | 7.5 | The early-start box is a good addition, but its wording is loose, and the terms box now reads wrong. |
| Profession content (plans) | 9 | The new tasks are good (promo reductions, received e-Factura invoices). What's left is small polish. |

Per page: dialog 8.5 · plan 8.5 · inscriere 7.5 · confirmare 8 · firma 8.5 · emails 8.

## Facts still open (owner or lawyer)

- **When the 14 days start.** Now "de la plată" everywhere (fixed while I was reviewing). The lawyer confirms that the right runs from payment and not from the contract date.
- **Automatic second instalment.** Checkout and confirmation state it as fact, while `emails.md` (D-rate) still has it `[DE CONFIRMAT]`.
- **The 199 lei per session rule** is consistent in checkout and D1. The ⚖ marker stays until the lawyer has checked it.

## Remaining replacements

Format: FILE | "old exact string" → "new exact string" | reason | severity.
Plan fixes go into `funnel/plans/<job>.json` **and** the embedded `PLAN` in `plan.html`. For `emails.md` the e-mail ID follows the file name.

### Blockers

- inscriere.html | "<span>Am citit și accept termenii.</span>" → "<span>Am citit și accept termenii și condițiile și am luat la cunoștință informațiile despre dreptul de retragere.</span>" | consent belongs in label | blocker
- inscriere.html | "</a> și am luat la cunoștință <a" → "</a> · <a" | orphan clause without subject | blocker
- inscriere.html | ">informațiile despre dreptul de retragere</a></p>" → ">Dreptul de retragere</a></p>" | link names the document | blocker
- confirmare.html | "$('#refund').textContent = C.refund;" → "$('#refund').textContent = o.who === 'firma' ? 'Pentru facturile pe firmă nu se aplică dreptul de retragere al consumatorilor.' : C.refund + (o.early ? ' Ai cerut să începi mai devreme: dacă te retragi după start, plătești sesiunile ținute.' : '');" | company buyers see consumer right | blocker

### Important

**inscriere.html**
- inscriere.html | "`Azi plătești prima rată, ${F.lei(C.rate)}. Pentru a doua rată îți trimitem proforma pe ${when}. Total: ${F.lei(C.price)}.`" → "`Acum primești proforma pentru prima rată, ${F.lei(C.rate)}. Pe a doua ți-o trimitem pe ${when}. Total: ${F.lei(C.price)}.`" | nothing is paid today | important
- inscriere.html | "Vreau să încep cursul înainte să treacă cele 14 zile de retragere. Înțeleg că, dacă mă retrag după ce a început, plătesc sesiunile ținute până atunci (199 de lei pe sesiune)." → "Vreau să încep cursul înainte să expire termenul de retragere de 14 zile. Înțeleg că, dacă mă retrag după prima sesiune, plătesc sesiunile ținute până atunci, câte 199 de lei pe sesiune." | loose legal wording | important

**plan.html**
- plan.html | "<b>Ce faci azi într-un chat, la curs transformi în ceva ce merge singur:</b> pe fișierele tale, la oră fixă, cu feedback scris de la noi. 10 sesiuni live, din 2 februarie." → "<b>Ce faci azi de mână într-un chat, la curs transformi în ceva care merge singur,</b> pe fișierele tale și la oră fixă. 10 sesiuni live din 2 februarie, cu feedback scris la fiecare temă." | feedback was attached to automation | important

**Plans (JSON + embedded PLAN)**
- plans/marketing.json + plan.html + emails.md A0 | "Pornești din date, nu din impresii." → "Pornești din date, nu din bănuieli." | impresii is a pasted metric | important
- plans/avocat.json + plan.html | "Secretul profesional rămâne al tău." → "Obligația de secret profesional rămâne a ta." | reads as owning the secret | important
- plans/altceva.json + plan.html | "Altfel, scrie Persoana A în loc de nume, CNP, salarii, date de clienți și oprește din setări antrenarea pe conversații." → "Altfel, scrie Persoana A în loc de nume, șterge CNP-urile, salariile și datele clienților și oprește din setări antrenarea pe conversații." | salaries get deleted, not renamed | important
- plans/antreprenor.json + plan.html | "un preț sau o cantitate greșită afli abia când te sună contabila." → "de un preț sau de o cantitate greșită afli abia când te sună contabila." | fronted object needs de | important
- plans/antreprenor.json + plan.html | "Că răspunsul nu promite mai mult decât ai scris; la retur sau garanție, verifică OUG 34/2014 și OUG 140/2021 pe legislatie.just.ro." → "Verifică dacă răspunsul promite doar ce ai scris tu; la retur sau garanție, citește OUG 34/2014 și OUG 140/2021 pe legislatie.just.ro." | label needs a verb first | important
- plans/antreprenor.json + plan.html | "Fiecare diferență, în PDF-ul facturii din SPV și în comandă." → "Verifică fiecare diferență în PDF-ul facturii din SPV și în comandă." | label needs a verb first | important
- plans/contabil.json + plan.html | "Fiecare cifră, cu contul și coloana indicate în balanță; rezultatul cumulat, cu soldul lui 121 sau cu totalul claselor 6 și 7." → "Verifică fiecare cifră cu contul și coloana indicate în balanță, iar rezultatul cumulat, cu soldul contului 121 sau, dacă închizi anual, cu diferența dintre rulajele cumulate ale claselor 7 și 6." | totalul claselor is imprecise | important

**emails.md**
- emails.md A4 | "[DACĂ ore_saptamana < 4]" → "[DACĂ ore_saptamana = sub3]" | condition never matches | important
- emails.md A7 | "Dacă ai întrebări înainte să te hotărăști, răspunde-mi la e-mailul ăsta. Îți spun sincer dacă cursul ți se potrivește sau nu." → "" | duplicate call to action, delete | important
- emails.md A7 | "proiectul final, analizat de noi, și certificatul de absolvire, dacă îl predai." → "proiectul final, analizat de noi, și, dacă îl predai, certificatul de absolvire emis de LUCID LABS S.R.L. (fără recunoaștere națională ANC)." | your certificate wording rule | important
- emails.md A7 | "am pregătit o pagină pe care o poți trimite mai departe, șefului sau celor de la HR: programa, factura și certificatul de la final, un certificat de absolvire emis de LUCID LABS S.R.L. (fără recunoaștere națională ANC). O găsești aici:" → "am pregătit un e-mail gata scris pentru șef sau pentru HR, cu prețul, factura pe firmă și certificatul de absolvire emis de LUCID LABS S.R.L. (fără recunoaștere națională ANC). Îl găsești aici:" | page is for the employee | important
- emails.md A8 | "Pagina pentru șef sau pentru HR, cu programa și factura, e aici:" → "E-mailul gata scris pentru șef sau pentru HR e aici:" | page is for the employee | important
- emails.md B4 | "Da. Pe lângă factură primești programa cursului, iar la final, dacă îți predai proiectul, un certificat de absolvire emis de LUCID LABS S.R.L. (fără recunoaștere națională ANC)." → "Da. Alegi factura pe firmă la înscriere sau ceri o proformă. La final, dacă îți predai proiectul, primești un certificat de absolvire emis de LUCID LABS S.R.L. (fără recunoaștere națională ANC)." | answers the actual question | important
- emails.md B4 | "Legea îți dă 14 zile de la plată ca să te retragi, fără să spui de ce. Dacă între timp au început sesiunile, plătești doar sesiunile ținute." → "Ca persoană fizică, ai 14 zile de la plată ca să te retragi, fără să spui de ce. Dacă ai cerut să începi mai devreme și sesiunile au început, plătești doar sesiunile ținute." | early-start condition missing | important
- emails.md B6 | "- înregistrări disponibile 6 luni;" → "- înregistrări disponibile 6 luni și certificat de absolvire emis de LUCID LABS S.R.L. (fără recunoaștere națională ANC), dacă predai proiectul final;" | certificate still missing | important

### Nits

- funnel.js | "să renunți în 14 zile de la plată" → "să te retragi în 14 zile de la plată" | same legal verb as D1 | nit
- inscriere.html | "Cursul începe în mai puțin de 14 zile: bifează că vrei să începi acum." → "Cursul începe în mai puțin de 14 zile, așa că trebuie să bifezi căsuța de mai sus." | says which box | nit
- confirmare.html | "Ți-ai rezervat locul.</h1>" → "Bine ai venit în grupă.</h1>" | matches the named variant | nit
- confirmare.html | "<title>Ți-ai rezervat locul | AI la lucru</title>" → "<title>Bine ai venit în grupă | AI la lucru</title>" | matches the heading | nit
- plan.html | "`La curs: lecția ${t.lesson}, ${LESSON[t.lesson] || ''}`" → "`La curs, lecția ${t.lesson}: ${LESSON[t.lesson] || ''}`" | capital letter after comma | nit
- plans/marketing.json + plan.html | "compară conceptele cu un A/B test, nu în același ad set." → "testează conceptele printr-un A/B test, nu în același ad set." | wrong verb, repeated | nit
- firma.html | "encodeURIComponent('Aprobare pentru un curs de AI')" → "encodeURIComponent('Cerere de aprobare pentru un curs de AI')" | mailto subject differs | nit
- firma.html | "Cursul e ținut de doi ingineri în inteligență artificială de la Adobe." → "Cursul e ținut de Ștefan Uifalean și Mihai Niculai, ingineri în inteligență artificială la Adobe." | names add credibility | nit
- firma.html | "'[procesul de la noi]'" → "'[numele procesului]'" | colloquial, repeats the sentence | nit
- firma.html | "Pe firmă, pe cabinet sau pe SCA, cu CIF-ul ei, transmisă prin e‑Factura" → "Pe firmă, pe cabinet sau pe SCA (cu CUI sau CIF), transmisă prin e‑Factura" | ei has no antecedent | nit
- firma.html | "și nu e acreditat ANC." → "și nu are recunoaștere națională ANC." | one certificate wording | nit
- firma.html | "(neacreditat ANC)" → "(fără recunoaștere națională ANC)" | one certificate wording | nit
- emails.md A7 | "primești în plus o sesiune 1:1 de 30 de minute cu unul dintre noi" → "primești în plus o sesiune individuală de 30 de minute cu unul dintre noi" | anglicism | nit
- emails.md B1 | "primești în plus o sesiune 1:1 de 30 de minute cu mine sau cu Mihai" → "primești în plus o sesiune individuală de 30 de minute cu mine sau cu Mihai" | anglicism | nit
- emails.md B3 (subject and table row) | "Până duminică: o sesiune 1:1 pentru proiectul tău" → "Până duminică: o sesiune individuală pentru proiectul tău" | anglicism | nit
- emails.md B3 | "primește o sesiune 1:1 de 30 de minute" → "primește o sesiune individuală de 30 de minute" | anglicism | nit
- emails.md B3 | "avem un număr limitat de ore pentru sesiuni 1:1" → "avem un număr limitat de ore pentru sesiunile individuale" | anglicism | nit
- emails.md B3-alt (subject and table row) | "Ce facem în fiecare dintre cele zece sesiuni" → "Ce facem în cele cinci săptămâni" | body goes by week | nit
- emails.md B3-alt | "Numeri greșelile AI-ului pe cazuri din munca ta și le reduci." → "Măsori cât greșește AI-ul pe cazuri din munca ta și înveți să reduci greșelile." | clearer verb | nit
- emails.md H1 | "Vezi repede ce prinde AI-ul și ce scapă." → "Vezi repede ce prinde AI-ul și ce-i scapă." | scapă needs the dative | nit
- emails.md D1 | "Condițiile sunt în Termeni." → "Detaliile sunt în Termenii și condițiile atașate." | names the document | nit
- emails.md D2 (subject and table row) | "Pregătim totul pentru lecția 0" → "Pregătim totul pentru prima sesiune" | lecția 0 exists nowhere | nit
- emails.md P1 | "iar locul îți rămâne păstrat până pe" → "iar locul ți-l păstrăm până pe" | more natural | nit

## What would make it a 9

1. **Fix the four blockers.** The terms box and its links have to read as one correct consent sentence. Confirmation must not show consumer rights to company buyers.
2. **Keep A0 generated from the JSON.** It is back in sync. After the plan fixes above (for example "nu din impresii"), regenerate it again.
3. **Use one certificate line, everywhere it appears.** That means A7, B4, B6, the company P.S. lines and `firma.html`, all with the wording you set in `emails.md`.
4. **Close the two facts that are still open:** the automatic card debit and the lawyer's view on early start / 199 lei. Then remove the ⚖ and `[DE CONFIRMAT]` markers.
