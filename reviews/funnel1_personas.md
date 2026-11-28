# Funnel review 1: persona panel

Four target customers walk the funnel on a phone after a cold Facebook ad: lab button → dialog → `plan.html?p=<job>&nou=1` → emails A0–A3 → checkout or `firma.html`.

Sources: `funnel/plans/{contabil,avocat,marketing,antreprenor}.json`, `plan.html` (rendering + JS), `shots/funnel2/phone_plan_*`, `dlg_*`, `phone_inscriere_*`, `phone_firma_*`, `firma.html`, `funnel/emails.md` A0–A4.

## Panel score: **7 / 10**

The plans themselves are the best part of the funnel. They are specific and mostly correct, and they pass the "these people know my job" test for the lawyer and the accountant. Three things pull the score down:
- The **A0 email undercuts the plan**: it hands every profession a second, weaker prompt and says "începe cu asta".
- **Time-bound copy** ("Închiderea lui noiembrie vine săptămâna viitoare") will be wrong for almost everyone the January ads bring in.
- **The path for "my company pays"** is hidden unless the lead answers the optional questions. Once found, it is generic ("șef", "HR").

| Persona | Plan useful to me | Would try a prompt today | Would buy now | Would my company pay |
|---|---|---|---|---|
| Mirela, 47, contabilă, cabinet propriu, Cluj | 8 | 7 | 3 | 6 |
| Andrei, 38, avocat, București | 8 | 8 | 4 | 6 |
| Ioana, 31, marketing, ChatGPT zilnic | 7 | 8 | 4 | 6 |
| Radu, 52, firmă de mobilă, Brașov | 7 | 5 | 4 | 7 |
| **Average** | **7.5** | **7.0** | **3.75** | **6.25** |

"Buy now" is low for all four, and that is normal for cold traffic two months before the start. The real test is whether the funnel moves them from 4 to 6–7 by the launch window. Today the emails are the weakest link for that, not the plans.

---

## 1. Mirela, contabilă, 47, Cluj (sceptică)

**Walk.** She reaches the lab, taps "Primește gratuit planul pentru contabil", and the dialog is clean: she fills in two fields and skips the phone. "Planul îl primești oricum" removes her fear of being locked into marketing. The plan opens with "Gata, Mirela." She reads the first card.

**Convincing**
- Task 5 (raportul din balanță) is the moment she stops being sceptical. The prompt asks for "rulajele claselor 7 și 6, nu din soldul final, pentru că le închid lunar în 121", which only someone who has done closings would write. The obligations accounts (4423, 431, 436, 444, 441) are right.
- Task 2 separates "furnizorii externi care nu emit prin e-Factura", bank fees, salaries and transfers between own accounts. That is exactly where a reconciliation breaks.
- Task 3 has her check "termenul și data comunicării… în Codul de procedură fiscală" instead of trusting the AI on deadlines. That is correct and reassuring.
- The `saves` figures are modest ("cam 30–45 de minute"), and she believes them because they are small.
- A2 (contabil): TVA 21% since 1 August 2025 and the Declarația unică on 25 May are both correct. She trusts the senders more after reading it.

**Weak, generic or wrong**
- **"Închiderea lui noiembrie vine săptămâna viitoare."** Ads run until 31 January, so in January this sentence is simply false, and the example rows say "extrasul de cont pe noiembrie". For a sceptical accountant, a wrong date in the first card is enough to close the tab.
- **A0 gives her a different prompt from the plan.** It asks for "Scrie-i un mesaj scurt și prietenos, la «tu»". She writes to company administrators with "dumneavoastră". It is also a weaker version of the plan's own task 1. Two "start here" prompts from the same people read as careless.
- **Where is RO e-TVA?** The newest and most painful thing in her month is explaining the differences between her D300 and the pre-filled RO e-TVA return. D112 and payroll questions are missing too. Five tasks can't cover everything, but the most current pain should be there.
- **Firma page arithmetic:** "1.645 de lei + TVA (1.990 de lei cu TVA)". 1.645 × 1,21 = 1.990,45. She notices within a second and wonders what else is rounded.
- **Timing objection nobody answers.** February–March is the annual closing and the annual returns. Nothing in A0–A4 says "știm că e închiderea anului". A4 has an honest "if you have under 4 hours" block, but no profession-specific one.
- **"La curs: lecția 6"** means nothing to her. She doesn't know what lesson 6 is.
- **Anonymising 100 bank lines** ("fără IBAN-uri și nume de persoane") by hand is itself 20 minutes. The plan doesn't admit this, and she thinks: "deci tot eu muncesc".
- **Accreditation:** she will ask whether it counts toward CECCAR continuing-education hours. The funnel doesn't say.

**Checkout / firma.** She would pay through her own firm. The CUI flow and e-Factura delivery are good. If the firm pays Claude Pro, the invoice comes from a foreign supplier (reverse charge). She knows this, and a non-accountant buyer won't.

> "Planul e scris de cineva care a închis luni. Dar dacă în ianuarie îmi spune că vine închiderea lui noiembrie, mă întreb cine verifică restul."

---

## 2. Andrei, avocat, 38, București (firma ar putea plăti)

**Walk.** He signs up from the lab, gets the avocat plan, and copies the "today" prompt in the evening after a hearing. It works on the first try.

**Convincing**
- Task 1's pain line, "rescrii seara de trei ori un e-mail ca să nu sune a încheiere de ședință", is his life.
- Task 5 (cercetare fără practică inventată) names his real fear: invented ICCJ decisions. The prompt forbids citing decisions, sends him to ReJust and scj.ro, and asks for RIL / HP checks. This is the single most trust-building task in all four plans.
- The legal references are right: art. 1203 Cod civil for unusual standard clauses, art. 1522 for putting a debtor in default, art. 1014 and following CPC for the payment order. In A2, the 3-year general limitation period (art. 2517) versus 5 years in France, and the authentic form for land sales (art. 1244), are both correct.
- The rule names secrecy: "Secretul profesional rămâne obligația ta și în fața unui chat."

**Weak, generic or wrong**
- **Anonymising a whole file is the real cost.** Task 2 (dosar preluat) and task 3 (contract) both say "anonimizate". For 150 pages that takes longer than the chronology. The plan should say so honestly and use it as the bridge to lesson 4, which is the course's actual answer.
- **The safety rule leaves out the first setting a lawyer needs:** turning off training on his conversations in ChatGPT or Claude. The firma page lists it as course content, so the plan can give one line of it for free.
- **A3 (avocat) uses surnames:** "la Stan… la Radu". The emails teach "Client A / Partea B", then the example uses names. He notices.
- **Task 4:** he would want a pointer that the notice can serve as the *somație* for a payment order only if it meets art. 1015 CPC. Today the check says only "pentru somație, art. 1014 și urm.".
- **No path to "firma plătește" on the plan page.** The bridge offers only "Rezervă-ți locul" and "Vezi programa". The firma link appears only if he answers the optional question "Cine ar plăti?" with "Firma", and that block shows only on `&nou=1`. If he comes back from the email link, he never sees it.
- **firma.html is written for an employee with a boss and HR.** In a law firm the person is "partenerul coordonator", and the argument that wins is secrecy and risk, not "automatizări pe care le pot folosi și colegii". The pro forma form says "CUI-ul firmei / Denumirea firmei", but an SCA or a cabinet individual has a CIF and isn't a "firmă" in his vocabulary.
- **"Pentru echipe 2–5 colegi: preț special, stabilit împreună"** gives him nothing to bring to the partners' meeting. He needs a number.

> "Planul ăsta l-a scris cineva care a stat în sală. Dar ca să-l conving pe partener îmi trebuie un e-mail despre secretul profesional, nu despre «automatizări», și un preț pentru trei oameni."

---

## 3. Ioana, marketing, 31 (ChatGPT zilnic, alergică la sfaturi generice)

**Walk.** She signs up out of professional curiosity, expecting to be disappointed. The plan surprises her. Then A0 arrives and disappoints her.

**Convincing**
- The today prompt breaks the CPA change down into CPM, CTR and conversion rate, "cu calculul arătat", and keeps "Ce arată datele" separate from "Ipoteze de verificat". That is how a senior performance marketer thinks. She hadn't structured her own prompt that way.
- Task 2 notes that negative keywords don't cover close variants. That is correct and rarely known by generalists.
- Task 3 runs one variable per test, with a decision metric and the 3-second view rate.
- Task 4 says "numără, nu estima" and "Ctrl+F pe citate". She has been burned by invented review quotes, so this lands.
- The check on task 1 asks whether Ads Manager and GA4 count the same conversion with the same attribution. Credible.

**Weak, generic or wrong**
- **A0's marketing prompt is the generic advice she is allergic to:** "Scrie trei variante de postare de LinkedIn, fiecare cu altă primă frază." It came the same minute as a plan about CPA decomposition, and it is the first email she reads. She marks the sender as "another AI course" and may unsubscribe before A1.
- **A1 explains context to someone who has used ChatGPT daily for two years.** The "three things" list is basic for her. The funnel collects `folosit = zilnic` and then doesn't use it.
- **A2 (marketing) examples are junior:** Google photos with a source credit, and an invented "87% dintre români" statistic. She wants an error that would actually hurt *her*, such as blended ROAS computed as an average of per-campaign ROAS.
- **The plan assumes she works in performance marketing.** The promise says "săptămâna ta de performance". If she does content, social, CRM or B2B, three of the five tasks don't apply, and there is no hint of what she gets instead.
- **The rule overstates safety:** "Exporturile agregate din Ads Manager, Google Ads și GA4 sunt în regulă." Many agency contracts and NDAs forbid putting client data into third-party tools. She would phrase it as conditional.
- **Paste-only prompts are her ceiling, not her floor.** The reason she'd pay is agents, skills or recipes, and scheduled reports. The bridge sentence ("de la texte copiate în chat la agenți… și la sarcini care pornesc singure") is the right hook, but it is one line at the bottom.

> "Planul e mai bun decât jumătate din ce văd pe LinkedIn. Apoi primul e-mail mă pune să scriu trei postări de LinkedIn. Hotărâți-vă cui vorbiți."

---

## 4. Radu, mobilă, 52, Brașov (non-tehnic)

**Walk.** He taps the chip "Antreprenor" because none says "am o firmă". He gets the plan. He copies the today prompt on his phone, then gets stuck: does he have ChatGPT? Which app? What does he do with the grey brackets?

**Convincing**
- The today prompt's own example is "[ce vinzi: mobilier la comandă / servicii / echipamente]". He feels spoken to, and "Folosește «dumneavoastră»" matches how he talks to customers.
- "Ofertele care au tăcut — sunt bani aproape câștigați" is the right first task for an owner: money, today.
- Task 4 (the procedure from what only he knows) is the pain of every 52-year-old owner: "te sună toți, inclusiv în concediu".
- "Din exporturi șterge coloanele, nu le ascunde: Excel le copiază oricum" is a practical warning, and he wouldn't have known it.
- The "Vorbește 15 minute cu Ștefan sau Mihai" card is the step he would actually take. He won't buy before talking to a human.

**Weak, generic or wrong**
- **No first-time help.** "Copiază textul, lipește-l în Claude, ChatGPT sau Gemini și completează ce e marcat" assumes he has an account, knows the app, and knows to delete the brackets. On a phone, switching apps and editing 4 placeholders inside 150 words is the hardest step of the whole funnel for him.
- **Task 5 assumes he can export from SmartBill or Oblio.** At his age and role, his accountant usually does that.
- **A2 (antreprenor) states the 14-day return right without the exception that matters to him.** Furniture made to the customer's measurements is excluded from withdrawal (OUG 34/2014, art. 16). He knows this from experience, and it would show the senders know his trade.
- **A0 (antreprenor) asks him to write to customers "la «tu»".** His customers are 35–65 and buy kitchens; he uses "dumneavoastră", like the plan does.
- **"Munca de antreprenor"** is not how he describes himself.

> "Prima sarcină aș face-o, dar n-am ChatGPT pe telefon și nu știu ce fac cu parantezele. Dacă mă sună cineva 15 minute, poate."

---

## Ranked changes

Severity: **blocker** (keeps the funnel from a 9), **important**, **nit**.

### 1. Blocker: the A0 email must point to the plan's "today" task, not offer a second prompt
**Where:** `funnel/emails.md`, A0, the five `[DACĂ meserie = …]` blocks.
**Fix:** Delete the inline prompts (the LinkedIn post, the "la «tu»" client message, the "la «tu»" complaint reply). Replace each with the plan's `today.title` and `today.why`, plus one line telling them to copy it from the plan. Then the plan and the email say the same thing and the expert prompt reaches everyone.

```text
[DACĂ meserie = contabil]
Dacă ai timp pentru una singură azi, începe cu prima din plan: mesajele pentru documentele lipsă. Lipești un tabel cu ce îți lipsește de la fiecare client și primești câte un mesaj de cel mult 80 de cuvinte, gata de trimis. Textul pentru AI e în plan, gata de copiat.
[/DACĂ]

[DACĂ meserie = marketing]
Dacă ai timp pentru una singură azi, începe cu prima din plan: de ce s-a mișcat CPA-ul. Lipești exportul pe două perioade și primești variația descompusă în CPM, CTR și rata de conversie, cu calculul arătat, separat de ipoteze. Textul pentru AI e în plan.
[/DACĂ]

[DACĂ meserie = avocat]
Dacă ai timp pentru una singură azi, începe cu prima din plan: e-mailul către client după termen. Lipești notițele de la termen, cu părțile notate Client A și Partea B, și primești un e-mail de cel mult 180 de cuvinte, plus lista lucrurilor pe care AI-ul nu le-a înțeles sigur.
[/DACĂ]

[DACĂ meserie = antreprenor]
Dacă ai timp pentru una singură azi, începe cu prima din plan: ofertele care au tăcut. Lipești lista ofertelor fără răspuns și primești ordinea în care îi suni și câte un mesaj scurt, la «dumneavoastră». Sunt bani aproape câștigați.
[/DACĂ]
```

### 2. Blocker: remove "noiembrie" from the contabil plan
**Where:** `funnel/plans/contabil.json`: `today.why`, both copies of the task 1 prompt, and the task 1 `give` example rows.
**Fix:**
- `today.why`: **"Închiderea de lună vine oricum. În 10 minute ai mesajele pentru toți clienții care încă nu ți-au trimis actele."**
- Prompt rows: `[Client A | extrasul de cont pe [luna], facturile Google Ads]` / `[Client B | pontajul pe [luna], decontul de deplasare]`

Also scan all five JSONs for any other month or "săptămâna viitoare" claims. Only contabil has one today.

### 3. Important: A1–A3 must not assume the reader ran the demos
**Where:** `emails.md`: A0 "Mai devreme ai încercat cele trei exemple de pe site"; A1 "i-ai cerut AI-ului"; A2 and A3 "În al doilea / al treilea exemplu de pe site".
**Why:** Leads from "Nu ești gata?" in the price and closing sections never ran a demo. For them, "i-ai cerut" reads as a bad mail-merge.
**Fix:**
- A0: **"Ți-am pregătit planul promis:"** (drop the demo sentence).
- A1: **"Pe site, în primul exemplu, AI-ului i se cere un răspuns pentru un client care… Prima variantă suna așa:"** and **"Apoi primește contractul clientului…"**. Change every "i-ai cerut / i-ai dat / i-ai spus" the same way.
- A2: **"Pe site, în al doilea exemplu, AI-ul scrie un paragraf care arată impecabil. Are două greșeli."**

### 4. Important: show the "firma plătește" path on the plan page for everyone
**Where:** `plan.html`, `.bridge .cluster` (after "Vezi programa").
**Fix:** Add a text link below the buttons, visible always and not only after the optional questions:
**"Plătește firma? Ți-am scris e-mailul pentru șef, cu prețul și factura. →"** (links to `firma.html`)

### 5. Important: admit the cost of anonymising, and give the free setting
**Where:** `avocat.json` and `contabil.json` `rule`; the `give` text of avocat tasks 2–3 and contabil task 2.
**Fix:**
- Avocat rule: **"Nu lipi în chat nimic din care se poate identifica clientul: nume, CNP, CUI, IBAN, număr de dosar, adrese. Scrie Client A și Partea B. Înainte de prima folosire, oprește din setări folosirea conversațiilor pentru antrenare. Secretul profesional rămâne obligația ta și în fața unui chat."**
- Add one sentence under the rule for avocat and contabil: **"La un dosar întreg sau la un extras de sute de linii, anonimizarea de mână durează aproape cât treaba. La curs, în lecția 4, vedem ce poți lucra în siguranță direct pe fișiere și ce nu."** This turns the weakness into the most honest bridge to the course.

### 6. Important: firma.html for the lawyer and the accountant
**Where:** `firma.html`: the email builder and the pro forma form.
**Fix:**
- Field label "Numele șefului" → **"Cui îi scrii (șef, partener, HR)"**.
- When `lead.prof === 'avocat'`, swap the second bullet for **"- reguli scrise despre ce putem da unui AI fără să încălcăm secretul profesional;"**. When it is `contabil`, swap it for **"- reguli scrise despre datele clienților (CNP, IBAN, salarii) și AI;"**.
- Form labels: **"CUI / CIF (firmă, cabinet, SCA, PFA)"** and **"Denumirea (firmă sau cabinet)"**.
- Team pricing: replace "preț special, stabilit împreună" with a number when the owner sets one, for example **"De la 3 colegi: [X] lei de persoană, cu TVA"**. A partner can't approve a "special price".

### 7. Important: the VAT arithmetic on firma.html
**Where:** `firma.html`, the cost table and the email template.
**Fix:** **"1.644,63 lei + TVA 21% (345,37 lei) = 1.990 lei"**. In the email to the boss: **"Costul e de 1.990 de lei cu TVA (1.644,63 lei fără TVA), cu factură pe firmă."**

### 8. Important: answer the accountant's season objection
**Where:** `emails.md`, A4: add a `[DACĂ meserie = contabil]` block.
**Fix:** **"Știm că februarie și martie înseamnă închiderea anului și declarațiile anuale. De aceea temele pornesc de la ce ai oricum pe masă în săptămâna aceea, nu de la exerciții în plus. Iar dacă o seară e imposibilă, înregistrarea rămâne 6 luni."**

### 9. Important: stop under-serving the marketer who uses AI daily
- **A2 (marketing) example:** replace the Google-photos example with **"A calculat ROAS-ul total ca media ROAS-urilor pe campanii: 3,1. Corect e venitul total împărțit la cheltuiala totală: 2,4. O campanie mică, cu ROAS 9, a tras media în sus."** Keep the invented "87%" study.
- **A1:** add `[DACĂ foloseste_ai = zilnic]`: **"Dacă folosești AI-ul zilnic, partea asta o știi. Sari la ultimul paragraf: diferența la curs nu e promptul, e că instrucțiunile tale devin rețete pe care le rulezi pe fișiere, fără să le mai lipești."**
- **marketing.json `promise`:** add an honest scope line, for example: **"Cinci sarcini din săptămâna ta de performance, de la raportul pentru client la landing page. Dacă lucrezi pe conținut sau social, sarcinile 4 și 5 ți se potrivesc direct."**
- **marketing.json `rule`:** **"Exporturile agregate din Ads Manager, Google Ads și GA4 sunt de obicei în regulă, dacă contractul cu clientul nu interzice instrumentele externe."**

### 10. Important: a first-time helper for the non-technical owner
**Where:** `plan.html`, `.today`, under "Copiază textul".
**Fix:** Add a small `<details>`: **"Prima dată? Deschide chatgpt.com sau aplicația ChatGPT, lipește textul, apoi înlocuiește ce e pe fond gri cu datele tale și șterge parantezele. Durează două minute."** Change the chip and option label "Antreprenor" to **"Am o firmă"**, keeping the value `antreprenor`.

### 11. Nit: show what each lesson is about in the plan
**Where:** `plan.html`, `.lesson-tag`.
**Fix:** **"La curs: lecția 6 · Sarcini care pornesc singure"**, using the lesson titles in `SPEC.md`.

### 12. Nit: "Programa e aici" links to the price section
**Where:** A2, A3 and A4 use `{{link_inscriere}}` (the landing price section) after "Programa completă e aici".
**Fix:** Add `{{link_programa}}` = `index.html#program` and use it in those three emails.

### 13. Nit: names in A3 (avocat and altceva)
**Fix:**
- avocat: **"A marcat două: la contractul 3, un preaviz de 90 de zile în loc de 30, iar la contractul 7, o penalitate de trei chirii în loc de una."**
- altceva: replace "Radu" and "Maria" with **"un coleg"** and **"o colegă"**.

### 14. Nit: details an expert would add to the plans
- **contabil:** consider swapping task 4 for **"Diferențele dintre D300 și decontul precompletat RO e-TVA, explicate pe rânduri"**. Its prompt should only compare the two pasted documents and state no thresholds. The profession expert should verify it.
- **avocat task 4 `check`:** **"…și, dacă vrei să o folosești ca somație pentru ordonanța de plată, verifică cerințele art. 1015 CPC (termenul și modul de comunicare)."**
- **A2 (antreprenor):** after the 14-day sentence, add **"Și o excepție pe care AI-ul n-a pomenit-o: la produsele făcute după măsurile clientului, dreptul de retragere nu se aplică. Verifică în OUG 34/2014 înainte să-i răspunzi clientului."**

### 15. Nit: things the sceptics will ask (owner to confirm the facts first)
- **CECCAR / UNBR hours:** add one honest FAQ line on firma.html or in B4: **"Cursul nu e acreditat ANC și nu am cerut recunoașterea lui pentru pregătirea profesională continuă CECCAR sau UNBR."** Use it only if that is true.
- **firma.html "Separat: Claude Pro":** add **"Abonamentul se plătește direct la Anthropic; dacă îl plătește firma, factura vine de la un furnizor extern, așa că întreabă contabilul."**

---

## What would make this a 9

1. The A0 email and the plan say the same thing, so the expert "today" task reaches every inbox (change 1).
2. No dated or false sentence anywhere in the plans (change 2), and no email assumes the reader did something they didn't (change 3).
3. Whoever's company pays finds the path from the plan page in one tap. It speaks their profession's language and has a price they can forward (changes 4, 6, 7).
4. The plan admits the anonymisation cost and uses it as the honest reason for the course (change 5). That is the bridge that would move Mirela and Andrei from 3–4 to 6 on "would buy".
5. The daily AI user is treated as one (change 9), and the first-time user gets a two-minute how-to (change 10).

With 1–7 done, the panel's average on "would buy now" should rise from about 4 to about 5.5. "Would my company pay" should rise from about 6 to about 7.5. The plans themselves need only the small expert touches in changes 14–15.
