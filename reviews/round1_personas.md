# Round 1: persona panel (phone, from a Facebook ad)

Material reviewed: `shots/review1/phone_index_00..04`, `lab_phone_<job>_0..2`, `phone_plan_*`, `phone_inscriere_*`, `phone_confirmare_*`, `phone_firma_*`, plus the text in `index.html`, `demos.js`, `plan.html`, `inscriere.html`, `confirmare.html`, `firma.html`.

Dates were checked and are correct: 2 Feb 2027 is a Tuesday, 31 Jan is a Sunday, the 6th session is Thu 18 Feb, the 10th is Thu 4 Mar. The VAT in the checkout (519 lei at 21%) is correct.

| Persona | Leave email | Pay 2,990 lei |
|---|---|---|
| Mirela, accountant, Cluj | 6 | 3 |
| Andrei, lawyer, Bucharest | 5 | 3 (4 if the firm pays) |
| Ioana, marketing, Iași | 8 | 4 |
| Radu, furniture owner, Brașov | 6 | 4 |

**Overall panel score: 6/10.** The funnel is well built: the demo for your own job, a free plan, an honest refund, a pack for when the company pays. The site's weak points are trust (placeholders, no faces), client-data safety for the two regulated jobs, and one legal error in the lawyer demo.

---

## 1. Mirela, 47, accountant with her own office, Cluj

**What convinced her**
- The demo is about *her* work. "Pe celelalte le iau din SPV" and "facturile de la furnizorii din străinătate" show that whoever wrote it understands e-Factura. That is the moment she stops scrolling.
- The VAT example (19% → 21% from 1 Aug 2025) and the Declarația unică deadline (25 May) are correct, and she checked both in her head. It shows "AI-ul greșește", which is exactly her fear, now named for her.
- The bank reconciliation agent (Dedeman paid 90 lei more than invoiced, OMV missing from the statement) is real work she does every month.
- On the plan page, "Verifici tu: Fiecare cifră și data intrării în vigoare, în Monitorul Oficial" reads like a colleague wrote it.
- The 100% refund before session 6, plus the e-Factura invoice on the company page.

**What made her hesitate**
- **Who is selling this?** The footer says `[Firma SRL], CUI [ ]`. The first thing an accountant does is look the CUI up on ANAF or termene.ro. With placeholders she closes the tab. "Ștefan [Nume]" has no surname, and both founders are grey initials with no photos.
- **Client data.** The agent demo uploads a client's bank statement and invoices into an AI, and nothing on that screen says where the data goes. The FAQ says "Da, dacă respecți câteva reguli… lecția 4". That is a promise of an answer, not an answer. Her real fear is GDPR and a client's data ending up "on an American server".
- "Un singur preț, fără costuri ascunse" is followed four lines later by "Separat: abonamentul Claude Pro". She reads that as a contradiction, even though it is disclosed.
- 6 hours a week during closing season (the 25th of every month) is a lot. The schedule never mentions the 25th.
- She does not know Claude. She has heard of ChatGPT.

**What she would need to say yes**
- The legal entity, the surnames, real photos and LinkedIn links. Something she can verify.
- One concrete sentence on data: what you never paste in, which account type, and that the account is set so conversations are not used for training.
- The real total cost: course plus about 2 months of Claude Pro, roughly 3,200 lei.
- (Nice to have) An honest line on whether it counts for CECCAR continuing education. It almost certainly does not, and saying so up front earns trust.

**Wrong or naive in her content**
- `demos.js > contabil.lie`: "Pentru un PFA din România, cota standard de TVA este de 19%". Most PFAs are *not* VAT payers (the threshold is 395,000 lei since Sept 2025). An accountant reads this as an AI error that the site *didn't* mark, so the "we catch the mistakes" demo itself looks sloppy. Rewrite it so that VAT belongs to a company and the Declarația unică belongs to the PFA (see change #6).
- `contabil.ctx`: "bonurile de combustibil". The rules for fiscal receipts with a CUI vs e-Factura changed several times in 2024–2025. Have a practising accountant confirm that the phrasing is still current. If in doubt, use "extrasul de cont, deconturile și facturile de la furnizorii din străinătate".
- On phone, the agent table hides the "Plătit" column, so "Diferență de 90 de lei" appears without the two numbers. Put them in the status: "Plătit 2.430, factura 2.340".

---

## 2. Andrei, 38, lawyer at a Bucharest firm

**What convinced him**
- The "mistake" demo is legally correct and well chosen. The 3-year general limitation period (art. 2517 C.civ.) against France's 5 years, and the authentic-form requirement for selling land (art. 1244 C.civ.), are exactly what he has seen ChatGPT get wrong.
- The plan page gets the profession: "Calculul termenelor procedurale. Pe acesta îl faci tu, mereu" and "AI-ul poate inventa decizii care sună credibil". Those two lines make him think the authors talked to a lawyer.
- The small print is fair: refund before session 6 with a named date and 5 working days, rates priced openly at 3,000, VAT shown, proforma for the firm, a ready email for the managing partner.

**What made him hesitate**
- **The model answer in demo 1 may be wrong.** The "good" reply says the client can terminate "după primul an … cu un preaviz de 30 de zile" based only on the contract. If this is a residential lease, **art. 1825 C.civ.** lets the tenant end a fixed-term lease at any time with at least 60 days' notice, and any contrary clause is treated as unwritten. A lawyer spots this in five seconds, and it undermines the whole "context makes AI right" message. This is the single most damaging line on the site for him.
- **Professional secrecy.** Legea 51/1995 and the bar's statute, plus GDPR. A consumer Claude Pro account comes with no data processing agreement. The FAQ answer is too vague for him, and the plan contradicts its own rule: "Nu lipi … numere de dosar", yet task 4 says to give the AI "Citațiile și comunicările primite", which are full of names and case numbers.
- On phone, the agent result says "Două abateri", but the table shows only one. The Penalitate column is hidden on phone and the second flagged row (Radu, 3 chirii) is clipped at the bottom of the card (`lab_phone_avocat_2.png`). He reads small print, so this looks like a claim the screen doesn't back up.
- He can't verify the Adobe/Singularity claim. "Cel mai folosit agent AI intern de la Adobe" needs a LinkedIn link at least.
- The T&C and refund policy are placeholder links. He would click them.
- Rates: what happens to instalments 2 and 3 if he withdraws before session 6? Nothing on the site says.
- Tuesday and Thursday at 19:00 clash with late filings, so he would rely on recordings. The site handles this well ("Dacă lipsești, primești înregistrarea").

**What he would need to say yes**
- The art. 1825 problem fixed.
- A precise data paragraph that names a DPA, anonymisation, and which plan to use for client documents.
- Verifiable founders.
- Refund terms that cover instalments.
- An invoice to the firm (already there).

**Wrong or naive in his content**
- `avocat.ctx`: the residential-lease issue above. The simplest fix is to make it a commercial lease (an office or shop space), where art. 1825 does not apply.
- `plan.html > avocat` task 2, "Rezumatul unui dosar lung: Documentele dosarului, cu numele înlocuite". Anonymising a 300-page file by hand is not realistic. Narrow it to the key documents.
- `plan.html > avocat` task 4 contradicts the rule box (names and case numbers).
- Index says "adeverință de participare" and the company page says "certificat de participare". Pick one. It is also not INPPA-accredited continuing education; he won't expect it to be, but don't imply it.

---

## 3. Ioana, 31, marketing specialist at an agency, Iași

**What convinced her**
- The demo is quick and on-topic. The LinkedIn post before and after context is something she can show her boss.
- The marketing "mistake" demo is good: "Sursa nu înseamnă licență" is a real agency risk, and the made-up statistic is the AI failure she has run into herself.
- The curriculum goes further than she expected: agents, recipes, tasks that start on their own, a small app. That is the "next level" she is looking for.
- The free plan with a copyable prompt. She would leave her email for that alone, and the plan's "10 variante de titlu … în același ton" is immediately usable.
- Instalments.

**What made her hesitate**
- "Ai încercat deja ChatGPT, dar nu prea știi cum să-l folosești la muncă" reads as *not for her*: she uses it every day. The first screen makes the course look like a beginners' course. Only the curriculum, three scrolls down, says otherwise.
- **Price.** In her head a Udemy course costs about 60 lei, and the Romanian AI-for-marketing courses she has seen on Facebook cost a few hundred to about 1,500 lei. 2,990 lei is close to a month's net salary. The page never explains *what makes this cost 2,990*: 15 hours live, 10 assignments corrected by a person, a group of 20.
- "Claude, nu ChatGPT". She has months of custom GPTs and chat history in ChatGPT. The FAQ answer is fine ("Principiile … se aplică și în ChatGPT"), but it is hidden in an accordion.
- The 1:1 bonus (if it stays) is the kind of thing that tips her. Keep it.

**What she would need to say yes**
- A clear signal in the first two screens that it is also for daily users.
- A value breakdown next to the price.
- (Ideally) Her agency paying, which the company pack already handles.

**Wrong or naive in her content**
- `marketing.agent`: "Video Reels: Buget epuizat, zero clienți". A marketer would say Reels are often an awareness campaign and shouldn't be judged on cost per client. Better: "Zero clienți: e campanie de vizibilitate?" or swap it for a conversion campaign such as "Lead ads".
- `marketing.ctx`: "Scrie „DEMO” în comentarii" is comment-bait, which LinkedIn tends to down-rank. Minor; "Programează un demo: link în primul comentariu" is safer.
- Otherwise accurate. The point that fewer than half of Romanians are on Instagram holds.

---

## 4. Radu, 52, owns a 15-person furniture company, Brașov

**What convinced him**
- "Nu trebuie să fii din IT" in the hero, and "Nu, dacă: vrei să te apuci de programare".
- The context demo (a late order, a polite reply signed "Ana, de la Atelier Lemn") is his world, and he likes the 15% code idea.
- 120 × 45 = 5,400 is something he can check in his head. Seeing the AI get simple maths wrong builds trust in the teachers more than any claim would.
- On the company page, "Codul fiscal o tratează de regulă ca deductibilă": his own company can pay, and the email to the boss is ready.
- Ștefan "a pus pe picioare … o firmă în care AI-ul face o bună parte din muncă … într-o afacere mică". That is his situation.

**What made him hesitate**
- **The demo isn't his pain.** He said emails and *offers*. The agent demo checks stock for e-shop orders (#1041, Masă stejar). A 15-person furniture maker mostly does custom work from inquiries. The plan page has "Oferte adaptate fiecărui client", but he only sees it after leaving his email.
- "Instalezi Claude", "o automatizare între două aplicații", "o aplicație pe care doar o descrii". These sound technical, and he worries he'll be the slowest in the group.
- Should he attend himself, or send his office manager? Can two people from the same company come at a lower price? The company page allows 1–5 seats but has no team price.
- Six hours a week for an owner is a lot. He would want to know that the assignment can be his own real backlog of offers.

**What he would need to say yes**
- An offers or quotes demo.
- A line saying "dacă te blochezi la instalare, te ajutăm 1:1".
- A team option.
- The net cost to his company (VAT recovered).

**Wrong or naive in his content**
- `antreprenor.lie` returns: "14 zile" is correct for online B2C sales (OUG 34/2014). But for a furniture maker, the key exception is that **products made to the customer's specifications or measurements have no 14-day withdrawal right** (art. 16 lit. c). Leaving it out reads as naive to him; adding it would impress him.
- `antreprenor.agent` is e-commerce, not custom furniture (see change #5).

---

## Ranked changes

Severity: **Blocker** = needed to reach 9/10 · **Important** · **Nit**. Swaps are preferred over additions so every landing section still fits one phone screen.

### Blockers

**1. Trust: placeholders and faces.** Pages: index (hero, founders, footer), all footers, inscriere.
- Fill in `Ștefan [Nume]`, `[Firma SRL]`, CUI, Reg. Com., address, `salut@[domeniu].ro`, `07xx…` and `[procesator]`.
- Swap the grey initials for real photos, in the hero mini-cards and in "Cu cine înveți". This is a swap, not an addition.
- Make each founder's name a LinkedIn link.
- Make the Termeni and Politica de rambursare links point to real pages.

**2. Client data, said precisely.** Pages: index FAQ #1, agent demo footnote, plan rule box.
- Replace the FAQ answer with:
  > „Da, cu trei reguli. 1) Nu lipești nume, CNP-uri, adrese sau numere de dosar: le înlocuiești cu [Client A]. 2) Setezi contul ca să nu fie folosit la antrenarea modelelor; îți arătăm unde, în prima săptămână. 3) Pentru documente cu date personale ale clienților folosești un cont de firmă (Claude Team), care vine cu contract de prelucrare a datelor (DPA). Lecția 4 e despre asta.”
- Swap the agent demo's caption line (`verificare_*.xlsx`) for:
  > „Exemplu cu date inventate. La curs vezi ce poți trimite și ce nu.”

**3. Lawyer demo: art. 1825 C.civ.** Page: `demos.js > avocat.ctx`.
- Make it a commercial lease so the model answer is correct:
  - ask: „Răspunde-i clientului: poate renunța la contractul de închiriere pentru spațiul firmei?”
  - b[0]: „În general, un contract de închiriere poate înceta înainte de termen în anumite condiții, în funcție de ce au convenit părțile.”
  - b[1]: „Conform art. 7 din contractul pentru spațiul din str. Lipscani, după primul an îl puteți denunța fără penalități, cu un preaviz de 30 de zile. Primul an s-a încheiat pe 1 martie.”

### Important

**4. Pricing: remove the "costuri ascunse" contradiction and show net cost.** Page: index pricing card (swap, no new lines).
- Headline „Un singur preț, fără costuri ascunse.” → **„Tot ce plătești, pe față.”**
- Bullet „Factură pe tine sau pe firmă” → **„Factură pe firmă: dacă firma e plătitoare de TVA, își deduce cei 519 lei.”**
- Footnote „Separat: abonamentul Claude Pro, cam 100 de lei pe lună, cât durează cursul.” → **„Separat: Claude Pro, cam 100 de lei pe lună, adică cam 200 de lei pe toată durata cursului.”**

**5. Antreprenor agent demo: offers, not e-shop orders.** Page: `demos.js > antreprenor.agent`.
- title: „Opt cereri de ofertă, lista de prețuri și ofertele gata de trimis.”
- steps: `['Citește cererile', 'Caută prețurile', 'Scrie ofertele', 'Marchează problemele']`
- noun: `'cereri citite'` · caption: `'oferte_saptamana.xlsx'`
- head: `['Client', 'Produs', 'Total', 'Stare']` · okLabel: `'Ofertă gata'`
- rows:
  - `['Pensiunea Bran', 'Mese stejar ×6', '14.400 lei', 'ok']`
  - `['Cabinet Ionescu', 'Bibliotecă', '6.200 lei', 'ok']`
  - `['Familia Stan', 'Bucătărie', '—', 'Lipsesc dimensiunile']`
  - `['Hotel Aro', 'Paturi ×12', '31.800 lei', 'ok']`
  - `['Cafe Tâmpa', 'Bănci 1,8 m', '5.400 lei', 'ok']`
  - `['Grădinița Soare', 'Rafturi ×10', '7.900 lei', 'Termen cerut: 2 săpt. Noi: 6']`
  - `['Mihai D.', 'Masă extensibilă', '3.900 lei', 'ok']`
  - `['Birou Lex', 'Mobilier recepție', '9.600 lei', 'ok']`
- sum: „Celelalte 6 oferte: gata de trimis”
- result: `['Două cereri de lămurit', ', găsite în 40 de secunde. Celelalte șase oferte așteaptă doar să le citești și să apeși trimite.']`

**6. Accountant mistake demo: make the AI's paragraph plausible.** Page: `demos.js > contabil.lie.parts`.
- Replace with:
  > `['Pentru o firmă plătitoare de TVA din România, ', {bad:'cota standard de TVA este de 19%', why:0}, '. Un PFA depune Declarația unică o dată pe an, online, prin SPV. ', {bad:'Termenul-limită este 15 martie', why:1}, ', iar dacă întârzii, riști amenzi și penalități.']`

**7. Agent tables must hold up on phone.** Pages: the lab, all jobs.
- Fix the track height, so the lawyer table isn't clipped after the first flagged row.
- Because col3 hides on phone, write the hidden value into the status text:
  - avocat: „Penalitate: 3 chirii (model: 1)”, „Preaviz: 90 de zile (model: 30)”
  - contabil: „Plătit 2.430, factura 2.340”
  - marketing: „Cost/client: 64 lei (media: 18)”

**8. First screen also speaks to daily ChatGPT users.** Page: index "E pentru tine?" (swap one bullet).
- „Ai încercat deja ChatGPT, dar nu prea știi cum să-l folosești la muncă” → **„Folosești ChatGPT, dar doar ca pe un chat: întrebi, copiezi, lipești”**.
- This covers both Mirela (tried it twice) and Ioana (daily user).

**9. Lawyer plan contradicts the data rule.** Page: `plan.html > avocat`.
- Task 2 "Îi dai" → „Actele-cheie ale dosarului (cererea, întâmpinarea, o hotărâre), cu numele înlocuite.”
- Task 4 "Îi dai" → „Citațiile și comunicările primite, cu numele părților și numărul dosarului acoperite.”

**10. Furniture-relevant exception on returns.** Page: `demos.js > antreprenor.lie.why[1]`.
- Append: „Excepție: produsele făcute după măsurile clientului nu pot fi returnate așa.”

**11. Refund with instalments.** Pages: inscriere refund line (`funnel.js COHORT.refund`), FAQ #6.
- Append: „Dacă plătești în rate și renunți, nu mai plătești ratele rămase.”

### Nits

**12. Pick one word.** "Adeverință" (index FAQ) vs "certificat" (firma). Use **certificat de participare** everywhere.

**13. Team option.** firma.html, "Câte locuri".
- If the owners agree, add „Al doilea coleg din aceeași firmă: [preț]”, or at least „Pentru 2–5 colegi, scrie-ne pentru un preț de grupă.”

**14. Marketing agent row.** „Video Reels: Buget epuizat, zero clienți” → „Lead ads: Buget epuizat, zero clienți”. Reels are usually judged on reach.

**15. LinkedIn CTA in the marketing context demo.**
- d[1]: „Vrei o lună gratuită? Scrie „DEMO” în comentarii.” → „Vrei o lună gratuită? Linkul e în primul comentariu.”

**16. Accountant context demo.** Have a practising accountant confirm „bonurile de combustibil” against the current e-Factura and fiscal-receipt rules. If unsure, use „deconturile”.

**17. Closing season.** Optional, in the week view or FAQ #3: „Temele le faci când îți convine; dacă ai o săptămână plină (de exemplu, pe 25), o recuperezi în weekend.”

**18. Accreditation.** If asked, be clear that the course does not count toward CECCAR or INPPA continuing-education hours. Not needed on the landing page.

**19. Touch vs mouse copy.** The phone screenshots show the mouse copy („Treci cu mouse-ul…”) because they were captured without touch emulation. The code switches the text correctly (`.on-touch`/`.on-mouse`). Do a quick check on a real phone.
