# AI la lucru: email sequences, February 2027 cohort

Written 27 November 2026 and revised the same day after funnel review 1 (`reviews/funnel1_*.md`). Plan from `reviews/funnel_research.md`, section 6.3, with its dates replaced by the confirmed facts below. Landing-page voice and demo content come from `index.html` and `demos.js`.

## Read this first

**Confirmed facts used in every email**

- 10 live sessions in 5 weeks on Zoom, Tuesday and Thursday, 19:00–20:30.
  - Week 1: 2 and 4 February 2027
  - Week 2: 9 and 11 February
  - Week 3: 16 and 18 February
  - Week 4: 23 and 25 February
  - Week 5: 2 and 4 March
- **No money-back guarantee** (owner decision, 28 November). Only the statutory 14-day withdrawal right for private individuals applies (OUG 34/2014). Never promise a refund in any email. There is no "before session 6" rule and no other cancellation rule beyond the statutory one.
- Homework after every session (1–2 hours, on a case from the student's own work). Written feedback arrives before the next session. The group answers questions the same day. About 6 hours a week. Recordings stay available for 6 months.
- Before the start, students install Claude by following a video guide, and the instructors check together with them that it works. The Claude subscription is included for 2 months: from Tuesday 26 January (a week before the start, so the setup check runs on the real account) until about 26 March, three weeks after the last session. Each student gets a seat in our Claude Team workspace, invited on their own email. Students who enroll after 26 January are invited the day they pay.
- Price 2.190 lei VAT included, or 2 monthly instalments of 1.095 lei (same total, no extra cost). There are only two instalments; never mention a third. Invoice to a person or a company. 20 seats. Enrollment closes Sunday 31 January 2027, 23:59.
- Bank transfer: the checkout sends a pro forma and holds the seat for 3 working days, but no later than 31 January. The seat is the buyer's when the payment arrives.
- Certificate: whoever hands in the final project gets "certificatul AI la lucru". Not called "certificat de absolvire", which in Romania is the name of the ANC-accredited diploma.

**Marked items that need an owner decision before sending**

| Marker | Where | Decision needed |
|---|---|---|
| `[DE CONFIRMAT]` | D1, D2, D3, D-rate, P2 | The setup-check date (`{{data_verificare}}`), how invoices are delivered, whether instalments are charged automatically, and whether a transfer the buyer has proved on the last hold day keeps the seat until the money arrives. |
| `⚖` | B4, D1, P1 | Withdrawal wording, for a lawyer to check. D1 states the proportional amount for an early start as 219 lei per live session held (2.190 ÷ 10). That figure is a reviewer proposal; the owners confirm it, and it only works if the checkout records the express request to start early (`cerere_incepere`). |
| `{{iban}}`, `{{banca}}` | P1 | The real account details. `confirmare.html` still shows `[de completat]`. |
| `[OPȚIONAL, DE LA ...]` | A6 | Room for one true detail from Mihai and one from Ștefan. The email works without them. Never fill it with invented details. |
| `{{locuri_ramase}}` | A7 (optional line), B5 | Use it only with the real number of paid enrollments. See the note at B5. |

**Rules that hold across all emails**

- **Consent.** Only leads with `marketing = true` (they ticked the box in the plan dialog, or opted in later on plan.html) get A1–A8, H1, B, C2 and C3. Everyone gets A0, but for a lead without consent A0 is the plan only, with no course promotion. Transactional emails go regardless of consent: C1 (the one reminder the checkout discloses), P1–P2 (the pro forma the buyer asked for) and D (the purchase).
- **D1 must include** the statutory 14-day withdrawal information (OUG 34/2014), with the T&C and the withdrawal form attached. Nothing else: no refund promise, no "before session 6" rule, no third instalment.
- **Links.** `{{link_programa}}` (the syllabus on the landing page) in the early emails, which explain the course. `{{link_inscriere}}` (the checkout) in every email where the reader has already decided or a deadline is close: A7, B4, B5, B5-alt, B6, B7, B7b, C and P. B3 uses `{{link_programa}}`.
- **Claude** is always "abonamentul Claude, inclus în preț, 2 luni". Never quote a separate cost.

- Sender: "Ștefan de la AI la lucru". Reply-to: an inbox that Ștefan and Mihai read every day. Every email asks for a reply, and several promise a same-day answer, so the inbox has to be staffed.
- Plain text, no images, no buttons. One main link per email (A7, A8 and C2 add `{{link_firma}}` only for the company-pays segment).
- No testimonials, student counts or results anywhere. The project examples in B2 are labelled as examples.
- The body is gender-neutral. It avoids adjectives that agree with the reader ("sigur", "hotărât", "pregătit") because the list has no gender field.
- Conditional blocks are written as `[DACĂ condiție]` … `[/DACĂ]`. Translate them into your email tool's syntax.
- The footer (unsubscribe link, company name, CUI, address) is added by the email tool. It is not repeated in the bodies.

## Segmentation notes per profession

The lab gives us `meserie`. The hr, vanzari and manager blocks were added on 28 November 2026, after funnel review 1, and have not been through a native-speaker or domain review yet. The consultant, achizitii, financiar, imobiliare and profesor blocks were added the same day, also unreviewed. The four optional one-tap questions in the research (hours per week, what to take off your plate, who pays, prior AI use) add the `platitor` and `ore_saptamana` fields when they exist. Where an email changes per profession, the variants are written out in full.

| Segment | What matters most to them | Where it shows up |
|---|---|---|
| **avocat** | Confidentiality and professional secrecy. Wrong article numbers or deadlines. Formal tone with clients. | A0, A2 (verify every article in the code), A3, A5 (the anonymisation block), B2, B4 |
| **contabil** | Client data in SPV, statements and payroll (CNP, IBAN, salaries). Rates and deadlines that change every year. Month-end volume. The year-end closing in February and March. | A0, A2 (rates and deadlines change), A3, A5, B2, B4 (the year-end closing) |
| **marketing** | Brand voice, speed, client reports. Copyright on images and invented statistics. Customer lists fall under GDPR. | A0, A1, A2, A5, B2 |
| **antreprenor** | Time and cost. Usually pays personally or through their own company, so the company invoice matters. Customer messages go out in their name. | A0, A5, A7 (company invoice), B2, C2 |
| **hr** | Candidate and employee personal data (CVs, timesheets, medical papers, salaries). Decisions about people stay with a human, and screening criteria must not discriminate. | A0, A1, A2, A3, A5, H1, B2 |
| **vanzari** | Numbers in offers (discounts, VAT, margin). Client contacts and special prices in CRM exports. Nothing promised in the firm's name that was not agreed. | A0, A1, A2, A3, A5, H1, B2 |
| **manager** | Usually employed, so the firm's AI policy comes first and the employer often pays. Team names, salaries and reviews stay out of the chat. | A0, A1, A2, A3, A5 (ask about the approved account), H1, B2, A7/A8 (the company pack) |
| **consultant** | Client data covered by NDAs and confidentiality clauses; figures in reports must be re-checked before they reach the client. Recommendations stay with the consultant. | A0, A1, A2, A3, A5, H1, B2 |
| **achizitii** | Negotiated prices, contract terms and supplier IBANs/CUIs are commercial data. Totals and delivery dates must be checked by hand. The buyer decides who to order from. | A0, A1, A2, A3, A5, H1, B2 |
| **financiar** | Non-public company figures (budgets, forecasts, cash positions, salaries by name). Every number that reaches management is checked by a human, and AI calculations must show their formulas. | A0, A1, A2, A3, A5, H1, B2 |
| **imobiliare** | Owner and buyer personal data (names, phones, exact addresses, financial situation). Listings must never claim features the agent did not provide, and prices come only from the owner's confirmed figures. | A0, A1, A2, A3, A5, H1, B2 |
| **profesor** | Pupils are minors: names, grades, health and family situations stay out of the chat. The AI prepares, the teacher decides the grade. Marking schemes must add up, and the curriculum is pasted in, not quoted from memory. | A0, A1, A2, A3, A5, H1, B2 |
| **altceva** | Usually employed, so often the employer pays. Needs permission from the company's AI policy. | A0, A5 (ask about the firm's policy), A7/A8 (the company pack) |
| **platitor = firma** (any profession) | Needs a document to forward to the manager or HR. | A7, A8, B4, C2: P.S. with `{{link_firma}}` |

---

# A. Nurture after opt-in (days 0–15)

Trigger: the plan dialog is submitted, from the lab ("Primește gratuit planul pentru …") or from "Încă te gândești?" in the price and closing sections. A0 goes to everyone; A1–A8 only to `marketing = true`. A lead who opts in later on plan.html starts at A1 the next day. One email every two days after day 1. Exit immediately on purchase, and pause while a pro forma is pending (`proforma_trimisa`).

**Holiday pause.** A1–A8 are not sent from 23 December to 3 January. Each lead's next A email goes on 4 January and the rest keep their spacing from there. H1 is the only email in the pause. A0 is never paused.

**Leads who opt in during the launch window (7–31 January)** get a compressed version: A0 on day 0, A1 on day 1, A2 on day 2, A3 on day 4. Lawyers and accountants also get A5 on day 6. After that they receive only the dated B emails that are still ahead of them. If an A email and a B email fall on the same day, the B email is sent and the A email moves to the next day.

**Leads who opt in after 31 January** get A0–A6, without A4: A4 names the February dates ("Pe 4 martie", "Dacă februarie e o lună încărcată"). Send A4 only once the next cohort's dates replace them. A7 and A8 stay paused until the next cohort has confirmed dates and a price.

---

## A0. The plan

- **Timing:** immediately after sign-up (day 0)
- **Segment:** every new lead, with or without marketing consent. A0 delivers the plan the visitor asked for, so it is the one email everyone gets.
- **Source of truth:** each profession block is copied from `funnel/plans/<meserie>.json`: `promise` (after "Planul are "), `today.title` (without "Încearcă azi: "), `today.why`, `today.prompt` word for word, and the titles of tasks 2–5. When a plan file changes, regenerate its block here. Do not edit the prompt in the email only.
- **Consent:** only the `[DACĂ marketing = true]` blocks mention the course or later emails. A lead without consent gets the plan, the two safety lines and the closing line for non-consenters, nothing else.
- **No demo assumption:** leads also sign up from the price and closing sections without running the demos, so A0 never mentions them.
- **Subject:** Planul tău de AI pentru munca de {{meserie}}
  - altceva: Planul tău de AI pentru munca de birou
- **Preview:** Cinci sarcini din munca ta pe care le poți da AI-ului. Pe prima o poți încerca chiar azi.

```text
Salut, {{prenume}},

Sunt Ștefan, de la AI la lucru. Ți-am pregătit planul promis:

{{link_plan}}

Nu-ți trebuie nimic instalat: textele merg în ChatGPT, Claude sau Gemini, și în varianta gratuită. Înainte de primul text, două lucruri:
- în setările ChatGPT sau Claude, oprește folosirea conversațiilor tale la antrenarea modelelor; o faci o singură dată;
- completezi doar ce e între paranteze drepte. Client A rămâne Client A: nu pune nume reale.

[DACĂ meserie = avocat]
Planul are cinci sarcini din săptămâna unui avocat pe care AI-ul le face mai repede. Termenele procedurale și jurisprudența rămân la tine.

Dacă ai timp pentru una singură azi, începe cu prima: e-mailul către client după termen. Soluția e pe portal, clientul așteaptă vești, iar verificarea durează două minute. Câștigi timp chiar din seara asta.

Copiază textul de mai jos într-o conversație nouă:

---
Ești avocat litigator în România și scrii unui client fără pregătire juridică. Mai jos ai soluția pe scurt de pe portal.just.ro (sau dispozitivul încheierii), notițele mele de la termen și mesajul clientului.
Scrie un e-mail de cel mult 180 de cuvinte, în trei părți: ce s-a întâmplat azi, spus simplu; următorul termen, doar dacă apare în text; ce am nevoie de la client și până când. Explică între paranteze orice noțiune juridică (de exemplu „probă cu înscrisuri”).
Nu promite o soluție, nu estima șansele, nu calcula termene de cale de atac și nu inventa date sau sume. Dacă din soluția pe scurt nu reiese clar ce s-a decis, spune asta, nu ghici. Ton: [formal / cald].

Soluția pe scurt: [lipește de pe portal]
Notițe: [notițele tale, cu Client A și Partea B]
Mesajul clientului: [textul, fără nume și fără numărul dosarului]
---

Celelalte patru sarcini din plan:
2. Cronologia și harta probelor într-un dosar preluat
3. Contractul clientului, trecut prin checklist-ul firmei
4. Somația de plată, înainte de ordonanța de plată
5. Cercetare juridică fără practică judiciară inventată
[/DACĂ]

[DACĂ meserie = contabil]
Planul are cinci sarcini din luna ta de cabinet, de la actele lipsă la notificările din SPV. AI-ul le pregătește, tu le verifici și le semnezi.

Dacă ai timp pentru una singură azi, începe cu prima: mesajele pentru documentele lipsă. Închiderea vine oricum. În 10 minute ai mesajele, iar clientul primește lista exactă a plăților de justificat.

Copiază textul de mai jos într-o conversație nouă:

---
Ești asistentul unui cabinet de contabilitate din România. Se apropie închiderea lunii [luna]. Mai jos ai, pe fiecare client, plățile și încasările din extras pentru care nu am document (dată, sumă, explicația din extras) și alte acte care lipsesc.
Scrie pentru fiecare client un mesaj separat, de cel mult 80 de cuvinte, bun de trimis pe WhatsApp sau e-mail: politicos, dar ferm, la [tu / dumneavoastră]. Fiecare plată apare cu data, suma și explicația, ca clientul să știe exact ce factură sau bon să caute. Termenul meu: [data-limită]. Dacă actele nu ajung, spune doar ce am stabilit eu: [de ex. „se înregistrează pe luna următoare”].
Nu adăuga documente, termene, amenzi sau consecințe pe care nu le-am scris. La final, listează ce nu ți-e clar.

[lipește, de ex.: Client A | 03.11, 1.240 lei, „PLATA POS DEDEMAN” | pontajul; Client B | 12.11, 860 lei, „OP FURNIZOR”]
---

Celelalte patru sarcini din plan:
2. Reconcilierea extrasului bancar cu facturile din e-Factura
3. Notificarea ANAF de risc fiscal la TVA, desfăcută
4. Schimbarea fiscală explicată pe categorii de clienți
5. Raportul lunar pentru administrator, din balanță
[/DACĂ]

[DACĂ meserie = marketing]
Planul are cinci sarcini din săptămâna ta de marketing, de la raportul de campanii la reduceri și fișe de produs. Pornești din date, nu din bănuieli.

Dacă ai timp pentru una singură azi, începe cu prima: de ce s-a mișcat CPA-ul. Raportul vine oricum săptămâna asta, exportul îl ai deja, iar descompunerea CPA-ului îți dă explicația înainte de ședință.

Copiază textul de mai jos într-o conversație nouă:

---
Ești specialist în marketing digital și pregătești raportul de campanii pentru [șef / client], într-un business [e-commerce / lead gen / clinică]. Ținta: [CPA sau ROAS țintă]. Mai jos e exportul pe [perioada 1] vs. [perioada 2], pe campanii: cheltuială, impresii, CPM, clicuri pe link, CTR pe link, frecvență, conversii, CPA, ROAS.
1. Tabel: campanie | metrică | perioada 1 | perioada 2 | variație %. Doar rândurile care explică mișcarea CPA-ului.
2. Descompune variația CPA-ului în CPM, CTR pe link și rata de conversie (conversii ÷ clicuri pe link), cu calculul arătat.
3. Două secțiuni separate: „Ce arată datele” și „Ipoteze de verificat”, inclusiv dacă scăderea conversiilor poate veni din măsurare (consimțământ, pixel, atribuire), nu din campanie.
4. Maximum 3 acțiuni, fiecare legată de un rând din tabel.
5. E-mail de raport sub 150 de cuvinte, fără jargon.
Nu inventa cifre, benchmark-uri sau cauze externe. Dacă lipsește o coloană, spune ce lipsește. Marchează ce nu e sigur.
[exportul lipit aici]
---

Celelalte patru sarcini din plan:
2. Reducerile, verificate față de prețul minim din 30 de zile
3. Concepte noi pentru Meta, din reclamele care au mers
4. Obiecțiile clienților, din review-uri, în reclame
5. Titluri și descrieri pentru sute de produse, din feed
[/DACĂ]

[DACĂ meserie = antreprenor]
Planul are cinci treburi care îți mănâncă săptămâna, de la mesajele clienților la banii neîncasați, pregătite de AI ca ciornă. Tu verifici și decizi.

Dacă ai timp pentru una singură azi, începe cu prima: întrebările care se tot repetă. Ai deja mesajele în telefon. În 15 minute vezi ce te întreabă clienții cel mai des și ai răspunsurile scrise o dată.

Copiază textul de mai jos într-o conversație nouă:

---
Ești responsabilul cu relația cu clienții într-o firmă din România care [ce vinzi]. Tonul nostru: [ex.: la „tu”, cald, scurt]. Mai jos ai mesaje recente de la clienți, de pe WhatsApp, e-mail și Facebook, și regulile noastre.
1. Grupează mesajele pe întrebări, într-un tabel: întrebare | de câte ori apare (numără, nu estima) | un exemplu, citat exact.
2. Pentru fiecare întrebare, un răspuns de cel mult 60 de cuvinte, scris doar din regulile de mai jos.
3. Marchează „RĂSPUNDE UN OM” la tot ce ține de bani înapoi, reclamații, excepții sau situații pe care regulile nu le acoperă.
Nu inventa termene, prețuri, stocuri sau politici. Nu scrie „am verificat comanda”: tu nu vezi comenzile. Unde lipsește o regulă, scrie „REGULĂ LIPSĂ”.

Regulile noastre: [livrare, retur, plată, program, garanție]
Mesajele: [lipește, cu Client A, Client B în loc de nume]
---

Celelalte patru sarcini din plan:
2. Oferta personalizată din cererea clientului
3. Facturile neîncasate și mesajele de reamintire
4. Recenzia de o stea și reclamația, în vocea firmei
5. Facturile primite în SPV, verificate înainte să plătești
[/DACĂ]

[DACĂ meserie = hr]
Planul are cinci sarcini din munca ta de HR: anunțul, CV-urile, întrebările angajaților, pontajul și primele 30 de zile. Tu decizi, AI-ul pregătește.

Dacă ai timp pentru una singură azi, începe cu prima: anunțul și grila de evaluare. Ai oricum un post deschis. În 10 minute ai anunțul, grila și întrebările de interviu, toate pornite din notițele tale.

Copiază textul de mai jos într-o conversație nouă:

---
Ești specialist în recrutare în România. Pregătești anunțul pentru postul [titlul postului] într-o firmă [domeniu, mărime], la [oraș / remote / hibrid]. Mai jos e fișa postului sau notițele mele despre ce face omul în primele 6 luni.
1. Anunț de maximum 180 de cuvinte, cu „Ce faci”, „Ce ne trebuie” și „Ce oferim”, la [tu / dumneavoastră]. Cerințele obligatorii separate de cele dorite, maximum 5 la fiecare.
2. Grilă de evaluare: 5 criterii, fiecare cu ce arată un candidat slab, unul bun și unul foarte bun.
3. 6 întrebări de interviu legate de criterii, fiecare cu ce urmărești în răspuns.
Fără formulări care exclud după vârstă, sex, stare civilă sau etnie. Nu inventa salariu, beneficii sau program: scrie „DE COMPLETAT”. Marchează ce nu e clar în notițe.

Fișa postului / notițe: [lipește aici]
---

Celelalte patru sarcini din plan:
2. Prima triere a CV-urilor, pe criteriile postului
3. Răspunsul pentru angajat, din regulamentul intern
4. Pontajul lunii, verificat înainte de statul de plată
5. Planul pentru primele 30 de zile ale angajatului nou
[/DACĂ]

[DACĂ meserie = vanzari]
Planul are cinci sarcini din munca ta de vânzări, de la follow-up și pipeline la caiete de sarcini și negocieri. AI-ul pregătește, tu decizi.

Dacă ai timp pentru una singură azi, începe cu prima: follow-up cu un motiv real. Notițele din CRM le ai deja, iar în 15 minute afli cine merită sunat azi și ai mesajele scrise.

Copiază textul de mai jos într-o conversație nouă:

---
Ești om de vânzări B2B în România și scrii mesaje de follow-up pentru ofertele trimise care au rămas fără răspuns. Tonul meu: [ex.: la „dumneavoastră”, direct, cald, fără limbaj de corporație]. Azi e [data]. Mai jos sunt notițele din CRM pentru [5–10] oferte deschise: client (codat Client A, Client B), ce am oferit, data ofertei, ultimul contact, ce a spus clientul, valoarea.
1. Tabel: client | zile de la ofertă | ultimul contact | prioritate (mare / medie / mică) | motivul priorității, din notițe.
2. Pentru fiecare ofertă, un mesaj de cel mult 70 de cuvinte, cu un motiv real să scriu acum (o întrebare a clientului, un termen, o informație nouă), nu „revin la oferta mea”. Un singur pas următor, concret.
3. La ofertele fără niciun motiv în notițe, scrie „NU AM MOTIV”, fără mesaj.
Nu inventa promisiuni, reduceri, termene sau lucruri spuse de client. Nu presa. Marchează ce presupui.

Notițele: [lipește din CRM, fără nume, telefoane sau CUI]
---

Celelalte patru sarcini din plan:
2. Notițele din apel, transformate în minută și pași următori
3. Raportul de pipeline pentru ședința de luni
4. Cerere de ofertă sau caiet de sarcini: ce cere, ce acoperi
5. Cererea de reducere: cât poți da fără să pierzi marja
[/DACĂ]

[DACĂ meserie = manager]
Planul are cinci sarcini din săptămâna unui manager de echipă, de la raportul de status la feedback, oferte și buget, cu texte gata de lipit.

Dacă ai timp pentru una singură azi, începe cu prima: raportul de status, din actualizările echipei. Actualizările le ai deja prin e-mail și chat, iar în câteva minute vezi ce întârzie înainte să te întrebe cineva.

Copiază textul de mai jos într-o conversație nouă:

---
Ești managerul de proiect care pregătește raportul de status pentru [conducere / client]. Mai jos sunt actualizările primite de la echipă pentru proiectul [nume proiect], numele fiind înlocuite cu roluri (Dezvoltator 1, Designer, Achiziții), plus planul inițial: etape, termene, buget.
1. Tabel: etapă | stare (verde / galben / roșu) | ce s-a făcut | ce urmează | termen din plan.
2. Trei secțiuni separate: „Ce e livrat”, „Ce întârzie și de ce”, „Ce am nevoie de la conducere”.
3. Riscurile care apar în actualizări, nu cele generale, fiecare cu citatul din care reiese.
4. Un e-mail de status sub 150 de cuvinte, fără jargon.
Nu inventa procente de realizare, termene sau cauze. Dacă o actualizare e vagă („merge bine”), spune că nu poți stabili starea. Marchează ce ai dedus, nu citit.

Plan: [lipește planul]
Actualizări: [lipește actualizările]
---

Celelalte patru sarcini din plan:
2. Discuția de feedback pregătită în fapte, nu în impresii
3. Ofertele de la furnizori, puse pe aceleași criterii
4. Planul proiectului, de la brief la etape și riscuri
5. Bugetul proiectului: abaterile, explicate pentru financiar
[/DACĂ]

[DACĂ meserie = consultant]
Planul are cinci sarcini din munca ta de consultant: propunerea, interviurile, cifrele, rezumatul și raportul de progres. AI-ul pregătește, tu decizi.

Dacă ai timp pentru una singură azi, începe cu prima: propunerea comercială din brief. Ai oricum o propunere de scris. În 15 minute ai structura, etapele și ipotezele, toate din notițele tale.

Copiază textul de mai jos într-o conversație nouă:

---
Ești consultant de management în România și scrii propunerea comercială pentru un proiect la [Client A, domeniu, mărime]. Mai jos sunt notițele mele din discuția cu clientul și brief-ul lui, în cuvintele lui.
1. Rezumat al problemei clientului, în maximum 5 rânduri, cu formulările lui.
2. Abordare în 3–4 etape: ce facem, ce livrăm, câte săptămâni, ce ne trebuie de la client.
3. Ce NU include propunerea (maximum 5 puncte) și ipotezele pe care se sprijină.
4. Structura de onorariu: doar etapele și unitatea (zile-om / sumă fixă), cu „DE COMPLETAT” unde pun eu cifra.
Nu inventa cifre, referințe, rezultate promise sau experiența firmei mele. Folosește doar ce e mai jos. Marchează ce nu e clar în brief.

Notițe și brief (Client A, Firma B, fără nume reale): [lipește aici]
---

Celelalte patru sarcini din plan:
2. Interviurile cu clienții, sintetizate pe teme și citate
3. Cifrele din analiză, refăcute înainte să ajungă la client
4. Raportul de 40 de pagini, în rezumat de o pagină
5. Raportul săptămânal de progres pentru client
[/DACĂ]

[DACĂ meserie = achizitii]
Planul are cinci sarcini din munca ta de achiziții: cererea de ofertă, confirmările, reclamația, livrările și stocul. Tu decizi, AI-ul pregătește.

Dacă ai timp pentru una singură azi, începe cu prima: cererea de ofertă către furnizori. Ai oricum o achiziție în lucru. În 10 minute ai e-mailul, lista de date cerute și întrebările care îți lipseau.

Copiază textul de mai jos într-o conversație nouă:

---
Ești specialist în achiziții într-o firmă din România. Pregătești cererea de ofertă pentru [produsul sau serviciul], către [număr] furnizori. Mai jos sunt cerințele mele: cantitate, specificații, termen de livrare dorit, locul livrării.
1. E-mail de cerere de ofertă, sub 150 de cuvinte, la [dumneavoastră / tu], cu termen de răspuns [data].
2. Lista informațiilor pe care furnizorul trebuie să le trimită, ca ofertele să se poată compara: preț unitar, TVA separat, transport, termen de livrare, condiții de plată, valabilitatea ofertei, garanție.
3. Întrebările la care cerințele mele nu răspund și care ar face ofertele greu de comparat.
Nu inventa cantități, specificații, termene sau condiții de plată: scrie „DE COMPLETAT”. Nu da prețuri de referință. Marchează ce nu e clar.

Cerințe: [lipește aici, fără numele furnizorilor]
---

Celelalte patru sarcini din plan:
2. Confirmările de comandă, verificate față de comandă
3. Reclamația către furnizor, din comandă și recepție
4. Livrările săptămânii: ce întârzie și ce scrii furnizorilor
5. Reaprovizionarea: ce comanzi și până când
[/DACĂ]

[DACĂ meserie = financiar]
Planul are cinci sarcini din munca ta în financiar: abateri, bugete, cash-flow, scenarii și nota pentru conducere. AI-ul pregătește, tu decizi.

Dacă ai timp pentru una singură azi, începe cu prima: comentariul la abaterile lunii. Tabelul realizat – buget îl ai deja, iar în 10 minute ai abaterile calculate și comentariul pentru conducere.

Copiază textul de mai jos într-o conversație nouă:

---
Ești controller într-o firmă din România și pregătești comentariul la raportul lunar de management pentru [luna]. Mai jos e tabelul cu realizat, buget și, dacă îl am, aceeași lună din anul trecut, pe linii (venituri, costuri, marjă), plus ce știu eu despre lună.
1. Tabel: linie | realizat | buget | abatere în lei | abatere în % | favorabilă / nefavorabilă. Arată formula pentru fiecare procent.
2. Primele 3 abateri ca mărime, fiecare cu un comentariu de maximum 2 propoziții, doar din explicațiile mele; unde nu am dat o cauză, scrie „CAUZĂ LIPSĂ”.
3. Cinci întrebări pe care le-ar pune directorul general, pornite din cifre.
Nu inventa cauze, cifre sau comparații cu piața. Marchează ce nu e clar.

Tabelul: [lipește, fără nume de clienți sau furnizori]
Explicațiile mele: [lipește]
---

Celelalte patru sarcini din plan:
2. Bugetele departamentelor, consolidate și verificate
3. Cash-flow pe 13 săptămâni din scadențe și plăți fixe
4. Scenarii pentru buget sau previziune, cu ipotezele la vedere
5. Nota de o pagină pentru conducere, din cifrele lunii
[/DACĂ]

[DACĂ meserie = imobiliare]
Planul are cinci sarcini din munca ta de agent imobiliar: anunțul, cererile, potrivirea clienților, follow-up-ul și raportul pentru proprietar.

Dacă ai timp pentru una singură azi, începe cu prima: anunțul scris doar din datele proprietății. Ai oricum o proprietate de listat. În 10 minute ai titlul, descrierea și lista de confirmat cu proprietarul, fără nimic inventat.

Copiază textul de mai jos într-o conversație nouă:

---
Ești agent imobiliar în România și scrii anunțul pentru [apartament / casă / teren], de [vânzare / închiriere], pentru [portalul pe care publici sau pagina agenției]. Mai jos sunt datele verificate ale proprietății: [tip, camere, suprafață utilă, etaj, zonă, dotări, preț cerut, ce spune Proprietar A].
1. Titlu de maximum 70 de caractere.
2. Descriere de maximum 150 de cuvinte, cu avantajele reale în ordinea importanței pentru un cumpărător.
3. Lista „Detalii”: câte un rând pentru fiecare dată de mai jos.
4. Lista „De confirmat cu proprietarul”: ce lipsește din date.
Descrie doar ce scrie mai jos. Nu adăuga dotări, vecinătăți, distanțe, vedere, orientare, an sau stare pe care nu ți le-am dat. Nu inventa prețuri, suprafețe sau adrese: scrie „DE COMPLETAT”. Marchează ce nu e clar.

Datele proprietății: [lipește aici, fără adresa exactă, telefon sau numele proprietarului]
---

Celelalte patru sarcini din plan:
2. Răspunsul la cererea primită de pe portal
3. Clientul și portofoliul: ce proprietăți i se potrivesc
4. După vizionare: follow-up pentru client și pentru proprietar
5. Raportul lunar pentru proprietar, cu cifrele la vedere
[/DACĂ]

[DACĂ meserie = profesor]
Planul are cinci sarcini din munca ta de profesor: lecția, testul, fișa pe trepte, feedbackul și mesajul către părinți. Tu decizi, AI-ul pregătește.

Dacă ai timp pentru una singură azi, începe cu prima: planul lecției, pornit din programă. Ai oricum o lecție de pregătit. În 10 minute ai planul pe minute, obiectivele și întrebările de verificare, toate din programa ta.

Copiază textul de mai jos într-o conversație nouă:

---
Ești profesor de [disciplina] în România, la clasa a [număr]-a. Pregătești lecția „[titlul lecției]”, de [durata] minute. Mai jos sunt fragmentul din programa școlară pentru această lecție și notițele mele despre clasă: ce știu elevii, unde se încurcă de obicei.
1. Plan pe minute: captare, explicație, exersare, verificare, temă. La fiecare etapă: ce face profesorul, ce fac elevii.
2. Maximum 3 obiective, formulate pentru elevi („la final vei ști să…”).
3. 5 întrebări de verificare a înțelegerii, cu răspunsul așteptat.
4. 3 greșeli frecvente la tema asta, cu o idee de corectare.
Folosește doar fragmentul de programă de mai jos; nu cita programa din memorie. Nu inventa date, exemple din manuale sau surse: scrie „DE VERIFICAT”. Fără numele școlii și al elevilor.

Programă: [lipește aici]
Clasa: [notițe, fără nume]
---

Celelalte patru sarcini din plan:
2. Testul cu barem, cu punctajele adunate la total
3. Fișa de lucru în trei trepte, pe aceeași temă
4. Feedback la lucrări, cu punctajele verificate
5. Mesajul către părinte, din fapte și în vocea ta
[/DACĂ]

[DACĂ meserie = altceva]
[DACĂ meserie_text există] Ne-ai spus că lucrezi ca {{meserie_text}}. Am ales sarcinile de birou pe care le are aproape oricine. [/DACĂ]

Planul are cinci sarcini de birou care îți mănâncă săptămâna, de la firul lung din Outlook la raportul pentru șef, cu texte gata de lipit în chat.

Dacă ai timp pentru una singură azi, începe cu prima: închide firul de e-mailuri care te ține pe loc. Sigur ai acum în Outlook un fir lung și nerezolvat. În câteva minute afli ce s-a decis și ai răspunsul pregătit.

Copiază textul de mai jos într-o conversație nouă:

---
Ești asistentul meu de birou și mă ajuți să închid un fir lung de e-mailuri. Mai jos e firul copiat din Outlook, de la cel mai vechi la cel mai nou mesaj; numele sunt înlocuite cu roluri (Furnizor, Șef departament, Coleg vânzări). Vreau, în ordinea asta:
1) ce s-a decis deja, în maximum 5 rânduri;
2) un tabel Persoană | Ce cere sau propune | Data ultimului mesaj;
3) întrebările rămase deschise și cine trebuie să răspundă la fiecare;
4) o ciornă de răspuns din partea mea, sub 150 de cuvinte, care propune o decizie: [ce vreau să obțin].
Nu inventa sume, termene sau angajamente care nu apar în text. Dacă două mesaje se contrazic, spune-mi explicit. Marchează cu „DE VERIFICAT” tot ce ai dedus, nu citit.

Firul:
[lipește aici firul]
---

Celelalte patru sarcini din plan:
2. Din notițele ședinței, lista de acțiuni cu responsabili
3. Raportul săptămânal pe care îl asamblezi de mână
4. Aceleași întrebări de la colegi, același răspuns corect
5. Exportul încâlcit din Excel, rezumat pentru șef
[/DACĂ]

Fiecare sarcină din plan are un rând „Partea ta”: ce verifici înainte ca rezultatul să plece mai departe.

[DACĂ marketing = true]
În e-mailul următor îți scriu despre ce face diferența dintre un răspuns general și unul bun: ce îi spui AI-ului înainte să-i ceri ceva.

Te rog un singur lucru: răspunde-mi cu un rând despre sarcina pe care ai vrea cel mai mult să n-o mai faci tu. Citesc fiecare răspuns, iar exemplele pe care ți le trimit de acum încolo vor fi mai aproape de munca ta.
[/DACĂ]

[DACĂ marketing = true ȘI opt-in între 7 și 31 ianuarie]
Pe scurt, despre curs: prima sesiune a grupei din februarie e marți, 2 februarie, iar înscrierile se închid duminică, 31 ianuarie. Îți scriu despre ea în zilele următoare. Planul rămâne al tău, oricum ai decide.
[/DACĂ]

[DACĂ marketing = false]
Acesta e singurul e-mail de la noi. Planul rămâne la linkul de mai sus. Dacă ai o întrebare despre el, răspunde-mi aici.
[/DACĂ]

Ștefan
AI la lucru
```

---

## A1. Context

- **Timing:** day 1, 09:00
- **Segment:** Leads not bought (`marketing = true`). The example block and the plan-task line change by `meserie`; the daily-user block goes to `foloseste_ai = zilnic`.
- **Subject:** De ce răspunde AI-ul ca un stagiar în prima zi
- **Preview:** Aceeași cerere, același AI. Diferența e ce află înainte.

```text
Salut, {{prenume}},

[DACĂ meserie = avocat]
Pe site, în primul exemplu, AI-ului i se cere un răspuns pentru un client care vrea să renunțe la contractul de închiriere. Prima variantă sună așa:

„În general, un contract de închiriere poate înceta înainte de termen în anumite condiții. […] Vă recomand să citiți contractul și să consultați un avocat.”

Un client care e deja la avocat nu are ce face cu sfatul ăsta.

Apoi primește contractul clientului și află cine ești și cum scrii. Același AI scrie:

„Conform art. 7 din contractul pentru spațiu, după primul an îl puteți denunța fără penalități, cu preaviz de 30 de zile. […] Vă pregătesc notificarea până joi și o trimitem prin executor judecătoresc.”
[/DACĂ]

[DACĂ meserie = contabil]
Pe site, în primul exemplu, AI-ului i se cere un mesaj prin care clientul e rugat să trimită documentele pentru închiderea lunii. Prima variantă sună așa:

„Pentru închiderea lunii avem nevoie, în general, de toate documentele contabile ale firmei. Vă rog să le trimiteți cât mai repede.”

Clientul citește asta, nu știe ce să trimită și, de obicei, nu trimite nimic.

Apoi primește dosarul clientului și află cum lucrezi și cum scrii. Același AI scrie:

„Pentru octombrie îmi trebuie extrasul de cont, bonurile de combustibil și facturile de la furnizorii din străinătate. Pe celelalte le iau din SPV. Le aștept în dosarul comun până pe 5 noiembrie.”
[/DACĂ]

[DACĂ meserie = marketing]
Pe site, în primul exemplu, AI-ului i se cere textul unei reclame pe Facebook pentru un ser facial. Prima variantă sună așa:

„Descoperă secretul unei pieli perfecte! Formula noastră inovatoare oferă hidratare intensă pentru toate tipurile de ten.”

Ai văzut textul ăsta de o mie de ori și ai dat scroll de fiecare dată.

Apoi primește reclamele care au mers până acum, ce scriu clienții în recenzii și tonul brandului. Același AI scrie:

„Iarna, pielea trage. Nu trebuie să fie așa. Trei picături seara, după demachiere. Asta e toată rutina.”
[/DACĂ]

[DACĂ meserie = antreprenor]
Pe site, în primul exemplu, AI-ului i se cere un răspuns pentru un client care și-a primit comanda cu întârziere. Prima variantă sună așa:

„Ne pare rău pentru neplăcerile create. Vom analiza situația. Vă vom contacta în cel mai scurt timp.”

Clientul simte că vorbește cu un robot și are dreptate.

Apoi află ce s-a întâmplat cu comanda, ce poate oferi firma și cum vorbește cu clienții. Același AI scrie:

„Comanda a întârziat două zile: așteptam o piesă de la furnizor. Trebuia să te anunțăm. Ți-am trimis pe e-mail un cod de 15% la următoarea comandă, cu transport gratuit.”
[/DACĂ]

[DACĂ meserie = hr]
Pe site, în primul exemplu, AI-ului i se cere un mesaj pentru un candidat care nu a trecut mai departe. Prima variantă sună așa:

„Vă mulțumim pentru interesul acordat și pentru timpul dedicat procesului de selecție. Vă dorim mult succes în continuare.”

E mesajul pe care îl trimite orice firmă, iar candidatul nu află nimic din el.

Apoi află cum a mers interviul, ce reguli are firma și cum scrii tu. Același AI scrie:

„Ai fost la al doilea interviu, pe 12 noiembrie, pentru postul de contabil. Am ales un candidat cu experiență în Saga. Îți păstrăm CV-ul șase luni, dacă ești de acord. Îți scriu și două puncte din interviu: ce a mers bine și ce am fi vrut mai mult.”
[/DACĂ]

[DACĂ meserie = vanzari]
Pe site, în primul exemplu, AI-ului i se cere un mesaj pentru un client care nu a răspuns la ofertă. Prima variantă sună așa:

„Revin în legătură cu oferta trimisă. Ați apucat să o analizați? Rămân la dispoziția dvs. pentru orice clarificări.”

Clientul nu are la ce să răspundă, așa că nu răspunde.

Apoi primește oferta clientului și află ce poți oferi și cum scrii. Același AI scrie:

„Oferta pentru 40 de licențe e valabilă până vineri. Ai întrebat de integrarea cu programul de facturare; ți-am atașat un ghid de două pagini. Putem ține prețul până luni, dacă hotărâți cu echipa. Ne sunăm joi, zece minute?”
[/DACĂ]

[DACĂ meserie = manager]
Pe site, în primul exemplu, AI-ului i se cere un mesaj pentru un coleg care a întârziat din nou o livrare. Prima variantă sună așa:

„Am observat că ai probleme cu respectarea termenelor. Te rog să fii mai atent pe viitor.”

Colegul citește un reproș și nu află ce are de schimbat.

Apoi află ce s-a întâmplat, ce vrei să se schimbe și cum vorbești tu. Același AI scrie:

„Modulul de raportare a ajuns la test pe 14, nu pe 7 cum stabilisem, a doua oară în două luni. Pentru livrarea următoare, hai să punem o verificare la jumătatea drumului, miercuri.”
[/DACĂ]

[DACĂ meserie = consultant]
Pe site, în primul exemplu, AI-ului i se cere un mesaj pentru un director care așteaptă propunerea ta. Prima variantă sună așa:

„Vă trimitem propunerea noastră pentru proiectul discutat. Sperăm că răspunde nevoilor dumneavoastră. Rămânem la dispoziția dumneavoastră pentru orice clarificări.”

E mesajul pe care îl trimite orice firmă de consultanță, iar clientul nu află nimic din el.

Apoi primește brief-ul clientului, ce poți face și cum scrii tu. Același AI scrie:

„Ai spus că retururile din depozit sunt cea mai mare problemă și vrei să scazi de la 14% la sub 8% din comenzi până în septembrie. Propunerea are trei etape, în opt săptămâni. Ne vedem joi, treizeci de minute, să o parcurgem și să ajustăm ce nu se potrivește?”
[/DACĂ]

[DACĂ meserie = achizitii]
Pe site, în primul exemplu, AI-ului i se cere un mesaj pentru un furnizor a cărui livrare a întârziat. Prima variantă sună așa:

„Vă informăm că livrarea comenzii a întârziat și vă rugăm să luați măsurile necesare. Așteptăm un răspuns cât mai curând.”

E mesajul pe care îl primește orice furnizor, iar el nu află din el ce comandă, ce termen și ce ai nevoie.

Apoi află ce comandă e, ce termen a confirmat furnizorul și cum scrii tu. Același AI scrie:

„Comanda pentru 400 de saci de adeziv trebuia să ajungă pe 10 noiembrie, iar în confirmarea ta scria același termen. Nu a ajuns. Linia noastră rămâne fără material de luni. Ne spui azi data exactă? Dacă nu ajunge toată cantitatea, preferăm să primim mâine măcar jumătate.”
[/DACĂ]

[DACĂ meserie = financiar]
Pe site, în primul exemplu, AI-ului i se cere comentariul la abaterile lunii, pentru directorul general. Prima variantă sună așa:

„Vă prezentăm situația financiară a lunii, care evidențiază abateri față de buget. Rămânem la dispoziție pentru orice clarificări.”

Nu are nicio cifră și nu răspunde la ce întreabă conducerea.

Apoi află cifrele lunii, ce s-a întâmplat și cum scrii tu. Același AI scrie:

„Transportul a ajuns la 58.400 de lei, cu 18.400 peste buget: două livrări urgente pentru un client mare. Pe celelalte linii mari suntem în buget. Îți trimit mâine două variante pentru noiembrie, ca să alegi vineri.”
[/DACĂ]

[DACĂ meserie = imobiliare]
Pe site, în primul exemplu, AI-ului i se cere un mesaj pentru un client care a fost la vizionare și nu a mai dat niciun semn. Prima variantă sună așa:

„Vă mulțumesc pentru timpul acordat vizionării. Ce părere aveți despre apartament? Rămân la dispoziția dumneavoastră pentru orice întrebări.”

Clientul nu află nimic nou și nu are la ce să răspundă.

Apoi primește notele de la vizionare și află ce acceptă proprietarul și cum scrii tu. Același AI scrie:

„Ai văzut apartamentul cu 3 camere sâmbătă și ai întrebat de zgomotul dinspre stradă și de locul de parcare. Proprietarul acceptă să includă un loc de parcare în preț. Vii joi la 18:00, cu soția, să-l vedeți și seara?”
[/DACĂ]

[DACĂ meserie = profesor]
Pe site, în primul exemplu, AI-ului i se cere un mesaj pentru părintele unui elev cu note mici la matematică. Prima variantă sună așa:

„Vă informăm că elevul întâmpină dificultăți la matematică și vă recomandăm să acordați mai multă atenție temelor. Vă mulțumim pentru înțelegere și colaborare.”

E mesajul pe care îl poate primi orice părinte, iar el nu află nimic concret din el.

Apoi află notele, ce vezi la oră și cum scrii tu. Același AI scrie:

„Fiul dumneavoastră are la matematică notele 5, 6 și 4 din ultimele trei săptămâni, toate la fracții. La teste greșește mai ales transformările, iar temele le face doar pe jumătate. Propun să vorbim zece minute joi, după ora 14:00, și să stabilim împreună două exerciții pentru acasă. Vă scriu și ce a mers bine la ultimul test.”
[/DACĂ]

[DACĂ meserie = altceva]
Pe site, în primul exemplu, AI-ului i se cere un răspuns pentru un coleg care întreabă când e gata raportul. Prima variantă sună așa:

„Raportul va fi gata în curând. Te anunț când îl termin.”

Adică nimic.

Apoi află unde ai rămas, ce plan ai și cum scrii. Același AI scrie:

„Mai am de adăugat cifrele din octombrie, pe care le primesc joi de la financiar. Ți-l trimit vineri până la prânz, cu un rezumat de o pagină pentru ședința de luni.”
[/DACĂ]

AI-ul nu s-a făcut mai deștept între cele două variante. A aflat doar ce știai tu. Fără context se poartă ca un stagiar bun în prima zi: scrie corect, politicos și general, pentru că nu știe nimic despre client, despre tine sau despre cum lucrezi.

[DACĂ foloseste_ai = zilnic]
Dacă folosești AI-ul zilnic, lista de mai jos o știi deja. Ce aduce cursul în plus pentru tine: instrucțiunile tale devin rețete pe care le rulezi direct pe fișiere, fără să le mai lipești de fiecare dată.
[/DACĂ]

Înainte de orice cerere, verifică dacă i-ai dat trei lucruri:

1. Situația reală. Contractul, dosarul, cifrele, e-mailul primit. Le lipești, nu le povestești din memorie.

2. Cine ești și ce poți promite. „Sunt contabilul firmei, termenul meu e pe 5.” „Putem oferi transport gratuit, nu bani înapoi.”

3. Cum scrii tu. Lipești două-trei mesaje trimise de tine și adaugi: „Folosește tonul și lungimea din exemplele astea.”

Și un truc pentru când nu știi ce să-i spui. Adaugă la final:

„Înainte să scrii, pune-mi întrebările de care ai nevoie ca răspunsul să fie bun. Cel mult cinci.”

Întrebările lui sunt, de fapt, lista cu ce ai uitat să-i spui.

Dacă scrii des același fel de mesaj, nu porni de la zero de fiecare dată. Și în Claude, și în ChatGPT poți face un proiect în care salvezi o singură dată cine ești, cum scrii și ce reguli ai. La curs, asta e prima temă: un asistent care te cunoaște, testat pe trei sarcini reale din munca ta.

Încearcă punctul 3 pe prima sarcină din plan, cea de la „Încearcă azi”:
[DACĂ meserie = avocat] e-mailul către client după termen. [/DACĂ]
[DACĂ meserie = contabil] mesajele pentru documentele lipsă. [/DACĂ]
[DACĂ meserie = marketing] raportul de campanii, de ce s-a mișcat CPA-ul. [/DACĂ]
[DACĂ meserie = antreprenor] întrebările clienților care se tot repetă. [/DACĂ]
[DACĂ meserie = hr] anunțul de angajare și grila de evaluare. [/DACĂ]
[DACĂ meserie = vanzari] follow-up pe ofertele rămase fără răspuns. [/DACĂ]
[DACĂ meserie = manager] raportul de status al proiectului. [/DACĂ]
[DACĂ meserie = consultant] propunerea comercială pornită din brief-ul clientului. [/DACĂ]
[DACĂ meserie = achizitii] cererea de ofertă către furnizori, ca ofertele să se poată compara. [/DACĂ]
[DACĂ meserie = financiar] comentariul la abaterile lunii din raportul de management. [/DACĂ]
[DACĂ meserie = imobiliare] anunțul de proprietate, scris doar din datele verificate. [/DACĂ]
[DACĂ meserie = profesor] planul lecției, pornit din fragmentul de programă. [/DACĂ]
[DACĂ meserie = altceva] firul de e-mailuri pe care trebuie să-l închizi. [/DACĂ]

Deschide o conversație nouă, lipește textul din plan și adaugă la final:

„Mai jos sunt trei mesaje scrise de mine. Folosește tonul și lungimea lor.”

Apoi lipești trei mesaje trimise de tine, fără nume reale. Dacă ai încercat sarcina deja, fără ele, pune cele două răspunsuri unul lângă altul: diferența dintre ele e contextul.

{{link_plan}}

Dacă o încerci, scrie-mi ce a ieșit. Mai ales dacă n-a ieșit bine: de acolo se învață cel mai mult.

Ștefan
```

---

## A2. Catching AI mistakes

- **Timing:** day 3, 09:00
- **Segment:** Leads not bought (`marketing = true`). The example block and the plan-task line change by `meserie`, and lawyers and accountants get one extra paragraph.
- **Subject:** Greșeala pe care AI-ul o face cel mai sigur pe el
- **Preview:** Când greșește, sună exact ca atunci când are dreptate. Uite cum îl prinzi.

```text
Salut, {{prenume}},

[DACĂ meserie ≠ marketing]
În al doilea exemplu de pe site, AI-ul a scris un paragraf care arăta impecabil. Avea două greșeli.
[/DACĂ]
[DACĂ meserie = marketing]
Pe site ai văzut două greșeli ale AI-ului: reducerea calculată față de prețul de listă și studiul cu 87% care nu există. Uite încă două, mai scumpe, pe care le face la fel de sigur pe el.
[/DACĂ]

[DACĂ meserie = avocat]
A scris că termenul general de prescripție pentru o acțiune în pretenții e de 5 ani. E de 3 ani (art. 2517 Cod civil). Cinci ani e regula din Franța: probabil a amestecat sursele.

A mai citat „Decizia ÎCCJ nr. 18 din 31 aprilie 2019”. Aprilie are 30 de zile: decizia nu există. În noiembrie 2026, CEDO i-a interzis unui avocat român, pentru doi ani, să mai reprezinte clienți acolo: citase jurisprudență inventată de AI, fără s-o verifice.
[/DACĂ]

[DACĂ meserie = contabil]
A scris că cota standard de TVA e 19%. Din 1 august 2025 e 21%. AI-ul a învățat din texte mai vechi și nu știe ce s-a schimbat de atunci.

A mai scris că impozitul pe dividende rămâne 10%. Pentru dividendele plătite din 2026 e 16%.
[/DACĂ]

[DACĂ meserie = marketing]
Cere-i textele pentru un landing page și, dacă nu-i interzici, îți scrie și trei recenzii „de la clienți”. Recenziile inventate sunt practică comercială înșelătoare, iar ANPC le amendează. Sarcina 4 din plan îi cere explicit să lucreze doar cu citate reale.

Dă-i un export cu trei campanii și îți poate calcula ROAS-ul total ca medie a celor trei. Corect e venitul total împărțit la cheltuiala totală. Cifra greșită arată la fel de credibil ca cea bună.
[/DACĂ]

[DACĂ meserie = antreprenor]
A scris clientei „am verificat: masa ta ajunge mâine”. Nu verificase nimic: nu vede comenzile, iar masa era încă în atelier. Un asistent de suport bun caută întâi comanda, apoi răspunde.

A mai promis că poate returna masa în 14 zile, cu toți banii înapoi. Masa era făcută pe dimensiunile ei, iar la produsele făcute după măsurile clientului dreptul de retragere nu se aplică (OUG 34/2014). Ce promite asistentul în numele firmei e greu de retras.
[/DACĂ]

[DACĂ meserie = hr]
A programat interviurile pe „luni, 31 noiembrie”. Noiembrie are 30 de zile, iar candidații ar fi primit invitații pentru o zi care nu există.

A mai scris că 25% din cele 40 de CV-uri înseamnă 12 candidați. Înseamnă 10.
[/DACĂ]

[DACĂ meserie = vanzari]
A scris în ofertă că 8.000 de lei cu o reducere de 15% înseamnă 7.000 de lei. Înseamnă 6.800: clientul ar fi primit o reducere cu 200 de lei mai mică decât cea promisă.

A mai calculat TVA de 21% la 10.000 de lei ca fiind 2.500 de lei. Sunt 2.100, deci totalul e 12.100, nu 12.500.
[/DACĂ]

[DACĂ meserie = manager]
A pus lansarea pe „joi, 30 februarie”. Februarie are cel mult 29 de zile.

A mai scris că 18 sarcini închise din 24 înseamnă 65% din proiect. Înseamnă 75%.
[/DACĂ]

[DACĂ meserie = consultant]
A scris că prezentarea finală e programată „joi, 31 septembrie”. Septembrie are 30 de zile, iar clientul ar fi primit o invitație pentru o zi care nu există.

A mai scris că 10% din costurile de 240.000 de lei înseamnă 28.000 de lei pe an. Înseamnă 24.000.
[/DACĂ]

[DACĂ meserie = achizitii]
A scris că 120 de baxuri la 18 lei bucata fac 2.060 de lei. Fac 2.160 de lei: diferența de 100 de lei ar fi trecut neobservată într-o comandă.

A mai programat livrarea pe „29 februarie 2027”. Februarie 2027 are 28 de zile, deci furnizorul ar fi primit un termen pentru o zi care nu există.
[/DACĂ]

[DACĂ meserie = financiar]
A scris că venitul a crescut de la 400.000 la 450.000 de lei, adică cu 15%. Creșterea e de 12,5%: 50.000 : 400.000 = 0,125.

A mai scris că 120.000, 135.000 și 148.000 de lei fac în total 393.000. Fac 403.000: raportul ar fi ajuns la conducere cu 10.000 de lei în minus la costuri.
[/DACĂ]

[DACĂ meserie = imobiliare]
A scris în anunț că 97.200 de euro pentru 54 de mp înseamnă 1.900 de euro pe metru pătrat. Înseamnă 1.800.

A mai scris că un comision de 2% din 85.000 de euro înseamnă 2.100 de euro. Înseamnă 1.700.
[/DACĂ]

[DACĂ meserie = profesor]
A programat lucrarea scrisă pe „joi, 31 aprilie”. Aprilie are 30 de zile, iar elevii ar fi primit anunțul pentru o zi care nu există.

A mai scris că notele 6, 8, 9, 7 și 10 dau media 8,4. Media este 8: suma e 40, iar 40 : 5 = 8.
[/DACĂ]

[DACĂ meserie = altceva]
A pus ședința de buget pe „marți, 31 iunie”. Iunie are 30 de zile.

A mai calculat că 12.000 de lei împărțiți pe 8 luni înseamnă 1.600 de lei pe lună. Înseamnă 1.500.
[/DACĂ]

Partea periculoasă nu e că greșește. E că greșește pe același ton pe care are dreptate. Nu ezită, nu scrie „cred că”, nu te avertizează.

Explicația e simplă: AI-ul scrie textul cel mai plauzibil, nu textul verificat. De aceea, greșelile lui apar mai ales în patru locuri:

- cifre și calcule;
- date și termene;
- articole de lege, studii și surse;
- reguli schimbate recent, despre care n-a apucat să „citească”.

Când îți rezumă un document pe care i l-ai dat tu sau îți reformulează un e-mail, greșește mai rar. Când scrie din memorie despre lucrurile de mai sus, verifici.

Cum îl prinzi fără să verifici tot textul:

1. Îi ceri lista. După ce a scris, adaugi: „Fă un tabel cu fiecare cifră, dată, termen, articol de lege sau sursă din textul tău. Pentru fiecare, scrie unde pot să verific.” Apoi verifici doar rândurile din tabel.

2. Îi dai sursa, nu-l lași să-și amintească. Lipești textul legii, contractul sau extrasul și scrii: „Răspunde doar din textul de mai jos. Dacă răspunsul nu e acolo, spune că nu e.”

3. Nu-l lași să calculeze din cap. Îi ceri să facă socoteala într-un tabel sau o refaci tu în Excel. Durează un minut.

Și ceva ce nu merge: să-l întrebi „Ești sigur?”. De multe ori își schimbă răspunsul doar pentru că l-ai întrebat, nu pentru că a verificat ceva.

De asta fiecare sarcină din plan are un rând „Partea ta”: lista scurtă a locurilor în care AI-ul greșește la sarcina aceea. Nu verifici tot textul, ci doar rândurile acelea.

[DACĂ meserie = avocat]
Sarcina 5 din plan, cercetarea juridică, e construită exact pe asta: AI-ul îți dă argumente și cuvinte-cheie pentru ReJust, nu decizii pe care să le citezi.
[/DACĂ]

[DACĂ meserie = contabil]
Sarcina 4 din plan, schimbarea fiscală explicată pe categorii de clienți, e construită exact pe asta: AI-ul lucrează doar pe textul oficial pe care i-l dai, nu pe cote și termene din memorie.
[/DACĂ]

[DACĂ meserie = marketing]
Sarcina 1 din plan, raportul de campanii, e construită exact pe asta: AI-ul îți arată fiecare calcul, iar tu refaci două-trei în export înainte să trimiți raportul.
[/DACĂ]

[DACĂ meserie = antreprenor]
Sarcina 1 din plan, întrebările care se tot repetă, e construită exact pe asta: AI-ul răspunde doar din regulile tale, nu scrie „am verificat comanda” și lasă la tine tot ce ține de bani.
[/DACĂ]

[DACĂ meserie = hr]
Sarcina 3 din plan, răspunsul pentru angajat, e construită exact pe asta: AI-ul răspunde doar din regulamentul pe care i-l dai, iar unde textul nu acoperă întrebarea scrie „DE VERIFICAT CU HR”.
[/DACĂ]

[DACĂ meserie = vanzari]
Sarcina 5 din plan, cererea de reducere, e construită exact pe asta: AI-ul îți arată formulele, iar tu refaci marja în Excel pentru un scenariu înainte să pleci cu oferta.
[/DACĂ]

[DACĂ meserie = manager]
Sarcina 3 din plan, ofertele de la furnizori, e construită exact pe asta: AI-ul îți arată calculul costului total și scrie „NU SE MENȚIONEAZĂ” acolo unde oferta nu spune nimic.
[/DACĂ]

[DACĂ meserie = consultant]
Sarcina 3 din plan, cifrele din analiză refăcute înainte de client, e construită exact pe asta: AI-ul îți arată fiecare calcul pas cu pas, iar tu refaci în Excel procentele și totalurile din sumar înainte să trimiți raportul.
[/DACĂ]

[DACĂ meserie = achizitii]
Sarcina 5 din plan, reaprovizionarea, e construită exact pe asta: AI-ul își arată calculul pe fiecare rând, iar tu refaci în Excel cifrele a trei produse înainte să comanzi.
[/DACĂ]

[DACĂ meserie = financiar]
Sarcina 4 din plan, scenariile pentru buget, e construită exact pe asta: AI-ul îți arată formula fiecărui rând, iar tu refaci în Excel totalul și marja pentru un scenariu înainte să pleci cu cifrele.
[/DACĂ]

[DACĂ meserie = imobiliare]
Sarcina 5 din plan, raportul lunar pentru proprietar, e construită exact pe asta: AI-ul îți arată calculul prețului pe metru pătrat, iar tu refaci cifra cu calculatorul și numeri vizionările în agendă înainte să trimiți raportul.
[/DACĂ]

[DACĂ meserie = profesor]
Sarcina 2 din plan, testul cu barem, e construită exact pe asta: AI-ul îți arată tabelul de control cu punctajele adunate pas cu pas, iar tu rezolvi testul după barem și verifici că totalul iese exact cât ai cerut.
[/DACĂ]

[DACĂ meserie = altceva]
Sarcina 3 din plan, raportul săptămânal, e construită exact pe asta: AI-ul scrie fiecare calcul în paranteză, iar tu îl refaci în Excel.
[/DACĂ]

[DACĂ meserie = avocat SAU meserie = contabil]
Pentru tine regula e mai strictă. Un articol de lege, o cotă sau un termen venit de la AI e o pistă, nu o sursă. Îl deschizi în cod, în Monitorul Oficial sau pe site-ul ANAF înainte să ajungă la un client.
[/DACĂ]

La curs, lecția 5 e despre asta: măsori cât greșește pe cazuri din munca ta și înveți să le reduci, până ai un asistent pe care te poți baza. Programa completă e aici:

{{link_programa}}

Ai prins vreodată AI-ul cu o greșeală care te putea costa? Scrie-mi. Strâng exemple reale pentru curs, desigur fără nume.

Ștefan
```

---

## A3. Agents

- **Timing:** day 5, 09:00
- **Segment:** Leads not bought (`marketing = true`). The example block and the plan-task line change by `meserie`.
- **Subject:** Ce face un agent cât îți bei tu cafeaua
- **Preview:** Nu e un chatbot mai deștept. E un AI care lucrează singur, pas cu pas, după ce îi aprobi planul.

```text
Salut, {{prenume}},

„Agent” e cuvântul cel mai des folosit în AI în ultima vreme și cel mai prost explicat. Diferența e simplă.

Cu un chatbot, tu întrebi, el răspunde, tu copiezi rezultatul în altă parte. Pasul următor îl faci tot tu.

Unui agent îi dai o sarcină. Își face un plan, tu îl aprobi, apoi lucrează singur cu fișierele tale, pas cu pas. La final îți arată ce a făcut și ce n-a putut face.

Așa a lucrat agentul din al treilea exemplu de pe site.

[DACĂ meserie = avocat]
A citit opt contracte de închiriere și le-a comparat cu modelul cabinetului. Șase erau ca în model. A marcat două: la contractul 3, un preaviz de 90 de zile în loc de 30, iar la contractul 6, o penalitate de trei chirii în loc de una.
[/DACĂ]

[DACĂ meserie = contabil]
A citit extrasul de cont, a luat facturile din SPV și le-a potrivit. Șase erau în regulă. A marcat două: Dedeman, o plată de 2.340 de lei fără factură în SPV, și OMV, o factură de 615,20 lei care nu apare în extras.
[/DACĂ]

[DACĂ meserie = marketing]
A citit rezultatele a opt campanii, a calculat costul pe client și l-a comparat cu bugetul. Șase erau în regulă. A marcat două: retargetingul, cu un cost pe client de 64 de lei, față de o medie de 18, și Lead ads, fără nicio conversie din 12 noiembrie.
[/DACĂ]

[DACĂ meserie = antreprenor]
A citit opt cereri de ofertă, a căutat prețurile în lista firmei și a scris ofertele. A marcat două: bucătăria cerută de familia Stan, la care lipsesc dimensiunile, și rafturile pentru o grădiniță care le vrea în 2 săptămâni, deși termenul firmei e de 6. Celelalte șase oferte așteptau doar să le citești și să le trimiți.
[/DACĂ]

[DACĂ meserie = hr]
A citit opt CV-uri și le-a comparat cu cerințele din fișa postului. Șase îndeplineau cerințele. A marcat două: Candidatul C, cu 1 an de experiență în loc de minimum 3, și Candidatul F, la care nivelul de engleză nu apare.
[/DACĂ]

[DACĂ meserie = vanzari]
A citit opt oferte deschise și a verificat în CRM ultimul contact și termenele. Șase erau urmărite la zi. A marcat două: Client C, o ofertă de 38.000 de lei fără niciun contact de 47 de zile, și Client F, cu oferta expirată din 15 noiembrie.
[/DACĂ]

[DACĂ meserie = manager]
A citit opt actualizări de la echipă și a comparat termenele cu planul proiectului. Șase sarcini erau pe plan. A marcat două: testarea, cu termen pe 18 decembrie, după lansarea din 15, și instruirea, fără niciun termen.
[/DACĂ]

[DACĂ meserie = consultant]
A citit opt interviuri cu clienți și a verificat dacă au acoperit temele din ghid. Șase au acoperit toate cele șase teme. A marcat două: Interviul C, oprit după 20 de minute, cu doar 3 din 6 teme acoperite, și Interviul F, a cărui transcriere lipsește.
[/DACĂ]

[DACĂ meserie = achizitii]
A citit opt confirmări de comandă și le-a comparat cu comenzile trimise. Șase corespundeau. A marcat două: Furnizor C, cu prețul de 9,80 lei în loc de 8,90, și Furnizor F, cu 60 de bucăți în loc de 100.
[/DACĂ]

[DACĂ meserie = financiar]
A citit opt linii din raportul lunii și le-a comparat cu bugetul. Șase erau în buget. A marcat două: transportul, cu 58.400 de lei față de 40.000 bugetați, adică 18.400 peste buget, și mentenanța, la care valoarea realizată lipsește.
[/DACĂ]

[DACĂ meserie = imobiliare]
A citit opt proprietăți și le-a comparat cu cerințele lui Client B: minimum 3 camere și un buget de maximum 110.000 de euro. Șase se potriveau. A marcat două: Proprietatea C, la 129.000 de euro, peste buget, și Proprietatea F, cu 2 camere în loc de minimum 3.
[/DACĂ]

[DACĂ meserie = profesor]
A citit opt lucrări și a adunat punctajele pe subiecte, apoi le-a comparat cu totalul trecut. Șase se potriveau. A marcat două: Elev C, cu totalul trecut 64, deși subiectele dau 69, și Elev F, la care subiectul II nu are punctaj. Notele nu le-a atins.
[/DACĂ]

[DACĂ meserie = altceva]
A citit opt e-mailuri, a găsit cererile de întâlnire și le-a verificat în calendarul tău. A marcat două: întâlnirea cu un coleg, care se suprapunea cu o ședință, și cererea unei colege, fără nicio oră. Celelalte șase erau gata de confirmat.
[/DACĂ]

Pe site a durat 40 de secunde, pentru că totul era pregătit dinainte. Pe fișierele tale durează mai mult și, uneori, agentul greșește. De aceea, verifici rândurile marcate și, la început, încă vreo două nemarcate, luate la întâmplare.

Cum recunoști o sarcină bună pentru un agent? Bifează trei lucruri:

1. Multe documente de același fel: facturi, contracte, comenzi, e-mailuri.

2. O regulă clară după care le verifici: modelul cabinetului, extrasul, bugetul, lista de prețuri, calendarul.

3. Un rezultat pe care îl verifici repede: un tabel cu o coloană „Stare”, în care ies în evidență doar excepțiile.

În planul tău e o sarcină care le bifează pe toate trei.
[DACĂ meserie = avocat] Sarcina 2, cronologia unui dosar preluat. Acum o faci în chat: lipești actele pe rând, anonimizate. La curs, agentul lucrează direct pe actele din dosar. [/DACĂ]
[DACĂ meserie = contabil] Sarcina 2, reconcilierea extrasului cu e-Factura. Acum o faci în chat, câte 100 de linii lipite. La curs, agentul ia tot extrasul și lista din e-Factura din fișiere. [/DACĂ]
[DACĂ meserie = marketing] Sarcina 4, obiecțiile clienților din review-uri. Acum o faci în chat, cu cel mult 200 de texte lipite. La curs, agentul citește tot exportul. [/DACĂ]
[DACĂ meserie = antreprenor] Sarcina 3, facturile neîncasate din SmartBill sau Oblio. Acum o faci în chat, cu exportul lipit de mână. La curs, agentul lucrează direct pe fișier. [/DACĂ]
[DACĂ meserie = hr] Sarcina 2, prima triere a CV-urilor. Acum o faci în chat, cu câte 10–20 de CV-uri anonimizate. La curs, agentul citește tot dosarul de CV-uri din fișiere. [/DACĂ]
[DACĂ meserie = vanzari] Sarcina 3, raportul de pipeline. Acum o faci în chat, cu exportul din CRM lipit de mână. La curs, agentul lucrează direct pe export. [/DACĂ]
[DACĂ meserie = manager] Sarcina 5, abaterile de buget. Acum o faci în chat, cu tabelul lipit. La curs, agentul lucrează direct pe fișierul Excel al bugetului. [/DACĂ]
[DACĂ meserie = consultant] Sarcina 2, interviurile cu clienții, sintetizate pe teme și citate. Acum o faci în chat, cu transcrierile anonimizate lipite de mână. La curs, agentul citește toate transcrierile din fișiere. [/DACĂ]
[DACĂ meserie = achizitii] Sarcina 2, confirmările de comandă față de comanda trimisă. Acum o faci în chat, cu câte 10–20 de comenzi anonimizate. La curs, agentul citește toate comenzile și confirmările din fișiere. [/DACĂ]
[DACĂ meserie = financiar] Sarcina 2, consolidarea bugetelor primite de la departamente. Acum o faci în chat, cu tabelele lipite pe rând. La curs, agentul citește direct toate fișierele Excel ale departamentelor. [/DACĂ]
[DACĂ meserie = imobiliare] Sarcina 3, potrivirea clienților cu proprietăți. Acum o faci în chat, cu 10–15 proprietăți lipite, fără adrese exacte. La curs, agentul citește tot portofoliul și toate cererile din fișiere. [/DACĂ]
[DACĂ meserie = profesor] Sarcina 4, feedbackul la lucrări, cu punctajele verificate. Acum o faci în chat, cu tabelul de punctaje anonimizat lipit de mână. La curs, agentul citește tot tabelul de punctaje din fișier. [/DACĂ]
[DACĂ meserie = altceva] Sarcina 5, exportul încâlcit din Excel. Acum o faci în chat, pe un eșantion. La curs, agentul lucrează pe tot fișierul. [/DACĂ]

Și o regulă care nu se negociază: agentul marchează, tu decizi. Nimic nu pleacă la un client fără acordul tău. La curs vorbim în lecția 4 despre ce are voie să facă singur și ce nu.

Un exercițiu de cinci minute: alege o sarcină din săptămâna ta care bifează toate trei și descrie-o în trei rânduri:
- ce citește;
- după ce regulă;
- ce tabel vrei la final.

Ai scris deja jumătate din instrucțiunile pentru un agent. În lecția 2 a cursului, exact o astfel de sarcină de câteva ore o face agentul, pe fișierele tale. Programa e aici:

{{link_programa}}

Trimite-mi cele trei rânduri ca răspuns la e-mailul ăsta. Îți spun sincer dacă e o sarcină bună pentru un agent sau nu.

Ștefan
```

---

## A4. A week of the course

- **Timing:** day 7, 09:00
- **Segment:** Leads not bought (`marketing = true`). The optional block goes only to leads with `ore_saptamana = sub3` (under 3 hours), as the condition and the text say.
- **Subject:** Cum arată o săptămână din curs (și cât timp îți ia)
- **Preview:** Marți și joi seara, live. Între sesiuni, o temă pe un caz din munca ta.

```text
Salut, {{prenume}},

Cea mai frecventă întrebare înainte de un curs e „Cât timp îmi ia?”. Răspunsul scurt: cam 6 ore pe săptămână, cinci săptămâni la rând. Mai jos e cum arată concret o săptămână.

Marți, 19:00–20:30: sesiune live pe Zoom. Îți arătăm pe ecran și răspundem la întrebări.

Miercuri: faci tema, 1–2 ore, când îți convine. Tema pornește mereu de la un caz din munca ta, nu de la un exercițiu inventat. Dacă te blochezi, scrii în grup și îți răspundem în aceeași zi.

Joi: până la 17:00 primești feedback scris la tema de marți. La 19:00 e a doua sesiune live.

Vineri–duminică: faci a doua temă, tot 1–2 ore, și o predai până duminică seara. Grupul răspunde și în weekend.

Luni: primești feedback scris la tema de joi.

Dacă lipsești de la o sesiune, primești înregistrarea. Toate înregistrările rămân disponibile 6 luni.

Înainte de prima sesiune instalezi Claude, după un ghid video, și verificăm împreună că totul merge. Abonamentul Claude e inclus în preț, pentru 2 luni.

Cele cinci săptămâni au o ordine:
1. Bazele
2. AI în munca ta
3. Sigur și automat
4. Construiești
5. Proiectul tău

Fiecare temă devine o piesă din proiectul final. Pe 4 martie, la ultima sesiune, fiecare își prezintă proiectul.

[DACĂ ore_saptamana = sub3]
Mi-ai spus că ai sub 3 ore pe săptămână. Îți spun cinstit: cu mai puțin de 6 ore, cursul îți va folosi mai puțin, pentru că temele sunt partea din care înveți cel mai mult. Dacă februarie e o lună încărcată pentru tine, e mai bine să aștepți grupa următoare.
[/DACĂ]

Programa, lecție cu lecție, e aici:

{{link_programa}}

Dacă programul se bate cap în cap cu ceva fix din săptămâna ta, de exemplu ședințe marțea seara, scrie-mi. Îți spun sincer dacă merge doar cu înregistrările.

Ștefan
```

---

## A5. Confidentiality

- **Timing:** day 9, 09:00. In the compressed window sequence it goes on day 6, to lawyers and accountants only.
- **Segment:** Leads not bought (`marketing = true`). The profession block changes by `meserie`. This is the most important email for lawyers and accountants.
- **Subject:** Pot să-i dau AI-ului documentele clienților?
- **Preview:** Da, cu câteva reguli. Ce nu trimiți niciodată și cum anonimizezi în două minute.

```text
Salut, {{prenume}},

Întrebarea din subiect e, probabil, cea mai importantă pe care ți-o poți pune înainte să folosești AI-ul la muncă. Răspunsul scurt: da, dacă respecți câteva reguli.

1. Ce nu trimiți niciodată. CNP-uri, serii de buletin, IBAN-uri, parole, date medicale și orice document primit cu mențiunea că e confidențial. Nu există setare care să facă asta în regulă.

2. Anonimizezi înainte. Numele devin roluri: „Clientul”, „Firma A”, „Chiriașul”. Adresele și numerele de telefon dispar. Sumele și datele le păstrezi doar dacă AI-ul are nevoie de ele. Faci asta tu, în Word, cu „Înlocuire”, nu îi ceri AI-ului s-o facă, pentru că atunci i-ai trimis deja textul întreg. Ții pe calculatorul tău o listă de tipul „Firma A = …” și pui numele la loc la final.

3. Verifici setările. Și în Claude, și în ChatGPT există o opțiune care decide dacă conversațiile tale pot fi folosite la antrenarea modelelor. O găsești în setările de confidențialitate și o dezactivezi o singură dată.

4. Întrebi care sunt regulile firmei. Dacă lucrezi într-o firmă, poate există deja o politică despre AI. Dacă nu există, e o discuție bună de avut cu șeful, înainte să apară o problemă.

5. Când AI-ul are acces la e-mail sau la documente, stabilești dinainte ce are voie să facă singur. Regula noastră: nu trimite nimic nimănui fără acordul tău.

[DACĂ meserie = avocat]
Pentru tine contează în plus secretul profesional, iar el nu dispare pentru că folosești un instrument nou. O regulă simplă: dacă n-ai lăsa documentul pe masă într-o cafenea, nu-l lipești întreg într-un asistent AI. Lucrezi pe varianta anonimizată sau doar pe clauza care te interesează. În exemplul cu cele opt contracte, agentul are nevoie de clauzele de încetare, nu de numele chiriașilor.
[/DACĂ]

[DACĂ meserie = contabil]
Extrasele, statele de plată și datele din SPV conțin exact ce nu trebuie trimis: CNP-uri, salarii, IBAN-uri. Pentru verificări ca în exemplul cu facturile, îi dai AI-ului doar coloanele de care are nevoie: furnizor, sumă, dată. Restul rămâne la tine.
[/DACĂ]

[DACĂ meserie = marketing]
Listele de clienți și exporturile din CRM sunt date personale, deci intră sub GDPR. Pentru rapoarte și analize exporți doar cifre agregate, fără nume și adrese de e-mail. Același lucru e valabil pentru capturile de ecran din conturile de reclame ale clienților.
[/DACĂ]

[DACĂ meserie = antreprenor]
Comenzile au nume, adrese și telefoane. Pentru stoc și rapoarte AI-ul nu are nevoie de niciunul dintre ele. Pentru mesajele către clienți, numele le pui tu la final.
[/DACĂ]

[DACĂ meserie = hr]
CV-urile, pontajele și actele medicale sunt date personale ale candidaților și ale angajaților, deci intră sub GDPR. Pentru triere scoți numele, contactul, adresa și fotografia și lucrezi cu Candidat A, Candidat B. Pentru pontaj scrii Angajat 1, Angajat 2. Actele medicale și salariile pe nume nu ajung în chat. Iar AI-ul doar pregătește: cine e chemat la interviu și cine nu hotărăști tu.
[/DACĂ]

[DACĂ meserie = vanzari]
Exporturile din CRM au nume, telefoane și CUI-uri, iar ofertele au prețuri speciale și marje. Înainte să lipești ceva, codezi clienții (Client A, Client B) și ștergi datele de contact. Marjele și prețurile negociate le folosești doar cu acordul firmei.
[/DACĂ]

[DACĂ meserie = manager]
Începe cu punctul 4: întreabă dacă firma are deja un cont de AI aprobat și ce date ai voie să pui în el. Până afli, numele din echipă devin roluri, iar salariile, evaluările și ofertele confidențiale de la furnizori rămân în afara chatului.
[/DACĂ]

[DACĂ meserie = consultant]
Brief-urile, interviurile și datele clienților intră de obicei sub clauze de confidențialitate sau NDA. Înainte să lipești ceva, codezi clienții (Client A, Firma B) și ștergi numele, contactele și cifrele confidențiale. Datele acoperite de NDA nu intră în chat fără acordul clientului. Iar AI-ul doar pregătește: ce recomanzi clientului hotărăști tu.
[/DACĂ]

[DACĂ meserie = achizitii]
Contractele, prețurile negociate și condițiile de plată sunt informații comerciale ale firmei, iar facturile au IBAN-uri, CUI-uri și contactele unor oameni. Înainte să lipești ceva, scrii Furnizor A, Furnizor B și ștergi IBAN-urile, CUI-urile și numele persoanelor de contact. Prețurile negociate le folosești doar cu acordul firmei. Iar AI-ul pregătește: de la cine comanzi hotărăști tu.
[/DACĂ]

[DACĂ meserie = financiar]
Rapoartele de management, bugetele și prognozele de cash-flow sunt cifre ale firmei, adesea nepublicate. Înainte să lipești ceva, scoți numele clienților, ale furnizorilor și ale angajaților, precum și IBAN-urile, și scrii Client A, Furnizor 1, Departament 1. Salariile pe nume și cifrele nepublicate nu intră în chat fără acordul firmei. Iar AI-ul doar calculează și propune: cifrele care ajung la conducere le verifici și le confirmi tu.
[/DACĂ]

[DACĂ meserie = imobiliare]
Proprietarii și clienții au nume, telefoane, adrese exacte, uneori și date despre bani (avans, credit). Pentru AI scrii Proprietar A, Client B și zona, nu adresa. Telefoanele, actele de proprietate și situația financiară a clientului nu ajung în chat. Iar anunțul îl publici doar cu acordul proprietarului și doar cu ce ai verificat tu.
[/DACĂ]

[DACĂ meserie = profesor]
Notele, absențele și situațiile de familie sau de sănătate ale elevilor sunt date personale ale unor minori, deci intră sub GDPR. Înainte să lipești ceva, scoți numele elevului, al părinților și al școlii și lucrezi cu Elev A, Elev B. Situațiile medicale sau de familie nu ajung în chat. Iar AI-ul doar pregătește: nota și mesajul către părinte hotărăști tu.
[/DACĂ]

[DACĂ meserie = altceva]
Dacă lucrezi într-o firmă, începe cu punctul 4. Multe firme au deja reguli despre ce instrumente AI ai voie să folosești și cu ce date. E mai ușor să le afli acum decât după.
[/DACĂ]

La curs, lecția 4 e despre asta și o ține Mihai, care a creat Singularity, cel mai folosit agent AI intern de la Adobe. Întrebarea „cum rămân datele în siguranță” e pentru el una de zi cu zi. Programa e aici:

{{link_programa}}

Dacă ai o situație anume și nu știi dacă e în regulă, descrie-mi-o, fără date reale, și îți spun ce aș face eu în locul tău.

Ștefan
```

---

## A6. Who we are

- **Timing:** day 11, 09:00
- **Segment:** Leads not bought (`marketing = true`)
- **Subject:** Cine suntem și ce te învață fiecare
- **Preview:** Ce am construit și de ce cursul se termină cu două drumuri.

```text
Salut, {{prenume}},

Îți scriu de o săptămână și jumătate și încă nu ți-am spus cine suntem, în afară de cele două rânduri de pe site.

Mihai e inginer AI la Adobe și are un master în inteligență artificială la Facultatea de Cibernetică, Statistică și Informatică Economică. A creat Singularity, cel mai folosit agent AI intern de la Adobe.

[OPȚIONAL, DE LA MIHAI: 2–3 propoziții cu un detaliu real despre cum a pornit Singularity sau ce face pentru colegi. Doar lucruri care pot fi spuse public.]

La un agent intern, partea grea nu e să-l construiești. E să-l facă oamenii parte din ziua lor și să aibă încredere în el cu datele lor. Asta te învață Mihai la curs: cum aduci AI-ul într-o firmă așa încât datele să rămână în siguranță, iar colegii chiar să-l folosească.

Și eu sunt inginer AI la Adobe și am un master în inteligență artificială la Bocconi, în Milano. Am pus pe picioare și Lucid Labs, o firmă în care AI-ul face o bună parte din muncă.

Partea mea la curs e cealaltă: cum pui AI-ul la treabă într-o afacere, când nu ai o echipă de IT în spate.

De aici vin și cele două drumuri din lecția 9. Îți duci proiectul în firma în care lucrezi, pe drumul lui Mihai, sau în propria afacere, pe drumul meu. Alegi tu, spre final, după ce știi ce ai construit. Povestea completă a lui Singularity o spune Mihai în lecția 8.

Cursul e live, în română, cu teme și feedback scris, pentru că AI-ul se învață pe munca ta, cu cineva care se uită la ce ai făcut și îți spune unde te-ai împotmolit. Tot de aceea grupa are doar 20 de locuri.

Programa, lecție cu lecție:

{{link_programa}}

Dacă vrei să-l întrebi ceva direct pe Mihai, răspunde la e-mailul ăsta. I-l trimit lui și îți răspunde el.

Ștefan
```

---

## A7. The offer

- **Timing:** day 13, 09:00
- **Segment:** Leads not bought (`marketing = true`), only while enrollment for the February cohort is open (suppress after 31 January). The `[DACĂ platitor = firma]` P.S. carries the company link.
- **Subject:** Grupa din februarie: preț, rate și factură pe firmă
- **Preview:** 2.190 de lei sau 2 rate de 1.095, cu factură pe tine sau pe firmă.

```text
Salut, {{prenume}},

Până acum ți-am scris despre AI. Azi îți scriu despre curs, cu toate cifrele într-un singur loc.

Ce e: zece sesiuni live pe Zoom, în cinci săptămâni, marțea și joia, între 19:00 și 20:30. Prima sesiune e marți, 2 februarie 2027, iar ultima joi, 4 martie.

Ce primești:
- o temă după fiecare sesiune, pe un caz din munca ta, cu feedback scris înainte de sesiunea următoare;
- un grup în care îți răspundem la întrebări în aceeași zi;
- înregistrările tuturor sesiunilor, disponibile 6 luni;
- instalarea lui Claude verificată împreună, înainte de start;
- proiectul final, analizat de noi, și, dacă îl predai, certificatul AI la lucru.

Cât costă: 2.190 de lei, cu TVA inclus. Sau 2 rate lunare de 1.095 de lei, același total. Factura o emitem pe numele tău sau pe firmă.

Abonamentul Claude e inclus în preț, pentru 2 luni, la fel și un mediu de exersare cu documente de test. Și din ziua în care te înscrii ne poți scrie direct, cu orice întrebare, înainte de start.

Câte locuri: 20, ca să avem timp pentru fiecare temă.
[OPȚIONAL, doar dacă cifra e reală în momentul trimiterii: Mai sunt {{locuri_ramase}} locuri libere.]

Până când: înscrierile se închid duminică, 31 ianuarie 2027, la 23:59, sau mai devreme, dacă se ocupă locurile.

Te înscrii aici:

{{link_inscriere}}

Dacă ai o întrebare înainte să te hotărăști, răspunde-mi aici. Îți răspund eu sau Mihai, de obicei în aceeași zi.

Ștefan

[DACĂ platitor = firma]
P.S. Dacă plătește firma, am pregătit un e-mail gata scris pentru șef sau pentru HR, cu prețul, factura pe firmă și certificatul AI la lucru. Îl găsești aici: {{link_firma}}
[/DACĂ]
```

---

## A8. What's stopping you

- **Timing:** day 15, 09:00
- **Segment:** Leads not bought (`marketing = true`), only while February enrollment is open. The company block goes to `platitor = firma`. Leads who have already booked a call (`a_programat_apel`) get the version without the call paragraph.
- **Subject:** Ce te oprește?
- **Preview:** Întreb serios. Un rând e de ajuns.

```text
Salut, {{prenume}},

În ultimele două săptămâni ți-am scris cam tot ce e de știut despre curs. Dacă nu te-ai înscris, e în regulă. Aș vrea doar să știu ce te oprește. De obicei e unul dintre lucrurile de mai jos.

„N-am timp.” Cursul cere cam 6 ore pe săptămână, cinci săptămâni. Dacă februarie e o lună plină, mai bine aștepți grupa următoare decât să plătești și să nu faci temele.

„E mult.” 2.190 de lei sunt bani mulți. Poți plăti în 2 rate de 1.095 de lei, iar dacă plătește firma, ai factură și un e-mail gata scris pentru șef.

„Nu știu dacă e pentru mine.” Nu trebuie să fii din IT. E pentru oameni care lucrează cu documente, e-mailuri și clienți și pierd ore întregi cu treburi repetitive. Nu e pentru cine vrea să învețe programare sau să antreneze modele AI.

„Folosesc ChatGPT, nu Claude.” La curs lucrăm în Claude, pentru că acum are cele mai bune unelte pentru agenți și automatizări. Principiile se aplică la fel și în ChatGPT.

[DACĂ platitor = firma]
„Trebuie să plătească firma.” Se poate, cu factură pe firmă, iar la final primești certificatul AI la lucru. E-mailul gata scris pentru șef sau pentru HR e aici: {{link_firma}}
[/DACĂ]

Dacă e altceva sau vrei să vorbim, alege 15 minute la telefon sau pe Zoom, cu mine sau cu Mihai. Dacă din discuție reiese că nu e cursul potrivit pentru tine, îți spunem direct.

{{link_apel}}

Sau răspunde-mi cu un singur cuvânt: „timp”, „preț”, „firmă” sau „altceva”. Îți răspund eu, nu un robot.

Ștefan
```

---

## H1. Between the holidays

- **Timing:** Tuesday 29 December 2026, 10:00
- **Segment:** Leads not bought (`marketing = true`) who signed up before 23 December. A1–A8 are paused from 23 December to 3 January, so this is the only email they get in that stretch. Leads who sign up during the pause get A0 and nothing else until 4 January.
- **Why:** without it, a lead from early December finishes A8 before Christmas and hears nothing until B1 on 7 January. No offer and no course pitch here, only a plan task.
- **Subject:** O sarcină din plan pentru zilele dintre sărbători
- **Preview:** Fără ofertă. Doar o sarcină care merge bine când e liniște la birou.

```text
Salut, {{prenume}},

Între sărbători e, de obicei, mai liniște la birou. E un moment bun pentru o sarcină din plan care cere o oră de atenție, nu cinci minute.

[DACĂ meserie = avocat]
Sarcina 3, contractul clientului trecut prin checklist-ul firmei. Dacă n-ai încă un checklist scris, notează clauzele pe care le cauți mereu, apoi rulează textul din plan pe un contract pe care l-ai verificat deja tu. Vezi repede ce prinde AI-ul și ce-i scapă.
[/DACĂ]

[DACĂ meserie = contabil]
Sarcina 4, schimbarea fiscală explicată pe categorii de clienți. Începutul de an aduce des modificări, iar clienții te sună toți cu aceeași întrebare. Fă-ți acum lista de categorii; când apare textul oficial, îl lipești și ai e-mailurile în câteva minute.
[/DACĂ]

[DACĂ meserie = marketing]
Sarcina 4, obiecțiile clienților din review-uri. După Black Friday și Crăciun ai cele mai multe review-uri proaspete din tot anul. Exportă-le acum, fără nume și contacte, și pornești ianuarie cu obiecțiile clienților spuse în cuvintele lor.
[/DACĂ]

[DACĂ meserie = antreprenor]
Sarcina 3, facturile neîncasate. Rulează-o pe ultimele trei luni: în zece minute vezi cine îți datorează bani înainte să înceapă anul.
[/DACĂ]

[DACĂ meserie = hr]
Sarcina 5, planul pentru primele 30 de zile ale angajatului nou. Dacă ai pe cineva care începe în ianuarie, pregătește-i acum planul, lista pentru IT și e-mailul de bun venit. Dacă nu, rulează textul pentru ultimul om angajat: vezi repede ce ar fi trebuit să fie gata din prima zi.
[/DACĂ]

[DACĂ meserie = vanzari]
Sarcina 3, raportul de pipeline. Rulează-l pe exportul de la sfârșit de an: vezi ce oferte au rămas fără activitate și pe cine suni în prima săptămână din ianuarie.
[/DACĂ]

[DACĂ meserie = manager]
Sarcina 4, planul proiectului. Dacă ai un proiect care pornește în ianuarie, fă-i acum etapele, dependențele și riscurile. Duratele rămân ipoteze, pe care le corectezi cu echipa când se întoarce.
[/DACĂ]

[DACĂ meserie = consultant]
Sarcina 3, cifrele din analiză, refăcute înainte de client. Rulează-o pe ultimul raport trimis înainte de sărbători: vezi repede dacă erau date sau procente care nu se legau și ce ai fi prins înainte de ședința din ianuarie.
[/DACĂ]

[DACĂ meserie = achizitii]
Sarcina 5, reaprovizionarea. Rulează-o pe stocul de la sfârșit de an: vezi ce produse se termină înainte să ajungă o comandă nouă și ce trebuie comandat înainte ca furnizorii să intre în pauza de sărbători.
[/DACĂ]

[DACĂ meserie = financiar]
Sarcina 3, cash-flow-ul pe 13 săptămâni. Rulează-l pe soldul de la sfârșit de an și pe plățile din ianuarie: vezi din timp ce săptămâni sunt strânse și ce încasări merită urmărite înainte de prima plată mare.
[/DACĂ]

[DACĂ meserie = imobiliare]
Sarcina 5, raportul lunar pentru proprietar. Rulează-l pentru fiecare proprietate rămasă în vânzare sau în închiriere: vezi câte vizionări au fost, ce obiecții s-au repetat și ce poți propune proprietarului în ianuarie, cu cifrele în față.
[/DACĂ]

[DACĂ meserie = profesor]
Sarcina 3, fișa de lucru în trei trepte. Pregătește-o acum pentru prima oră după vacanța de iarnă: o recapitulare pe tema pe care o reiei în ianuarie, cu model rezolvat și exerciții pentru fiecare nivel. Dacă ai deja o fișă, rulează textul pe ea și vezi ce treaptă îți lipsește.
[/DACĂ]

[DACĂ meserie = altceva]
Sarcina 4, aceleași întrebări de la colegi, același răspuns corect. Alege procedura despre care ești întrebat cel mai des și pregătește-ți acum răspunsurile. În prima săptămână din ianuarie te vor întreba mulți aceleași lucruri.
[/DACĂ]

Textul e gata scris, în plan:

{{link_plan}}

Dacă o încerci, scrie-mi ce a ieșit. Răspund și în zilele astea, doar ceva mai încet.

La mulți ani,
Ștefan
```

---

# B. Launch window, February 2027 cohort

Sender and style as above. Segment for every B email: Leads not bought, that is `lead` AND `marketing = true` AND NOT `a_cumparat` AND NOT `proforma_trimisa`, not unsubscribed, **checked at send time**, so that buyers drop out the moment they pay. A lead without marketing consent never gets a B email. Romanian time (EET). The window opens Thursday 7 January and enrollment closes Sunday 31 January at 23:59.

---

## B1. The window opens

- **Timing:** Thursday 7 January 2027, 09:00
- **Segment:** Leads not bought (`marketing = true`)
- **Subject:** Prima sesiune e marți, 2 februarie
- **Preview:** Zece sesiuni în cinci săptămâni, 20 de locuri, înscrieri până pe 31 ianuarie.

```text
Salut, {{prenume}},

Sper că ai avut sărbători liniștite.

Grupa din februarie are datele stabilite, iar până la start mai sunt mai puțin de patru săptămâni. Pe scurt:

- prima sesiune: marți, 2 februarie, la 19:00, pe Zoom;
- zece sesiuni live, marțea și joia, 19:00–20:30, până joi, 4 martie;
- o temă după fiecare sesiune, pe un caz din munca ta, cu feedback scris;
- 2.190 de lei cu TVA inclus sau 2 rate de 1.095 de lei, factură pe tine sau pe firmă;
- 20 de locuri.

Înscrierile se închid duminică, 31 ianuarie, la 23:59. Data nu e aleasă la întâmplare: până la prima sesiune vrem ca fiecare să aibă Claude instalat și verificat împreună cu noi, ca prima sesiune să înceapă cu lucru, nu cu probleme tehnice.

Toate detaliile, lecție cu lecție:

{{link_programa}}

Dacă ai o întrebare înainte să te hotărăști, răspunde-mi direct aici.

Ștefan
```

---

## B2. What you could build

- **Timing:** Tuesday 12 January 2027, 09:00
- **Segment:** Leads not bought (`marketing = true`). The subject and the project block change by `meserie`.
- **Subject:**
  - avocat: Ce poate construi un avocat în 5 săptămâni
  - contabil: Ce poate construi un contabil în 5 săptămâni
  - marketing: Ce poți construi în marketing în 5 săptămâni
  - antreprenor: Ce poate construi un antreprenor în 5 săptămâni
  - hr: Ce poți construi în HR în 5 săptămâni
  - vanzari: Ce poți construi în vânzări în 5 săptămâni
  - manager: Ce poate construi un manager în 5 săptămâni
  - consultant: Ce poate construi un consultant în 5 săptămâni
  - achizitii: Ce poți construi în achiziții în 5 săptămâni
  - financiar: Ce poți construi în financiar în 5 săptămâni
  - imobiliare: Ce poate construi un agent imobiliar în 5 săptămâni
  - profesor: Ce poate construi un profesor în 5 săptămâni
  - altceva: Ce poți construi în 5 săptămâni, din munca ta
- **Preview:** Un proiect final pornit de la o sarcină pe care o faci deja în fiecare săptămână.

```text
Salut, {{prenume}},

La curs, fiecare temă e o piesă din proiectul tău final. În ultima sesiune, pe 4 martie, îl prezinți și primești feedback de la noi și de la colegi.

Ca să-ți faci o idee, mai jos e un exemplu de proiect. Ține cont că e un exemplu, nu proiectul unui fost cursant: grupa din februarie e prima. Al tău pornește de la o sarcină din munca ta.

[DACĂ meserie = avocat]
Verificarea contractelor primite față de modelul cabinetului.
- Lecția 1: un asistent care îți cunoaște modelele de contract și felul în care le scrii clienților.
- Lecția 2: un agent care citește contractele dintr-un dosar și scoate clauzele de încetare, preavizul și penalitățile.
- Lecția 3: rețeta ta de verificare, aceeași de fiecare dată.
- Lecția 4: regulile de confidențialitate, adică ce date intră și ce date nu.
- La final: un tabel cu abaterile față de model și o notă pentru client, gata de revizuit de tine.
[/DACĂ]

[DACĂ meserie = contabil]
Închiderea lunii pentru clienții tăi.
- Lecția 1: un asistent care scrie mesajele către clienți așa cum le scrii tu.
- Lecția 2: un agent care compară facturile cu extrasul și marchează diferențele.
- Lecția 3: rețeta ta de închidere a lunii, aceeași pentru fiecare client.
- Lecția 6: în fiecare lună, la aceeași dată, cererile de documente pleacă singure spre aprobarea ta.
- La final: verificarea lunară pentru câțiva clienți, cu tabelul de excepții și mesajele gata de trimis după ce le aprobi.
[/DACĂ]

[DACĂ meserie = marketing]
Raportul lunar pentru un client.
- Lecția 1: un asistent care știe tonul brandului și publicul.
- Lecția 2: un agent care citește exporturile din campanii, calculează costul pe client și îl compară cu bugetul.
- Lecția 5: verificarea cifrelor, ca să nu ajungă în raport una inventată.
- Lecția 6: raportul se pregătește singur, la început de lună.
- La final: raportul lunar cu ce merge, ce nu și ce propui, în câteva minute de revizuit.
[/DACĂ]

[DACĂ meserie = antreprenor]
Comenzile zilei, de la primire la confirmare.
- Lecția 1: un asistent care le răspunde clienților cum le răspunzi tu.
- Lecția 2: un agent care citește comenzile noi și verifică stocul.
- Lecția 4: confirmările pleacă doar după ce le aprobi.
- Lecția 7: o aplicație mică, pe care doar o descrii, pentru ce nu găsești de-a gata.
- La final: în fiecare dimineață, comenzile verificate, problemele marcate și confirmările gata de aprobat.
[/DACĂ]

[DACĂ meserie = hr]
Recrutarea pentru un post, de la anunț la lista scurtă.
- Lecția 1: un asistent care știe cum scrie firma anunțuri și cum le răspunzi tu candidaților.
- Lecția 2: un agent care citește CV-urile anonimizate și le compară cu criteriile postului.
- Lecția 3: rețeta ta de triere, aceeași la fiecare post nou.
- Lecția 4: regulile pentru datele candidaților, adică ce intră și ce nu.
- La final: tabelul de triere, cu citatul din CV la fiecare criteriu, și mesajele pentru candidați, gata de verificat. Pe cine chemi la interviu hotărăști tu.
[/DACĂ]

[DACĂ meserie = vanzari]
Săptămâna ta de follow-up și pipeline.
- Lecția 1: un asistent care le scrie clienților cum le scrii tu.
- Lecția 2: un agent care citește exportul din CRM și marchează ofertele oprite.
- Lecția 3: rețeta ta de follow-up, aceeași în fiecare săptămână.
- Lecția 6: raportul de pipeline se pregătește singur, vinerea.
- La final: în fiecare luni, ofertele blocate, mesajele de follow-up gata de aprobat și raportul pentru ședință.
[/DACĂ]

[DACĂ meserie = manager]
Raportul de status al proiectului tău.
- Lecția 1: un asistent care îți cunoaște proiectul și felul în care îi scrii conducerii.
- Lecția 2: un agent care citește actualizările echipei și le compară cu planul.
- Lecția 5: verificarea termenelor și a cifrelor, ca raportul să nu spună „în grafic” când două etape întârzie.
- Lecția 6: raportul se pregătește singur, în aceeași zi a săptămânii.
- La final: raportul săptămânal cu ce e livrat, ce întârzie și ce ai nevoie de la conducere, în câteva minute de verificat.
[/DACĂ]

[DACĂ meserie = consultant]
Un proiect de consultanță, de la brief la raportul de progres.
- Lecția 1: un asistent care știe cum scrii propunerile și prezentările și cum vorbești cu clienții.
- Lecția 2: un agent care citește transcrierile interviurilor și le compară cu ghidul tău.
- Lecția 3: rețeta ta de propunere, aceeași la fiecare brief nou.
- Lecția 4: regulile pentru datele clienților, adică ce intră în chat și ce rămâne sub NDA.
- La final: sinteza interviurilor, cu citatul la fiecare temă, și raportul de progres, gata de verificat. Ce recomanzi clientului hotărăști tu.
[/DACĂ]

[DACĂ meserie = achizitii]
Comenzile de la cererea de ofertă la livrare.
- Lecția 1: un asistent care știe cum scrii furnizorilor și ce ceri de obicei.
- Lecția 2: un agent care citește confirmările de comandă și le compară cu comenzile trimise.
- Lecția 4: regulile pentru datele din contracte și facturi, adică ce intră în chat și ce nu.
- Lecția 6: lista livrărilor întârziate pornește singură în fiecare luni dimineața.
- La final: confirmările verificate, comenzile întârziate marcate și mesajele către furnizori, gata de aprobat. Cu cine comanzi hotărăști tu.
[/DACĂ]

[DACĂ meserie = financiar]
Raportul lunar de management, de la export la nota pentru conducere.
- Lecția 1: un asistent care știe indicatorii firmei și cum scrii tu comentariile.
- Lecția 2: un agent care citește exportul și bugetele din fișiere și calculează abaterile, cu formula arătată.
- Lecția 5: măsurarea cât de des greșește AI-ul la calcule, ca să nu ajungă o cifră inventată în raport.
- Lecția 6: raportul se pregătește singur, în prima zi lucrătoare după închidere.
- La final: tabelul de abateri cu comentarii și nota de o pagină, gata de verificat. Cifrele care ajung la conducere le confirmi tu.
[/DACĂ]

[DACĂ meserie = imobiliare]
Portofoliul și clienții tăi, de la cerere la vizionare.
- Lecția 1: un asistent care știe cum scrii anunțurile și cum răspunzi clienților.
- Lecția 2: un agent care citește portofoliul și cererile clienților și le potrivește.
- Lecția 4: mesajele pleacă doar după ce le aprobi, iar datele proprietarilor rămân protejate.
- Lecția 6: după fiecare vizionare din calendar, follow-up-ul e pregătit singur.
- La final: în fiecare dimineață, clienții potriviți cu proprietățile noi și mesajele de după vizionări, gata de aprobat. Ce propui fiecărui client hotărăști tu.
[/DACĂ]

[DACĂ meserie = profesor]
Evaluarea unei teme, de la test la feedback.
- Lecția 1: un asistent care știe ce programă ai și cum scrii părinților.
- Lecția 2: un agent care citește tabelul de punctaje al clasei și marchează totalurile care nu se potrivesc.
- Lecția 3: rețeta ta de test cu barem, aceeași la fiecare temă nouă.
- Lecția 5: măsori cât de des greșește AI-ul la baremuri, înainte să le folosești la clasă.
- La final: testul, baremul cu tabel de control și comentariile pe elev, gata de verificat. Notele le dai tu.
[/DACĂ]

[DACĂ meserie = altceva]
Săptămâna ta de birou, mai puțin repetitivă.
- Lecția 1: un asistent care știe la ce lucrezi și cum scrii.
- Lecția 2: un agent care citește e-mailurile, găsește cererile și le verifică în calendar.
- Lecția 3: o rețetă pentru raportul pe care îl faci în fiecare săptămână.
- Lecția 6: raportul se pregătește singur, la oră fixă.
- La final: o sarcină săptămânală care merge fără tine, iar tu doar o verifici.
[/DACĂ]

Proiectul se măsoară. În lecția 9 îl duci în firma în care lucrezi sau în propria afacere și vezi, cu cifre, cât timp îți ia acum și cât îți lua înainte.

Programa completă, lecție cu lecție:

{{link_programa}}

Spune-mi ce sarcină ai alege tu. Îți răspund dacă încape în cinci săptămâni sau dacă ar trebui s-o micșorăm.

Ștefan
```

---

## B3. Ce facem în cele cinci săptămâni

- **Timing:** Friday 15 January 2027, 09:00
- **Segment:** Leads not bought (`marketing = true`)
- **Subject:** Ce facem în cele cinci săptămâni
- **Preview:** Programa pe scurt, cu ce ai la final de fiecare săptămână.

```text
Salut, {{prenume}},

Înainte să te hotărăști, merită să știi exact ce facem în cele cinci săptămâni. Iată programa, pe scurt:

Săptămâna 1, Bazele. Un asistent care te cunoaște și primul tău agent. La final: o sarcină de câteva ore, făcută de agent.

Săptămâna 2, AI în munca ta. Experiența ta devine o rețetă pe care AI-ul o urmează mereu la fel. Apoi îl conectezi la e-mail și la documente, cu reguli clare despre datele clienților.

Săptămâna 3, Sigur și automat. Măsori cât greșește AI-ul pe cazuri din munca ta și înveți să reduci greșelile. Apoi faci o sarcină care pornește singură, la oră fixă.

Săptămâna 4, Construiești. O aplicație mică, pe care doar o descrii, și proiectul final pus cap la cap.

Săptămâna 5, Proiectul tău. Îl duci în firmă sau în propria afacere, îl măsori și îl prezinți.

Prima sesiune e marți, 2 februarie. Înscrierile se închid duminică, 31 ianuarie, la 23:59.

Programa completă, cu ce faci în fiecare sesiune:

{{link_programa}}

Dacă vrei să știi cum s-ar aplica vreo lecție la munca ta, răspunde-mi aici și îți dau un exemplu concret.

Ștefan
```

---

## B4. Questions before enrolling

- **Timing:** Wednesday 20 January 2027, 09:00
- **Segment:** Leads not bought (`marketing = true`). The company block goes to `platitor = firma`. Lawyers and accountants see the confidentiality question first; accountants get one extra paragraph on the year-end closing. The withdrawal answer is marked `⚖`.
- **Subject:** Întrebări de pus înainte să te înscrii, cu răspunsuri scurte
- **Preview:** Cunoștințe tehnice, timp, înregistrări, Claude, factură pe firmă și dreptul de retragere.

```text
Salut, {{prenume}},

Mai sunt 11 zile până se închid înscrierile. Mai jos sunt răspunsurile scurte la întrebările pe care merită să ni le pui înainte.

[DACĂ meserie = avocat SAU meserie = contabil, această întrebare vine prima]
Pot lucra cu documentele clienților?
Da, dacă respecți câteva reguli. Îți arătăm ce date nu trimiți niciodată unui AI, cum anonimizezi documentele și cum te asiguri că nu sunt folosite la antrenarea modelelor. Vorbim pe larg despre asta în lecția 4.
[/DACĂ]

Am nevoie de cunoștințe tehnice?
Nu. Cursul e gândit pentru oameni care n-au scris niciodată cod. Partea tehnică ți-o explicăm pe înțeles, iar când te blochezi, te ajutăm.

Cât timp îmi ia?
Cam 6 ore pe săptămână: două sesiuni live de 90 de minute și două teme de 1–2 ore, făcute când îți convine.
[DACĂ meserie = contabil]
Știm că februarie și martie înseamnă închiderea anului și declarațiile anuale. De aceea temele pornesc de la ce ai oricum pe masă în săptămâna aceea, nu de la exerciții în plus. Iar dacă o seară e imposibilă, înregistrarea rămâne 6 luni.
[/DACĂ]

Ce se întâmplă dacă lipsesc la o sesiune?
Primești înregistrarea. Toate rămân disponibile 6 luni. Tema o faci la fel, iar feedback-ul îl primești la fel.

De ce Claude și nu ChatGPT?
Claude e un asistent AI, la fel ca ChatGPT. L-am ales pentru că acum are cele mai bune unelte pentru agenți și automatizări. Abonamentul Claude e inclus în preț, pentru 2 luni. Principiile pe care le înveți se aplică și în ChatGPT.

Pot primi factură pe firmă?
Da. Alegi factura pe firmă la înscriere sau ceri o proformă. La final, dacă îți predai proiectul, primești certificatul AI la lucru.

Și dacă nu mi se potrivește?
Ca persoană fizică, ai 14 zile de la înscriere ca să te retragi, fără să spui de ce. Dacă ai cerut să începi înainte să treacă cele 14 zile și sesiunile au început deja, plătești doar sesiunile ținute până atunci, câte 219 lei pe sesiune. După aceste 14 zile, plata nu se mai returnează. Dreptul ăsta e pentru persoane fizice; la factura pe firmă nu se aplică. Tocmai de aceea, întreabă-ne înainte: răspunde-mi aici sau alege 15 minute cu unul dintre noi. Îți spunem sincer dacă e cursul potrivit.

[DACĂ platitor = firma]
Dacă trebuie să-i ceri aprobarea șefului, ai aici un e-mail gata scris pentru șef sau pentru HR: {{link_firma}}
[/DACĂ]

Restul detaliilor și înscrierea:

{{link_inscriere}}

Dacă întrebarea ta nu e pe listă, răspunde-mi la e-mail. Îți răspunde unul dintre noi, de obicei în aceeași zi.

Ștefan
```

---

## B5. Seats left (conditional)

- **Timing:** Monday 25 January 2027, 09:00
- **Segment:** Leads not bought (`marketing = true`)
- **Send rule:** send B5 **only if** `{{locuri_ramase}}` is 8 or fewer **and** the number comes from real paid enrollments at the moment of sending. A withdrawal within 14 days frees a seat and must update the number. If the condition is not met, send B5-alt instead. Do not resend B5 later with a smaller number unless that is also true.
- **Grammar note:** for 1 seat, use the singular variant of the subject and body ("Mai e un singur loc"). For 2–8, keep the text as written; numbers under 20 take no "de".
- **Subject:** Mai sunt {{locuri_ramase}} locuri în grupa din februarie
  - 1 seat: Mai e un singur loc în grupa din februarie
- **Preview:** Numărul e real și scade doar când cineva plătește.

```text
Salut, {{prenume}},

O informație scurtă: în grupa din februarie mai sunt {{locuri_ramase}} locuri libere din 20.

Numărul e cel real în momentul în care îți scriu. Nu deschidem locuri în plus, pentru că 20 de oameni e cât putem urmări cu feedback scris la fiecare temă.

Înscrierile se închid duminică, 31 ianuarie, la 23:59, sau mai devreme, dacă se ocupă locurile. Prima sesiune e marți, 2 februarie.

{{link_inscriere}}

Dacă te mai gândești și ai o întrebare care te ține pe loc, răspunde-mi azi și îți răspund tot azi.

Ștefan
```

## B5-alt. The first session

- **Timing:** Monday 25 January 2027, 09:00 (when B5 is not sent)
- **Segment:** Leads not bought (`marketing = true`)
- **Subject:** Cum arată prima sesiune, marți, 2 februarie
- **Preview:** 90 de minute, un asistent care te cunoaște și prima temă.

```text
Salut, {{prenume}},

Peste o săptămână și o zi ținem prima sesiune. Uite ce se întâmplă în ea.

Marți, 2 februarie, la 19:00, intri pe Zoom cu Claude deja instalat, pentru că l-am verificat împreună înainte.

Începem de unde am rămas în e-mailul despre stagiarul din prima zi: de ce greșește AI-ul și cum îi spui tot ce trebuie să știe despre tine. Îți arătăm pe ecran, pe cazuri reale, apoi răspundem la întrebări.

Tema de după sesiune: îți construiești un asistent care te cunoaște și îl testezi pe trei sarcini reale din munca ta. Ai nevoie de 1–2 ore, până joi. Joi, până la 17:00, primești feedback scris, iar la 19:00 trecem la agenți.

Înscrierile se închid duminică, 31 ianuarie, la 23:59.

{{link_inscriere}}

Dacă vrei, răspunde-mi cu trei sarcini pe care le-ai alege pentru prima temă. Îți spun dacă sunt potrivite pentru început.

Ștefan
```

---

## B6. Three days left

- **Timing:** Thursday 28 January 2027, 09:00
- **Segment:** Leads not bought (`marketing = true`)
- **Subject:** Înscrierile se închid duminică seara
- **Preview:** Duminică, 31 ianuarie, la 23:59. Marți începem.

```text
Salut, {{prenume}},

Înscrierile pentru grupa din februarie se închid duminică, 31 ianuarie, la 23:59. Marți, 2 februarie, la 19:00, ținem prima sesiune.

Nu prelungim termenul, pentru că până marți avem de verificat cu fiecare că instalarea lui Claude merge.

Ca să ai totul într-un loc:
- zece sesiuni live, marțea și joia, 19:00–20:30, până pe 4 martie;
- o temă după fiecare sesiune, cu feedback scris înainte de următoarea;
- înregistrări disponibile 6 luni și certificatul AI la lucru, dacă predai proiectul final;
- 2.190 de lei cu TVA inclus sau 2 rate lunare de 1.095 de lei;
- factură pe tine sau pe firmă;
- abonamentul Claude, inclus 2 luni, și un mediu de exersare cu documente de test;
- acces direct la noi din ziua în care te înscrii.

{{link_inscriere}}

Dacă te mai gândești, răspunde-mi cu ce te oprește. Până duminică seara răspund la fiecare e-mail, în aceeași zi.

Ștefan
```

---

## B7. Last day

- **Timing:** Sunday 31 January 2027, 09:00
- **Segment:** Leads not bought (`marketing = true`)
- **Subject:** Ultima zi de înscriere
- **Preview:** Se închide azi, la 23:59. Următoarea grupă va avea alte date.

```text
Salut, {{prenume}},

Azi, la 23:59, se închid înscrierile pentru grupa din februarie.

Dacă te-ai hotărât, locul se rezervă în momentul plății:

{{link_inscriere}}

Imediat după plată primești un e-mail cu pașii următori și calendarul sesiunilor, iar o oră mai târziu, ghidul video pentru instalarea lui Claude. Înainte de marți verificăm împreună că totul merge, iar marți, la 19:00, ne vedem la prima sesiune.

Dacă te-ai hotărât să nu vii acum, e perfect în regulă. Rămâi pe listă și îți scriem când stabilim datele grupei următoare.

Și dacă ai o ultimă întrebare, răspunde-mi aici. Mă uit în e-mail toată ziua.

Ștefan
```

## B7b. Evening resend (optional)

- **Timing:** Sunday 31 January 2027, 19:00
- **Segment:** leads who have not bought **and did not open or click B7**. Skip this email if your tool cannot measure opens reliably (Apple Mail Privacy Protection inflates opens). In that case send it only to leads who did not click B7.
- **Subject:** Înscrierile se închid azi, la 23:59
- **Preview:** Un singur rând, cu linkul de înscriere.

```text
Salut, {{prenume}},

Doar un rând: înscrierile pentru grupa din februarie se închid în seara asta, la 23:59.

{{link_inscriere}}

Dacă ai o întrebare, răspunde-mi. Mă mai uit în e-mail până la miezul nopții.

Ștefan
```

---

## B8. Enrollment closed

- **Timing:** Monday 1 February 2027, 10:00
- **Segment:** Leads not bought (`marketing = true`). Exclude buyers who paid on 31 January.
- **Subject:** Înscrierile s-au închis. Ce urmează
  - When the next cohort's month is confirmed: Înscrierile s-au închis. Următoarea grupă: {{luna_grupa_urmatoare}}
- **Preview:** Rămâi pe listă. Îți scriem primii când avem datele noi.

```text
Salut, {{prenume}},

Aseară s-au închis înscrierile pentru grupa din februarie. Mâine seară ținem prima sesiune.

[DACĂ luna grupei următoare e confirmată]
Următoarea grupă începe în {{luna_grupa_urmatoare}}. Îți scriem cu datele exacte și cu prețul cu câteva săptămâni înainte.
[/DACĂ]
[DACĂ nu e confirmată]
Încă n-am stabilit datele grupei următoare. Când le avem, ești printre primii care le află.
[/DACĂ]

Nu trebuie să faci nimic ca să rămâi pe listă. Planul tău rămâne unde era, dacă vrei să mai încerci o sarcină între timp:

{{link_plan}}

Te rog un singur lucru. Răspunde-mi cu un rând despre ce te-a oprit să te înscrii acum: data, prețul, timpul, altceva. Citim fiecare răspuns, iar grupa următoare o construim și pe baza lor.

Ștefan
```

---

# C. Abandoned checkout

- **Consent.** C1 goes to every abandoner: it is the one reminder the checkout mentions. C2 and C3 go only to contacts with `marketing = true`.
- **Not for bank transfers.** A buyer who chose bank transfer and asked for a pro forma has not abandoned anything. They get P1–P2, never C. Every C email excludes `proforma_trimisa`.
- **Trigger:** the checkout records an email address (`checkout_inceput`), no payment arrives within 1 hour, and no pro forma was requested.
- **Exit:** on payment, immediately. Also on enrollment close (31 January, 23:59): nothing in C is sent after close.
- **Priority:** on a day when C and B are both due, the C email goes and the B email for that lead is skipped. B7 is the exception: it still goes, to contacts with `marketing = true` only.
- In C1–C3, `{{link_inscriere}}` should reopen the checkout with the saved details, if the checkout tool supports it. Otherwise, remove "datele tale sunt salvate" from C1.

---

## C1. Unfinished enrollment

- **Timing:** 1 hour after the checkout started without payment
- **Segment:** `checkout_inceput` and not `a_cumparat` and not `proforma_trimisa`
- **Subject:** Ți-a rămas înscrierea neterminată
- **Preview:** Dacă ceva n-a mers la plată, spune-mi și rezolvăm.

```text
Salut, {{prenume}},

Ai început înscrierea la AI la lucru, dar plata nu s-a finalizat. Se întâmplă: banca cere o confirmare în aplicație, pagina se închide, sună telefonul.

Dacă vrei să continui, datele tale sunt salvate aici:

{{link_inscriere}}

Dacă te-a oprit altceva, de exemplu plata de pe cardul firmei sau o întrebare despre rate, răspunde-mi la e-mailul ăsta. Îți răspund azi.

Ștefan
```

---

## C2. Can I help

- **Timing:** 24 hours after the checkout started
- **Segment:** `checkout_inceput` and not `a_cumparat` and not `proforma_trimisa` and not `a_programat_apel`. The company P.S. goes to `platitor = firma`, or to anyone who chose "Firmă" in the checkout.
- **Subject:** Te pot ajuta cu ceva înainte să te hotărăști?
- **Preview:** 15 minute la telefon cu mine sau cu Mihai, dacă îți e mai ușor așa.

```text
Salut, {{prenume}},

Ieri ai început înscrierea, dar n-ai finalizat plata. E în regulă: o decizie de 2.190 de lei nu se ia în grabă.

Dacă ai o întrebare la care n-ai găsit răspuns pe site, hai să vorbim 15 minute, la telefon sau pe Zoom, cu mine sau cu Mihai. Dacă din discuție reiese că nu e cursul potrivit pentru tine, îți spunem direct.

Alegi ora aici:

{{link_apel}}

Trei lucruri care contează de obicei în pasul ăsta:
- ratele: 2 rate lunare de 1.095 de lei, același total, fără cost în plus;
- factura: pe tine sau pe firmă, cum alegi la înscriere;
- înregistrările: disponibile 6 luni, dacă pierzi o sesiune.

Sau, dacă îți e mai simplu, răspunde-mi direct aici.

Ștefan

[DACĂ platitor = firma SAU a ales „Firmă” la plată]
P.S. Dacă aștepți aprobarea de la firmă, e-mailul gata scris pentru șef sau pentru HR e aici: {{link_firma}}
[/DACĂ]
```

---

## C3. Seat not reserved yet

- **Timing:** 72 hours after the checkout started, or Saturday 30 January 2027 at 20:00, whichever comes first. If the checkout started on 30 or 31 January, skip C3 (B7 covers it).
- **Segment:** `checkout_inceput` and not `a_cumparat` and not `proforma_trimisa`
- **Subject:** Locul tău nu e încă rezervat
- **Preview:** Înscrierile se închid duminică, 31 ianuarie, la 23:59.

```text
Salut, {{prenume}},

Îți mai scriu o dată despre înscrierea începută acum câteva zile. Locul nu e încă al tău: se rezervă doar după plată, ca să fie corect pentru toată lumea.

Înscrierile pentru grupa din februarie se închid duminică, 31 ianuarie, la 23:59, sau mai devreme, dacă se ocupă cele 20 de locuri. Prima sesiune e marți, 2 februarie.

{{link_inscriere}}

Dacă te-ai hotărât să nu te înscrii, e în regulă. Aș vrea doar să știu de ce: răspunde-mi cu un rând. Mă ajută mai mult decât crezi.

Ștefan
```

---

# P. Pro forma (bank transfer)

- **Who:** buyers who choose bank transfer at checkout, and single-seat pro forma requests from `firma.html` once that form stores the lead. Requests for 2 or more seats don't start P: Ștefan answers personally, within one working day, with the team offer.
- **Consent:** transactional. P goes regardless of marketing consent, because the buyer asked for the pro forma.
- **Trigger:** pro forma requested. Tag `proforma_trimisa`, store `data_expirare_rezervare` (3 working days, but never after 31 January 23:59, as the checkout and the confirmation page say), and pause A, B and C for this contact.
- **Exit, paid:** the payment is matched in the bank account. Tag `a_cumparat`, remove `proforma_trimisa`, send D1.
- **Exit, lapsed:** no payment by `data_expirare_rezervare` 23:59. Remove `proforma_trimisa`, add `proforma_expirata`, free the seat (update `locuri_ramase`) and, if `marketing = true`, return the contact to A and B. No automatic email for the lapse; if one is needed, Ștefan writes it personally.
- **Instalments by transfer:** the pro forma covers the first instalment (1.095 lei). The second pro forma goes a month later, as the checkout says (see D-rate).

---

## P1. Your pro forma

- **Timing:** immediately after the request
- **Segment:** `proforma_trimisa`. The company block goes to `plata_firma`, the withdrawal line only to invoices made out to a person.
- **Subject:** Proforma pentru AI la lucru și datele de plată
- **Preview:** {{suma_proforma}} de lei, iar locul ți-l păstrăm până pe {{data_expirare_rezervare}}.

```text
Salut, {{prenume}},

Proforma e atașată. Datele de plată, pe scurt:

- beneficiar: LUCID LABS S.R.L.
- IBAN: {{iban}}
- banca: {{banca}}
- suma: {{suma_proforma}} de lei
- la detaliile plății scrie: {{referinta_plata}}

Îți păstrăm locul până pe {{data_expirare_rezervare}}, la 23:59. Locul devine al tău când intră plata în cont. Atunci îți trimitem factura și e-mailul cu pașii până la prima sesiune.

[DACĂ plan_rate]
Proforma e pentru prima rată. Pe a doua ți-o trimitem peste o lună.
[/DACĂ]

[DACĂ factura pe persoană fizică]
Cele 14 zile în care te poți retrage încep din ziua în care intră plata.
[/DACĂ]

[DACĂ plata_firma]
Dacă proforma trece pe la contabilitate sau pe la șef, trimite-le e-mailul ăsta mai departe: are tot ce le trebuie.
[/DACĂ]

Dacă preferi să plătești cu cardul, durează un minut:

{{link_inscriere}}

Dacă ceva nu e în regulă pe proformă, de exemplu denumirea firmei sau CUI-ul, răspunde-mi și ți-o refacem azi.

Ștefan
```

---

## P2. The hold ends today

- **Timing:** 09:00 on the day `data_expirare_rezervare` falls. Skip it if P1 went out less than 12 hours earlier.
- **Segment:** `proforma_trimisa` and not `a_cumparat`
- **Subject:** Azi expiră rezervarea locului tău
- **Preview:** Locul e păstrat până diseară, la 23:59. Încă nu vedem plata în cont.

```text
Salut, {{prenume}},

Locul tău în grupa din februarie e păstrat până azi, {{data_expirare_rezervare}}, la 23:59. Încă nu vedem în cont plata pentru proforma {{numar_proforma}}.

Dacă ai plătit deja, mulțumesc: un transfer poate dura o zi lucrătoare. [DE CONFIRMAT: Trimite-mi ca răspuns dovada plății și îți păstrăm locul până intră banii.]

Dacă n-ai apucat, poți plăti și cu cardul, într-un minut:

{{link_inscriere}}

Dacă plătește firma și aprobarea întârzie, răspunde-mi azi și vedem împreună ce se poate face.

Ștefan
```

---

# D. After purchase

- **Trigger:** successful card payment (full price or first instalment), or a matched bank transfer for a pro forma. The contact gets `a_cumparat` and leaves A, B, C and P immediately.
- **Goal:** get every student to session 1 with Claude working, and catch anyone who is falling behind.

---

## D1. Welcome

- **Timing:** immediately after payment
- **Segment:** every buyer. The instalment block goes to `plan_rate`, the company block to `plata_firma`. The withdrawal paragraph has one variant for a person and one for a company invoice, and is marked `⚖`.
- **Subject:** Bine ai venit în grupa din februarie
- **Preview:** Factura, calendarul sesiunilor și ce urmează până pe 2 februarie.

```text
Salut, {{prenume}},

Mulțumesc. Locul tău în grupa din februarie e confirmat.

Ce urmează, pas cu pas:

1. Factura. [DE CONFIRMAT: „O primești într-un e-mail separat, în cel mult o zi lucrătoare.” sau „O găsești atașată.”]

2. Calendarul. Toate cele zece sesiuni, cu linkul de Zoom, le găsești pe pagina de mai jos. Le poți adăuga în calendarul tău dintr-un clic. Pe scurt: marțea și joia, 19:00–20:30, de pe 2 februarie până pe 4 martie.

3. Instalarea. [DACĂ plata înainte de 24 ianuarie] Pe 25 ianuarie îți trimit ghidul video pentru Claude. Nu trebuie să faci nimic până atunci. [/DACĂ] [DACĂ plata din 24 ianuarie încolo] Peste o oră îți trimit ghidul video pentru Claude. [/DACĂ] Apoi verificăm împreună, pe {{data_verificare}}, că totul merge.

4. Abonamentul Claude e inclus în preț, nu plătești nimic în plus. [DACĂ plata înainte de 26 ianuarie] Pe 26 ianuarie primești pe e-mail invitația în contul Claude de curs, plătit de noi. [/DACĂ] [DACĂ plata din 26 ianuarie încolo] Azi primești pe e-mail invitația în contul Claude de curs, plătit de noi. [/DACĂ] Contul rămâne activ până pe 26 martie, ca să ai timp să termini proiectul în liniște.

Totul e aici, într-un singur loc:

{{link_pregatire}}

[DACĂ plan_rate]
Ai ales plata în 2 rate de 1.095 de lei. Prima e plătită, iar a doua e pe {{data_rata_2}}. Cu trei zile înainte îți trimit un e-mail.
[/DACĂ]

[DACĂ plata_firma]
Factura e emisă pe {{nume_firma}}. Dacă firma are nevoie de programă sau de alte documente pentru dosar, răspunde-mi și ți le trimit.
[/DACĂ]


Dreptul de retragere.
[DACĂ nu plata_firma] Ca persoană fizică, te poți retrage până pe {{data_limita_retragere}} (14 zile de la înscriere), fără să spui de ce. Ne scrii la {{email_contact}} sau ne trimiți formularul atașat. Îți returnăm plata în cel mult 14 zile, pe același card sau în același cont. [/DACĂ]
[DACĂ nu plata_firma ȘI cerere_incepere] Ai cerut să începi cursul înainte de această dată. Dacă te retragi după ce au început sesiunile, păstrăm 219 lei pentru fiecare sesiune live ținută până atunci și îți returnăm restul. [/DACĂ]
[DACĂ nu plata_firma ȘI plan_rate] Dacă te retragi în acest termen, a doua rată nu se mai încasează. [/DACĂ]
[DACĂ plata_firma] Factura e pe firmă, așa că dreptul de retragere de 14 zile nu se aplică. Detaliile sunt în Termenii și condițiile atașate. [/DACĂ]
Termenii pe care i-ai acceptat și formularul de retragere sunt atașați la acest e-mail.

Până la start, răspunde-mi la e-mailul ăsta cu un rând despre ce sarcină din munca ta ai vrea să rezolvi până pe 4 martie. Mă ajută să pregătesc exemplele pentru grupă.

Ștefan
```

---

## D2. Setup

- **Timing:** Monday 25 January 2027, 09:00, for everyone who bought before 24 January. Later buyers get it 1 hour after D1.
- **Segment:** every buyer
- **Subject:** Pregătim totul pentru prima sesiune
- **Preview:** Ghidul video, abonamentul Claude și verificarea împreună, pe {{data_verificare}}.

```text
Salut, {{prenume}},

[DACĂ plata înainte de 24 ianuarie]Mai e o săptămână până la prima sesiune.[/DACĂ][DACĂ plata din 24 ianuarie încolo]Prima sesiune e marți, 2 februarie.[/DACĂ] Înainte de ea avem o singură treabă: Claude instalat și verificat. Durează puțin, iar dacă te blochezi, te ajutăm.

1. Accepți invitația în contul Claude de curs, plătit de noi. [DACĂ plata înainte de 26 ianuarie] O primești pe e-mail pe 26 ianuarie. [/DACĂ] [DACĂ plata din 26 ianuarie încolo] Ai primit-o azi, pe e-mail. [/DACĂ] Dacă ai deja un cont Claude pe aceeași adresă, alege să păstrezi ambele conturi, ca istoricul tău personal să rămână al tău. După curs decizi tu dacă îți faci abonamentul tău.

2. Urmărești ghidul video și instalezi Claude, pas cu pas. Ghidul e pe pagina de pregătire, la fel ca toate celelalte:

{{link_pregatire}}

3. Verificăm împreună. Pe {{data_verificare}} ne vedem pe Zoom, scurt, și ne uităm la fiecare dacă totul merge. Linkul e pe aceeași pagină.
[DE CONFIRMAT: data și ora verificării. Propunere: două variante, joi, 28 ianuarie, și luni, 1 februarie, la 19:00, ca să încapă și cine se înscrie în ultimul weekend.]

Dacă ceva nu merge la instalare, nu pierde o seară cu el. Răspunde-mi cu o captură de ecran și rezolvăm.

Ștefan
```

---

## D3. Tomorrow we start

- **Timing:** Monday 1 February 2027, 10:00
- **Segment:** every buyer. The installation reminder goes to buyers not tagged `verificare_ok`.
- **Subject:** Mâine la 19:00 începem
- **Preview:** Linkul de Zoom, ce să ai la îndemână și cum arată prima temă.

```text
Salut, {{prenume}},

Mâine, marți, 2 februarie, la 19:00, ținem prima sesiune. Durează până la 20:30.

Intri de aici:

{{link_zoom}}

Ce să ai la îndemână:
- Claude deschis, în contul de curs primit de la noi;
- trei sarcini din munca ta pe care le faci des, scrise pe o foaie sau într-un document. Prima temă e un asistent care te cunoaște, testat chiar pe ele;
- dacă poți, un laptop sau un calculator, nu telefonul. O să vrei să încerci în timp ce ne urmărești pe ecran.

[DACĂ nu are verificare_ok]
Încă n-am bifat verificarea instalării la tine. Răspunde-mi azi și o facem azi, ca mâine să începi cu lucru, nu cu setări.
[/DACĂ]

Dacă știi deja că mâine nu poți ajunge, nu-i nimic: primești înregistrarea miercuri dimineață și faci tema la fel. [DE CONFIRMAT: când sunt disponibile înregistrările.]

Dacă ai o întrebare înainte de mâine, răspunde-mi aici.

Ștefan
```

---

## D4. Early feedback

- **Timing:** Wednesday 10 February 2027, 10:00, the day after session 3
- **Segment:** every buyer. If `prezenta_sesiuni` is under 2 or homework is missing, the tool flags the contact for Ștefan or Mihai to follow up personally after this email.
- **Subject:** Ce ți-a folosit până acum?
- **Preview:** Trei sesiuni, trei teme. Vreau să știu sincer cum merge.

```text
Salut, {{prenume}},

Am trecut de trei sesiuni. Înainte să mergem mai departe, aș vrea să știu sincer cum îți merge. Trei întrebări, câte un rând la fiecare:

1. Ce ți-a folosit cel mai mult până acum?
2. Ce n-a fost clar sau a mers prea repede?
3. Cât timp ți-au luat, de fapt, temele?

Răspunsurile le citim amândoi și schimbăm sesiunile următoare în funcție de ele, încă de săptămâna asta.

Dacă ai rămas în urmă cu o temă, nu-i nimic. Spune-mi unde te-ai blocat și găsim o variantă mai mică, pe care s-o termini până joi.

Și încă un lucru: dacă ceva nu merge, spune-mi acum. Prefer să aflu azi și să reparăm, decât în martie.

Înregistrările și temele sunt, ca de obicei, aici:

{{link_pregatire}}

Răspunde-mi direct la e-mailul ăsta. Îți răspund în aceeași zi.

Ștefan
```

---

## D-rate. Instalment reminder

- **Timing:** 3 days before instalment 2, at 09:00. There are only two instalments.
- **Segment:** `plan_rate` with the second instalment unpaid and due in 3 days. Do not send it after a withdrawal.
- **Transfer buyers:** whoever paid the first instalment by transfer gets the second pro forma attached and the payment details from P1 instead of the card link.
- **[DE CONFIRMAT]:** whether instalments are charged automatically to the saved card (variant A) or paid by the student through a link (variant B). Keep one variant and delete the other.
- **Subject:**
  - A doua și ultima rată, pe {{data_rata_2}}
- **Preview:**
  - variant A: 1.095 de lei, de pe cardul folosit la înscriere. Nu trebuie să faci nimic.
  - variant B: 1.095 de lei, cu linkul din e-mail, până pe {{data_rata_2}}.

```text
Salut, {{prenume}},

Îți scriu ca să nu te ia prin surprindere: pe {{data_rata_2}} urmează a doua și ultima rată pentru AI la lucru, de 1.095 de lei.

[VARIANTA A, plată automată]
Suma se debitează automat de pe cardul cu care ai plătit la înscriere. Nu trebuie să faci nimic. Dacă între timp ți-ai schimbat cardul sau vrei să plătești de pe altul, îl actualizezi aici:

{{link_plata_rata}}
[/VARIANTA A]

[VARIANTA B, plată prin link]
O plătești aici, oricând până pe {{data_rata_2}}:

{{link_plata_rata}}
[/VARIANTA B]

Factura pentru rată o primești după plată. [DE CONFIRMAT: cum se emite factura pentru fiecare rată.]

Dacă ai o problemă cu plata sau ai nevoie de câteva zile în plus, răspunde-mi aici și găsim o soluție.

Ștefan
```

---

# All emails

| ID | Timing | Subject |
|---|---|---|
| A0 | Day 0, immediately after sign-up, to every lead (plan only without consent) | Planul tău de AI pentru munca de {{meserie}} |
| A1 | Day 1 | De ce răspunde AI-ul ca un stagiar în prima zi |
| A2 | Day 3 (window: day 2) | Greșeala pe care AI-ul o face cel mai sigur pe el |
| A3 | Day 5 (window: day 4) | Ce face un agent cât îți bei tu cafeaua |
| A4 | Day 7 (not sent during the window) | Cum arată o săptămână din curs (și cât timp îți ia) |
| A5 | Day 9 (window: day 6, lawyers and accountants only) | Pot să-i dau AI-ului documentele clienților? |
| A6 | Day 11 (not sent during the window) | Cine suntem și ce te învață fiecare |
| A7 | Day 13, only while enrollment is open | Grupa din februarie: preț, rate și factură pe firmă |
| A8 | Day 15, only while enrollment is open | Ce te oprește? |
| H1 | Tue 29 Dec 2026, 10:00 (A1–A8 paused 23 Dec – 3 Jan) | O sarcină din plan pentru zilele dintre sărbători |
| B1 | Thu 7 Jan 2027, 09:00 | Prima sesiune e marți, 2 februarie |
| B2 | Tue 12 Jan, 09:00 | Ce poate construi un [meserie] în 5 săptămâni (one subject per profession) |
| B3 | Fri 15 Jan, 09:00 | Ce facem în cele cinci săptămâni |
| B4 | Wed 20 Jan, 09:00 | Întrebări de pus înainte să te înscrii, cu răspunsuri scurte |
| B5 | Mon 25 Jan, 09:00, only if ≤ 8 seats and true | Mai sunt {{locuri_ramase}} locuri în grupa din februarie |
| B5-alt | Mon 25 Jan, 09:00, otherwise | Cum arată prima sesiune, marți, 2 februarie |
| B6 | Thu 28 Jan, 09:00 | Înscrierile se închid duminică seara |
| B7 | Sun 31 Jan, 09:00 | Ultima zi de înscriere |
| B7b | Sun 31 Jan, 19:00, optional, to non-openers or non-clickers of B7 | Înscrierile se închid azi, la 23:59 |
| B8 | Mon 1 Feb, 10:00 | Înscrierile s-au închis. Ce urmează |
| C1 | 1 h after checkout started without payment | Ți-a rămas înscrierea neterminată |
| C2 | 24 h after | Te pot ajuta cu ceva înainte să te hotărăști? |
| C3 | 72 h after, or Sat 30 Jan 20:00, whichever comes first | Locul tău nu e încă rezervat |
| P1 | Immediately after a pro forma request (bank transfer) | Proforma pentru AI la lucru și datele de plată |
| P2 | 09:00 on the last day of the hold | Azi expiră rezervarea locului tău |
| D1 | Immediately after payment | Bine ai venit în grupa din februarie |
| D2 | Mon 25 Jan 09:00 (later buyers: 1 h after D1) | Pregătim totul pentru prima sesiune |
| D3 | Mon 1 Feb, 10:00 | Mâine la 19:00 începem |
| D4 | Wed 10 Feb, 10:00 (after session 3) | Ce ți-a folosit până acum? |
| D-rate | 3 days before instalment 2 (the last one) | A doua și ultima rată, pe {{data_rata_2}} |

# What to configure in the email tool

**Contact fields**

- `prenume` (fallback: none; write "Salut," without the name)
- `meserie`: avocat, contabil, marketing, antreprenor, hr, vanzari, manager, consultant, achizitii, financiar, imobiliare, profesor, altceva. Plus `meserie_text` for what an "altceva" visitor typed. `{{meserie}}` in the A0 subject shows "avocat", "contabil", "marketing", "antreprenor", "HR" (for hr), "vânzări" (for vanzari), "manager", "consultant", "achiziții" (for achizitii), "analist financiar" (for financiar) "agent imobiliar" (for imobiliare) or "profesor"; altceva has its own subject ("munca de birou", matching the plan title). `meserie_text` appears only in the altceva block of A0, as typed, never lowercased.
- `marketing` (true / false), from the dialog tick or the later opt-in on plan.html, stored with the consent text version, the source (lab / price / closing / plan) and the timestamp
- Optional, from the plan-page questions: `platitor` (eu / firma), `ore_saptamana`, `foloseste_ai`
- Buyers: `plan` (integral / rate), `nume_firma`, `data_rata_2` (payment date + 1 month, capped at the last day of that month, exactly as the checkout shows it; the Stripe schedule uses the same date), `prezenta_sesiuni`, `data_limita_retragere` (payment date + 14 days), `cerere_incepere` (true / false, the checkout's express request to start early)
- Pro forma: `numar_proforma`, `suma_proforma`, `referinta_plata`, `data_expirare_rezervare`
- Global values: `locuri_ramase` (from the payment system, real paid seats only), `data_verificare`, `luna_grupa_urmatoare`, `iban`, `banca`, `email_contact`

**Merge links**

- `{{link_plan}}` = `plan.html?p={{meserie}}`
- `{{link_programa}}` = `index.html?pentru={{meserie}}#program`, the syllabus on the landing page. Used in A2–A6, B1, B2 and B3.
- `{{link_inscriere}}` = `inscriere.html`, carrying the email tool's contact token so the server can prefill the checkout (never the raw email in the URL). Used in A7, B4, B5, B5-alt, B6, B7, B7b, C1–C3, P1 and P2. In C1–C3 it reopens the checkout with the saved details.
- `{{link_firma}}`: the company pack
- `{{link_apel}}`: the 15-minute booking page
- New tags for D emails: `{{link_pregatire}}` (onboarding page with the calendar, video guide, group, recordings), `{{link_zoom}}`, `{{link_plata_rata}}`

**Tags**

- `lead`
- `meserie_*`
- `optin_fereastra` (opted in 7–31 Jan)
- `optin_dupa_inchidere`
- `checkout_inceput`
- `proforma_trimisa` (pro forma sent, hold running)
- `proforma_expirata`
- `a_programat_apel`
- `a_cumparat`
- `plan_rate`
- `plata_firma`
- `verificare_ok`
- `grupa_feb_2027`
- `lista_grupa_urmatoare` (non-buyers after close)

**Segments**

- Leads not bought: `lead` and `marketing = true` and not `a_cumparat` and not `proforma_trimisa`, evaluated at send time. Every A1–A8, H1 and B email uses this segment.
- Window opt-ins: `optin_fereastra`
- Company payers: `platitor = firma` or `plata_firma`
- Lawyers and accountants: `meserie` is avocat or contabil (for A5 in the compressed sequence and the first question in B4)
- Abandoners: `checkout_inceput` and not `a_cumparat` and not `proforma_trimisa`
- Pro forma pending: `proforma_trimisa` and not `a_cumparat`
- Instalment buyers: `plan_rate`
- Not yet verified: `a_cumparat` and not `verificare_ok`

**Triggers and automations**

1. **Plan dialog submitted** (lab, price section or closing section). Send A0 to everyone. Continue with A1–A8 only if `marketing = true`, choosing the full or compressed version by date (normal before 7 Jan; compressed 7–31 Jan; A0–A6 only after 31 Jan). A later opt-in on plan.html starts A1 the next day.
2. **Holiday pause.** Hold A1–A8 from 23 December to 3 January and resume on 4 January with each lead's next email. Send H1 on Tuesday 29 December, 10:00, to Leads not bought who signed up before 23 December.
3. **Fixed dates.** Send B1–B8 on their calendar dates to "Leads not bought". B5 or B5-alt is chosen by hand on the day.
4. **Checkout started (email captured) with no payment for 1 hour and no pro forma requested.** Start C. Stop at payment, at a pro forma request, or at enrollment close.
5. **Pro forma requested** (checkout with bank transfer, or a single seat from firma.html). Tag `proforma_trimisa`, send P1, pause A, B and C, and schedule P2. When the transfer is matched, tag `a_cumparat` and send D1. When the hold lapses, remove the tag, add `proforma_expirata`, free the seat and resume A and B if `marketing = true`.
6. **Payment webhook (card).** Tag `a_cumparat`, stop A, B, C and P, start D1, and schedule D-rate for instalment plans.
7. **Instalment date.** Send D-rate 3 days before the second (last) instalment. Write a separate failed-payment email; it is not covered here.
8. **Withdrawal (within 14 days) processed.** Remove `a_cumparat`, stop D and D-rate. Add `lista_grupa_urmatoare` only if `marketing = true`.
9. **Enrollment close (31 Jan, 23:59).** Pause A7, A8 and C. No hold runs past this moment, so no P2 is due after it. Add `lista_grupa_urmatoare` to non-buyers with `marketing = true`.

**Global settings**

- At most one marketing email per contact per day. A0, C1, P and D emails are exempt.
- Send between 08:30 and 10:00 Romanian time, except B7b, H1 (10:00) and the emails that go immediately (A0, C1, P1, D1).
- Plain-text template.
- SPF, DKIM and DMARC on the sending domain.
- Marketing consent recorded at opt-in (GDPR).
- Unsubscribe link and company details in the footer.
- Judge results by clicks and replies, not opens.
- H1 covers the December gap. Optional, not written here: one short weekly tip per profession for leads who finish A8 well before 23 December.
