# Funnel review 1: the free plan content (lead magnet)

Reviewer role: lead-magnet and content strategist, and a hands-on AI user who writes prompts for ChatGPT, Claude and Gemini every day.
Scope: `funnel/plans/*.json` (5 plans), how `plan.html` presents them (code plus `shots/funnel2/*plan*`), and how well A0–A3 in `funnel/emails.md` deliver the plan and build on it.
Method: I read every task as someone who does that job would. I mentally ran 3 prompts against realistic inputs (contabil T5 on a Saga balance, marketing T1 on a Meta export, avocat T4 on a real debt file) and checked every legal or fiscal reference I could. All 25 tasks are within the SPEC's field-length limits, and every prompt is 106–134 words.

## Overall score: 7.5 / 10

This is far above the usual "10 ChatGPT prompts for X" lead magnet. Most tasks name a real, recurring and painful job. The guardrails are excellent: each prompt tells the AI to stay with the source text, separate facts from guesses and flag what it isn't sure of. The "Verifici tu" lines are the best part, the thing that tells an expert "these people have done this before." The accountant and lawyer plans would pass a practitioner's sniff test.

Three things stop it from being a 9:
1. **The page undermines its own data-safety rule.** It highlights `[Client A]` as a field to fill in and says "completează ce e marcat".
2. **The marketing plan is written for the wrong person.** It targets an agency performance specialist, while the course, the site demos and the emails speak to an in-house generalist.
3. **A0–A3 don't build on the plan.** A0 gives a different, weaker "start here" prompt than the plan's own "Încearcă azi". A1–A3 never name a task from the plan, so the plan stays a one-off PDF instead of the spine of the nurture.

## Scores by profession

| Plan | Expertise | RO-specific and correct | Prompts work | Use today | Data safety | Bridge to course | **Score** |
|---|---|---|---|---|---|---|---|
| avocat | 9 | 9 | 7.5 | 8 | 9 | 7 | **8.0** |
| contabil | 9 | 9.5 | 8 | 9 | 8.5 | 7 | **8.5** |
| marketing | 8 (for the wrong reader) | 6 | 7.5 | 7 | 8 | 7 | **7.0** |
| antreprenor | 7 | 6 | 8 | 9 | 8 | 7 | **7.5** |
| altceva (birou) | 7.5 | 7 | 8.5 | 9 | 7 | 7 | **8.0** |

| Surface | Score |
|---|---|
| plan.html presentation of the content | 7.0 |
| A0–A3: delivering and building on the plan | 6.5 |

---

## Ranked issues

Severity: **blocker** (blocks a 9), **important**, **nit**.

### 1. Blocker. plan.html, `fillPrompt()` highlights pseudonyms and output markers as fields to fill in

The page says "Copiază textul… și completează ce e marcat", and every `[...]` is wrapped in a `<mark>`. So `[Client A]`, `[Debitor B]`, `[Angajat 1]`, `[Furnizor]` and `[Șef departament]` all look like fields to fill in. A hurried accountant will type the real client name into `[Client A]`, the opposite of the plan's own "Regula de bază". The same happens to markers that the AI is meant to write in its answer: `[DE VERIFICAT]`, `[DE COMPLETAT]`, `[temei de verificat]` and `[motiv necunoscut]` are highlighted as if the reader should fill them.

**Fix (content and code):**
- In all 5 JSON files, write pseudonyms without brackets: `Client A`, `Partea B`, `Debitor B`, `Angajat 1`, `Furnizor A`. The avocat plan already does this in places ("Client A și Partea B"), so it is inconsistent today.
- Write AI output markers with Romanian quotes: `„DE VERIFICAT”`, `„DE COMPLETAT”`, `„temei de verificat”`, `„motiv necunoscut”`.
- Replace the hint under the copy button, "Nu pune nume de clienți. Folosește [Client A].", with: **„Completezi doar ce e evidențiat. Client A rămâne Client A: nu pune nume reale.”**
- Antreprenor has nested brackets: `[lipește lista, … cu [Client A], [Client B] în loc de nume]`, and the same in T2 and T3. The regex then leaves the end of the placeholder unhighlighted. The change above (no brackets around pseudonyms) fixes this too.

### 2. Blocker. The marketing plan doesn't match the funnel's marketing reader

The site demo for marketing is a LinkedIn post for a clinic, a newsletter and a Black Friday report. A0 and A1 for marketing are about LinkedIn posts. The course audience is "30–55, uses ChatGPT a little or not at all". The plan, though, promises "săptămâna ta de **performance**", and 4 of its 5 tasks need Ads Manager or Google Ads exports. Search-terms cleanup (T2) is a specialist's job, and specialists already do it with filters and scripts. An in-house marketing manager at a Romanian manufacturer or retailer reads that and thinks "nu e pentru mine". The plan is also the least Romania-specific of the five: eMAG and the "fără diacritice" variants are the only local touches.

**Fix:** keep T1, T4 and T5. Replace T2 with a Romania-specific promo-compliance task, and revise T3 (both are under "Replacement text" below). Change `promise` to:
> Cinci sarcini din săptămâna ta de marketing, de la raportul pentru client la promoții și landing page. Pornești din date, nu din impresii.

### 3. Blocker. A0 doesn't deliver the plan's own "start here" task

A0 says "Dacă ai timp pentru una singură azi, începe cu asta" and then gives a **different** prompt from the plan's `today` block, in every profession:

| | plan.html "Încearcă azi" | A0 "începe cu asta" |
|---|---|---|
| avocat | e-mail to the client after a hearing | reply to a client e-mail about a contract |
| contabil | missing-documents messages, "politicos, dar ferm" | the same task, but "la «tu»", no guardrails |
| marketing | why the CPA moved | 3 LinkedIn posts |
| antreprenor | follow-up on quotes that went quiet, "dumneavoastră" | reply to a complaint, "la «tu»" |

The A0 prompts are also weaker. They have none of the plan's "nu inventa…, marchează ce nu e sigur" lines, which A2 later teaches as essential. The reader gets two conflicting "start here" tasks within 30 seconds, in two different registers. The SPEC says "the plan … also arrives by email", but A0 contains only a link.

**Fix:** drive A0 from the same JSON, so there is one source of truth. Replace everything from "Dacă ai timp pentru una singură azi…" through the last `[/DACĂ]` of the profession blocks with:

```text
Dacă ai timp pentru una singură azi, începe cu prima: {{today_title_fara_prefix}}.
{{today_why}}

Copiază textul de mai jos într-o conversație nouă în ChatGPT, Claude sau Gemini. Completezi doar ce e între paranteze drepte; Client A rămâne Client A.

{{today_prompt}}

Celelalte patru sarcini din plan, fiecare cu textul gata scris și cu ce verifici tu:
2. {{t2_title}}
3. {{t3_title}}
4. {{t4_title}}
5. {{t5_title}}

Le găsești pe toate aici: {{link_plan}}
```

The ~130-word prompt in a plain-text email is fine. It makes the email usable on a desktop without opening the page, and the plan stays findable by searching the inbox. Also put "Mai devreme ai încercat cele trei exemple de pe site" inside `[DACĂ sursa = lab]`, because leads from "Nu ești gata?" in the price section may not have run the demos.

### 4. Important. plan.html: "La curs: lecția 6" means nothing to the reader

The lesson tag is the main bridge from the free plan to the course, and right now it is just a number. Show the lesson title, and give each task one line on what the course adds beyond the chat version. That line is the most persuasive sentence the plan could contain, because the reader has just hit the chat's limits (paste 100 lines by hand, anonymise every time, start from zero every month).

**Fix:**
- Render `La curs: lecția 6 · Sarcini care pornesc singure` (titles from SPEC §Map). On phones the tag already wraps to its own line, so length is fine.
- Add an optional JSON field `next` (max 120 chars) under "Verifici tu", styled as `.muted small`. Proposed text:

| Plan | Task | `next` |
|---|---|---|
| avocat | T1 | La curs, asistentul îți știe deja tonul și clienții: lipești doar notițele. |
| avocat | T2 | La curs, agentul lucrează direct pe actele din dosar, nu pe text lipit act cu act. |
| contabil | T1 | La curs, mesajele pleacă singure în ziua stabilită, din tabelul tău de documente. |
| contabil | T2 | La curs, agentul ia tot extrasul și lista din e-Factura din fișiere, nu 100 de linii lipite. |
| contabil | T5 | La curs, din balanță îți faci o mică aplicație care scoate raportul pentru fiecare client. |
| marketing | T1 | La curs, raportul se face singur în fiecare luni, din exporturile tale. |
| marketing | T4 | La curs, agentul citește toate review-urile din export, nu doar 200 lipite. |
| antreprenor | T5 | La curs, agentul ia exportul din SmartBill sau Oblio în fiecare lună, fără copiere. |
| altceva | T5 | La curs, agentul lucrează pe tot fișierul și îți face și pivotul, nu doar pașii. |

(The other tasks follow the same pattern. Keep each line literally true to the syllabus.)

### 5. Important. plan.html: there is no setup step for data safety

Every plan says to anonymise, which is right. None of them says the one switch that matters most on a free account: turn off training on your conversations. For lawyers and accountants this is the first question a careful peer will ask. It also shows expertise cheaply.

**Fix:** one line in the "Încearcă azi" card, above the prompt, the same for every job. Verify the menu labels on the day you publish, because they change:
> Înainte de primul text: în ChatGPT, Settings → Data controls → oprește „Improve the model for everyone”; în Claude, Settings → Privacy → oprește „Help improve Claude”. Anonimizezi oricum.

### 6. Important. altceva: the title promises a job-specific plan the content doesn't have

`plan.html` builds `of` from `lead.job.toLowerCase()`, so someone who typed "Inginer proiectant" gets "5 sarcini din munca de inginer proiectant…" followed by Outlook and Teams tasks. `toLowerCase()` also breaks acronyms: "HR" becomes "hr", and "IT" and "PR" break the same way.

**Fix:** keep the title "5 sarcini din munca de birou pe care le poți da AI-ului de luni". When `lead.job` exists, prepend this to the lede, without lowercasing:
> Ne-ai spus că lucrezi ca {job}. Am ales sarcinile de birou pe care le are aproape oricine; la curs le aplici pe munca ta.

### 7. Important. contabil: copy that goes stale before the campaign ends

`today.why` says "Închiderea lui noiembrie vine săptămâna viitoare", and the prompt's example rows say "pe noiembrie". Leads arrive from now until 31 January. In December the line is wrong, and in January it reads as abandoned.

**Fix:** set `today.why` to:
> Închiderea lunii vine oricum. În 10 minute ai mesajele pentru toți clienții care încă nu ți-au trimis actele.

In the prompt, replace the two example rows with:
> `[lipește tabelul, de ex.: Client A | extrasul de cont, facturile Google Ads]`

Also replace "ton politicos, dar ferm" with "ton politicos, dar ferm, la [tu / dumneavoastră]". Accountants split on this, and A0 currently forces «tu».

### 8. Important. A1–A3 never point back to a specific plan task

- **A1**, "Încearcă azi a doua sarcină din plan, cu cele trei lucruri de mai sus". Task 2 is arbitrary and often the heaviest (a whole dossier, a bank reconciliation). Replace that paragraph and the link with something that builds on the task A0 started:
  ```text
  Încearcă asta pe sarcina din plan pe care ai făcut-o ieri. Deschide o conversație nouă, lipește același text și adaugă la final:

  „Mai jos sunt trei mesaje scrise de mine. Folosește tonul și lungimea lor.”

  Apoi lipești trei mesaje trimise de tine. Pune cele două răspunsuri unul lângă altul: diferența dintre ele e contextul.

  {{link_plan}}
  ```
  This works for all five, because every `today` task ends in a message or an e-mail.
- **A2.** Add this before "La curs, lecția 5…":
  ```text
  De asta fiecare sarcină din plan se termină cu „Verifici tu”: e lista scurtă a locurilor în care AI-ul greșește la sarcina aia. Nu verifici tot textul, verifici rândurile alea.
  [DACĂ meserie = avocat]
  Sarcina 5 din plan e construită exact pe asta: AI-ul îți dă argumente și cuvinte-cheie pentru ReJust, nu decizii pe care să le citezi.
  [/DACĂ]
  ```
  Also, "Programa completă e aici: {{link_inscriere}}" (A2) and "Programa e aici: {{link_inscriere}}" (A3) label a checkout link as the syllabus. Either link to `index.html#program`, or change the label to "Programa și înscrierea sunt aici".
- **A3.** After "Așa a lucrat în al treilea exemplu de pe site." and its profession block, add one bridge to the plan per profession:
  ```text
  [DACĂ meserie = avocat] În planul tău, sarcina 2, cronologia unui dosar preluat, e o treabă de agent pe care acum o faci în chat: lipești actele pe rând, anonimizate. La curs, agentul lucrează direct pe actele din dosar. [/DACĂ]
  [DACĂ meserie = contabil] În planul tău, sarcina 2, reconcilierea extrasului, e o treabă de agent pe care acum o faci în chat, câte 100 de linii lipite. La curs, agentul ia tot extrasul și lista din e-Factura din fișiere. [/DACĂ]
  [DACĂ meserie = marketing] În planul tău, sarcina 4, review-urile, e o treabă de agent pe care acum o faci în chat, cu 200 de texte lipite. La curs, agentul citește tot exportul. [/DACĂ]
  [DACĂ meserie = antreprenor] În planul tău, sarcina 5, cifrele lunii, e o treabă de agent pe care acum o faci în chat, cu exportul lipit de mână. La curs, agentul ia fișierul în fiecare lună. [/DACĂ]
  [DACĂ meserie = altceva] În planul tău, sarcina 5, exportul încâlcit, e o treabă de agent pe care acum o faci în chat, pe un eșantion. La curs, agentul lucrează pe tot fișierul. [/DACĂ]
  ```

### 9. Important. Weak or risky prompts (replacement text in the next section)

- **avocat T2.** Asks for "pagina sau paragraful". Text pasted from a PDF usually has no page numbers, so the model will invent them, and the check then sends the lawyer to "pagina indicată". It also assumes a "dosar gros" fits in one free-tier paste. And it ignores that ECRIS and e-dosar documents are often scans you can't copy as text.
- **avocat T4.** Mentions "eventual ordonanța de plată" but leaves the deadline as `[număr] zile`. If the lawyer wants the letter to also serve as the pre-procedure *somație*, the CPC (art. 1015) sets the deadline and the way it is delivered. The prompt should ask about this, and the check should point to it. It also ignores a contract clause saying the debtor is in default automatically ("de drept în întârziere").
- **contabil T3.** "7) schița răspunsului către ANAF" is risky. A *decizie de impunere* is contested, not answered. The pain line says "poza", but the input should be the text copied from the SPV PDF: a photo can't be anonymised, and OCR adds errors.
- **contabil T5.** A Saga or SmartBill balance pasted as text includes analytic lines (401.00023…) and, depending on the export, class totals. The model will add synthetic and analytic lines together and double-count. The prompt also assumes classes 6 and 7 are closed into 121 every month, and it doesn't say which turnover column (debit or credit) to read.
- **marketing T1.** The CPA decomposition needs link clicks (CVR = conversions ÷ clicks), which the column list leaves out. Meta's default "CTR (all)" breaks the identity CPA = CPM ÷ (1000 × CTR × CVR). Fix by changing the column list to: `cheltuială, impresii, CPM, clicuri pe link, CTR pe link, frecvență, conversii, CPA, ROAS`.
- **marketing T3.** "O singură variabilă schimbată pe test" contradicts the requested unghi × hook × format matrix. It's also out of date for how Meta delivers in 2026: ads in one ad set don't get even spend, so they aren't a clean test. Practitioners test concepts, then iterate hooks on the winner.
- **antreprenor T1.** The follow-up message lives inside a table cell. On a phone (85% of traffic), copying one cell from a Markdown table in the ChatGPT or Claude app is painful.
- **antreprenor T2.** "Nu calcula TVA dacă nu îți dau cota", yet the prompt never asks for the rate. Many small firms aren't VAT payers at all.
- **antreprenor T3.** The public reply to a review has no "no customer details" instruction (GDPR), and the check has no consumer-law pointer.

### 10. Nit. plan.html: the same prompt appears twice

`today.prompt` is identical to task 1's prompt in all 5 plans. On a phone, the reader sees a ~130-word block in the hero and then the same text again under task 1. **Fix:** in task 1, replace the `<details>` with one line, "Textul e cel de sus, la «Încearcă azi».", plus a link that scrolls back up.

### 11. Nit. plan.html: hyphenated words break across lines

"e-\nmail", "e-\nFactura" and "Înlocuiește-\nle" are visible in `phone_plan_contabil_00/01`. **Fix:** at render time, swap the hyphen in `e-mail`, `e-Factura` and `e-TVA` for U+2011 (non-breaking hyphen).

### 12. Nit. Lesson mapping

- antreprenor T4 (procedure, lesson 8) fits lesson 3, "rețete", better.
- marketing T5 (landing page, lesson 1) is a loose fit.
- No task maps to lesson 4 except altceva T1. The antreprenor replacement below (lesson 4) helps.

### 13. Nit. altceva T2: Teams transcripts come with names in them

Add to `give`: "(în Word: Înlocuire, nume cu rol)". Otherwise nobody anonymises a one-hour transcript.

### 14. Nit. The rule texts

- The altceva rule misses the most practical point for employees: the company may already provide an approved tool (Microsoft 365 Copilot), and using a personal account may breach policy. The segmentation notes in emails.md know this, but the plan doesn't. Replacement `rule` (202 chars):
  > Întreabă întâi dacă firma are o regulă despre AI sau un cont aprobat, de exemplu Copilot în Microsoft 365. În orice alt chat, înlocuiește numele, CNP-urile, salariile și datele clienților cu Persoana A.
- The marketing rule could add "și ce permite contractul cu clientul". Agency NDAs often cover spend and CPA.

### 15. Nit. A3: the avocat example names Stan and Radu

The demo shows an agent reading leases with surnames right after the plan said "never names". A sharp lawyer will notice. The existing "lecția 4: ce are voie să facă singur" line covers it; consider adding "pe calculatorul tău, nu într-un chat".

---

## Replacement text for weak tasks

All text below follows the fixes above: pseudonyms without brackets, and output markers in Romanian quotes. Field lengths are checked against the SPEC limits. The prompts run 132–144 words; four go slightly over the SPEC's 60–140 target, which is acceptable for the safety lines they add.

### avocat, T2 (revised)

- **title:** Cronologia și harta probelor într-un dosar preluat
- **pain:** Preiei un dosar gros și îți ia o zi să afli cine ce a afirmat, cu ce probă, ce s-a pus în vedere și ce lipsește.
- **give:** Cererea, întâmpinarea, lista înscrisurilor și încheierile, ca text anonimizat; la un dosar mare, act cu act
- **get:** Cronologie cu surse, tabel afirmație–probă–contestat, goluri de probă, obligații puse în vedere
- **prompt:**
```
Ești avocat litigator și preiei un dosar civil. Îți dau actele pe rând, fiecare începând cu „ACT: denumirea”. Până scriu „GATA”, răspunde doar „Am primit” și denumirea actului.
După „GATA”, fă patru lucruri:
1. Cronologia faptelor, ca tabel: dată | fapt | actul | primele cuvinte ale frazei-sursă. Nu scrie numere de pagină.
2. Tabel: afirmație | cine o face | proba invocată | contestată de cealaltă parte (da / nu / neclar).
3. Faptele relevante fără probă și ce tip de probă ar putea lipsi.
4. Obligațiile puse în vedere de instanță, cu citatul exact. Nu calcula termene.
Nu inventa fapte, date sau probe și nu cita lege sau jurisprudență. Unde textul e ambiguu, scrie „neclar” și citează fragmentul.

ACT: [denumirea actului], cu părțile notate Client A și Partea B
[textul actului]
```
- **check:** Caută în act fraza indicată pentru fiecare dată; termenele pentru obligațiile puse în vedere le calculezi tu, după CPC.
- **saves:** Estimare: 1–2 ore la preluarea unui dosar
- **lesson:** 2

### avocat, T4 (revised)

- **title:** Notificarea de punere în întârziere pentru facturi restante
- **pain:** Clientul vrea azi „o hârtie” către datornic, iar tu reconstruiești din e-mailuri facturile, scadențele și plățile parțiale.
- **give:** Clauzele de plată și penalități, lista facturilor cu sume, scadențe și plăți parțiale, anonimizate
- **get:** Tabelul debitului și un proiect de notificare, care poate servi și ca somație, cu temeiurile lăsate pentru tine
- **prompt:**
```
Ești avocat și redactezi o notificare de punere în întârziere din partea Client A către Debitor B. Vreau să o folosesc și ca somație înainte de ordonanța de plată: [da / nu].
Mai întâi dă un tabel: factură | sumă | scadență | plăți | rest de plată, cu totalul. Apoi notificarea: contractul, facturile neachitate, suma datorată, termenul de plată acordat ([număr] zile), consecințele (penalități contractuale, acțiune în instanță, după caz ordonanța de plată). Dacă o clauză spune că debitorul e de drept în întârziere, citeaz-o la început.
Folosește doar sumele și datele mele. Nu calcula dobânzi sau penalități fără formula din contract, nu inventa temeiuri și nu cita articole; scrie „temei de verificat”. La final, listează inconsecvențele din date.

Clauze din contract: [lipește]
Facturi și plăți: [lipește, fără CUI sau IBAN]
```
- **check:** Refă totalul după fișa clientului. Dacă e și somație, verifică pe legislatie.just.ro art. 1015 CPC: termenul și modul de comunicare.
- **saves:** Estimare: cam 40 de minute pe notificare
- **lesson:** 8

### contabil, T3 (revised)

- **title:** Notificarea ANAF din SPV, explicată pentru tine și client
- **pain:** Clientul îți trimite poza unei notificări din SPV și întreabă dacă e grav. Tu o descifrezi, apoi i-o explici pe înțelesul lui.
- **give:** Textul copiat din PDF-ul actului din SPV (nu poza), fără nume, CUI, CNP sau număr de înregistrare.
- **get:** Ce cere actul, termenul și de când curge, actele de pregătit, explicația pentru client și, după caz, schița răspunsului.
- **prompt:**
```
Ești expert contabil și citești un act primit de Client A în SPV de la ANAF. Textul e copiat din PDF, fără nume, CUI sau numere de înregistrare. Răspunde în această ordine:
1) ce tip de act este, după cum se numește în text;
2) ce cere concret, pentru ce perioadă și ce declarație;
3) termenul, exact cum e formulat în act, și de la ce dată curge;
4) temeiul legal citat în act;
5) documentele de pregătit;
6) explicația pentru client, de maximum 100 de cuvinte, fără jargon;
7) dacă actul cere un răspuns, schița lui. Dacă e o decizie care se contestă, nu scrie contestația: spune doar termenul și unde se depune, cum scrie în act.
Folosește doar ce scrie în act: nu adăuga articole, sume sau termene. Unde textul nu e clar, scrie „DE VERIFICAT”.

Textul actului: [lipește textul]
```
- **check:** Termenul și data comunicării, în actul original din SPV și în Codul de procedură fiscală; sumele, în fișa sintetică din SPV.
- **saves:** Estimare: cam 30–45 de minute pe notificare
- **lesson:** 5

### contabil, T5 (revised)

- **title:** Raportul lunar pentru administrator, din balanță
- **pain:** Administratorul nu citește balanța, dar vrea să știe dacă a câștigat bani. Fără o pagină clară, te sună și explici tot tu.
- **give:** Balanța lunii din Saga sau SmartBill, doar cu conturile sintetice, plus cifrele principale de luna trecută.
- **get:** O pagină: tabel cu cifrele-cheie, contul din care vine fiecare, comparația cu luna trecută și 3 observații.
- **prompt:**
```
Ești expert contabil și pregătești raportul lunar de o pagină pentru administratorul Client A, care nu e contabil. Mai jos e balanța pe [luna], doar cu conturile sintetice, fără analitice și fără rânduri de total. Clasele 6 și 7 le închid în 121 [lunar / la final de an].
Scoate: veniturile lunii (rulajul creditor al clasei 7) și cheltuielile lunii (rulajul debitor al clasei 6); rezultatul lunii și cel cumulat; banii în bancă și în casă (512, 531); creanțele de la clienți (4111); datoriile la furnizori (401); obligațiile la buget (4423, 431, 436, 444, 441).
Format: tabel cu cifra, contul și coloana din care ai luat-o, comparația cu luna trecută, apoi 3 observații scurte. Nu calcula ce nu reiese din balanță și nu da sfaturi fiscale. Dacă un cont apare de două ori, oprește-te și spune-mi.

Balanța: [lipește]
Luna trecută: [cifrele principale]
```
- **check:** Fiecare cifră, cu contul și coloana indicate în balanță; rezultatul cumulat, cu soldul lui 121 sau cu totalul claselor 6 și 7.
- **saves:** Estimare: cam 30–45 de minute pe client, lunar
- **lesson:** 7

### marketing, T2 (replaces "Search terms: liste de cuvinte negative")

Why: it is Romania-specific (ANPC checks on discounts are well known), it recurs with every promotion, and it applies to the in-house and e-commerce marketers the funnel actually attracts. It also uses the same "lowest price in 30 days" rule that `funnel/README.md` cites for the course's own pricing.

- **title:** Reducerile din promoție, verificate înainte de lansare
- **pain:** La fiecare campanie scrii „-40%” și „cel mai mic preț” pe zeci de produse, iar prețul de referință nu-l mai verifică nimeni.
- **give:** Produsele cu prețul promoțional, reducerea afișată și cel mai mic preț din ultimele 30 de zile, plus textele campaniei
- **get:** Reducerile care nu se susțin, cu calculul, afirmațiile greu de dovedit și formulări mai sigure
- **prompt:**
```
Ești specialist în marketing pentru un magazin din România și verifici o campanie de reduceri înainte de lansare. Mai jos ai lista produselor (cod produs, preț promoțional, reducerea afișată, cel mai mic preț practicat în ultimele 30 de zile) și textele campaniei (bannere, e-mail, reclame).
1. Tabel: produs | reducerea afișată | reducerea calculată față de cel mai mic preț din 30 de zile | se susține? (da / nu / neclar). Arată calculul.
2. Din texte, afirmațiile greu de dovedit („cel mai mic preț”, „stoc limitat”, „doar azi”, „cel mai bun”), cu citatul exact și ce dovadă ar cere.
3. Pentru fiecare problemă, o formulare mai sigură.
Nu cita legi și nu da concluzii juridice; scrie „de verificat cu juristul” unde e cazul. Nu inventa prețuri. Marchează ce nu poți calcula.

Produse: [lipește tabelul]
Texte: [lipește textele]
```
- **check:** Refă 3 calcule în Excel și citește pe anpc.ro regulile pentru anunțarea reducerilor; la dubii, întreabă juristul înainte de lansare.
- **saves:** Estimare: cam 1 oră la fiecare campanie
- **lesson:** 5

### marketing, T3 (revised)

- **title:** Concepte noi pentru Meta, din reclamele care au mers
- **pain:** Briefurile pornesc din aceleași 3 idei, iar „testele” sunt variații de culoare care nu-ți spun ce mesaj vinde.
- **give:** Cele mai bune și cele mai slabe reclame, cu cheltuială, CTR pe link, CPA, plus obiecțiile clienților
- **get:** Ce au în comun câștigătoarele, 4 concepte cu ipoteză, câte 3 hook-uri și 2 briefuri pentru designer
- **prompt:**
```
Ești strateg de creative pentru Meta Ads. Produs: [produs, preț, ofertă]. Public: [public]. Mai jos: cele mai bune și cele mai slabe [5] reclame din ultimele [90] de zile (text, format, cheltuială, CTR pe link, CPA, rata de vizionare la 3 secunde) și obiecțiile frecvente ale clienților.
1. Ce au în comun câștigătoarele față de pierzătoare, doar din datele lipite. Spune care reclame au cheltuit prea puțin ca să tragi o concluzie.
2. 4 concepte noi, fiecare pornind de la o obiecție sau de la un câștigător, cu ipoteza lui.
3. Pentru fiecare concept: 3 hook-uri (primele 3 secunde sau primul rând) și formatul potrivit.
4. Pentru 2 concepte, brief de designer: mesaj, vizual, text pe ecran sub 8 cuvinte, CTA.
Nu inventa rezultate sau benchmark-uri. Nu promite rezultate de sănătate, slăbire sau câștig. Marchează ce e presupunere.
[datele lipite aici]
```
- **check:** Compară promisiunile din hook-uri cu ce livrează produsul și cu politicile Meta; compară conceptele cu un A/B test, nu în același ad set.
- **saves:** Estimare: cam 1 oră la fiecare rundă de test
- **lesson:** 3

### antreprenor, T4 (replaces "Procedura scrisă din ce ai doar tu în cap")

Why: the procedure task is good but universal, not weekly, and not about money. Received e-Factura invoices are a Romania-only, weekly job that involves money. Right now no antreprenor task touches SPV or e-Factura, which is the entrepreneur's biggest admin change of the last two years. The procedure idea makes a strong in-course example for lesson 3.

- **title:** Facturile primite în SPV, verificate înainte să plătești
- **pain:** Facturile furnizorilor vin în SPV și le plătești din reflex; un preț sau o cantitate greșită afli abia când te sună contabila.
- **give:** Lista facturilor primite (furnizor codat, produs, cantitate, preț, scadență) și ce ai comandat sau convenit
- **get:** Diferențele față de comandă, facturile dublate și ordinea plăților după scadență
- **prompt:**
```
Ești controller pentru o firmă mică din România și verifici facturile primite în e-Factura înainte de plată. Mai jos ai două liste:
A) facturile primite: furnizor (codat Furnizor A, Furnizor B), număr, dată, produs sau serviciu, cantitate, preț unitar, total cu TVA, scadență;
B) ce am comandat sau convenit cu fiecare furnizor: oferta, comanda sau prețul din contract.
1. Tabel: factură | furnizor | ce diferă față de B (preț, cantitate, produs) | diferența în lei | sigur / neclar.
2. Facturile care par dublate sau pentru care nu găsești nimic în B.
3. Facturile corecte, ordonate după scadență, cu totalul de plată pe fiecare săptămână.
Compară doar ce e în cele două liste. Nu inventa prețuri sau condiții și nu face presupuneri despre TVA. Unde lipsește informația, scrie „neclar”.

A) [lipește lista din SmartBill, Oblio sau SPV]
B) [lipește comenzile sau prețurile convenite]
```
- **check:** Fiecare diferență, în PDF-ul facturii din SPV și în comandă. Înainte să ceri stornare, sună furnizorul și anunță contabila.
- **saves:** Estimare: cam 30 de minute pe săptămână
- **lesson:** 4

### antreprenor, prompt edits to T1, T2 and T3 (the rest of each task stays)

- **T1.** Replace the sentence from "Fă un tabel cu coloanele: …" to "… la final)." with:
  > Fă întâi un tabel: client | prioritate (mare / medie / mică) și motivul | canal recomandat (telefon, e-mail, WhatsApp). Apoi, sub tabel, scrie câte un mesaj separat pentru fiecare client, de cel mult 60 de cuvinte, politicos, fără presiune, cu o întrebare simplă la final.
- **T2.** After the `Condiții:` line, add `TVA: [plătitor, cota … / neplătitor de TVA]`. Replace "Nu calcula TVA dacă nu îți dau cota." with "Calculează TVA doar cu cota de mai sus; dacă nu e completată, lasă coloana goală."
- **T3.** After "spune clar pasul următor." add "În răspunsul public nu pomeni detalii despre comandă, sume sau datele clientului." Replace `check` with (131 chars):
  > Că răspunsul nu promite mai mult decât ai scris; la retur sau garanție, verifică OUG 34/2014 și OUG 140/2021 pe legislatie.just.ro.

---

## Fact check (what I verified, what is right)

| Claim | Where | Verdict |
|---|---|---|
| Art. 1203 Cod civil: non-standard clauses need express written acceptance | avocat T3 | Correct |
| Art. 1522 Cod civil: putting the debtor in default by notice | avocat T4 | Correct. Point the check at art. 1015 CPC for the *somație* instead (see the replacement) |
| Art. 1014 and following, CPC: ordonanța de plată | avocat T4 | Correct |
| ReJust, scj.ro, RIL / hotărâre prealabilă | avocat T5 | Correct and useful. Consider adding "decizii CCR" and "CJUE" to point 4 |
| Classes 6 and 7 read from turnover when closed monthly into 121; accounts 4111/401/4423/431/436/444/441/512/531 | contabil T5 | Correct, with the analytic/total and closing-frequency caveats fixed above |
| Foreign suppliers (e.g. Google Ads) not in e-Factura | contabil T1, T2 | Correct |
| Negative keywords don't match close variants | marketing T2 (old) | Correct |
| Meta "atribute personale" ad policy | marketing T3 | Correct name |
| Hidden Excel columns get copied | antreprenor rule | Correct, and a good expert touch |
| Romanian Excel uses ";" as the formula separator | altceva T5 | Correct, and a good expert touch |
| A2: prescription 3 years (art. 2517 C.civ.), France 5; land sale needs authentic form (art. 1244); VAT 21% since 1 Aug 2025; DU 25 May; 14-day withdrawal from receipt; 120×45 = 5,400; 12,000 ÷ 8 = 1,500 | emails A2 | All correct |

I found no wrong facts in the plans. The risks are prompts that let the model *produce* wrong facts (page numbers, the ANAF reply, double counting), and those are fixed above.

## Prompts I ran mentally

1. **contabil T5 on a Saga balance pasted from PDF.** The columns misalign and analytic lines appear under 401 and 4111. The current prompt lets the model add synthetic and analytic lines together, so it reports roughly double the supplier debt. The revised prompt asks for synthetic accounts only and "oprește-te dacă un cont apare de două ori".
2. **marketing T1 on a Meta CSV with "CTR (all)" and no clicks column.** The model reconstructs clicks from CPC × spend using all clicks, so CVR is wrong and the CPA decomposition doesn't add up. That is exactly the kind of convincing wrong answer the plan warns about. Listing "clicuri pe link, CTR pe link" fixes it.
3. **avocat T4 for a B2B debt of 18,400 lei with partial payments, where the client wants ordonanța de plată.** The output is a clean letter with a 5-day deadline. A lawyer who trusts it has a somation that doesn't meet the procedure's requirements. The revised prompt asks the question, and the check points to art. 1015 CPC.

Robust as written: contabil T1, avocat T1, antreprenor T5 and altceva T1, T2, T4. They have good source-only constraints, a clear output format and an explicit list of what the AI didn't understand.

## What would make this a 9

1. Fix the highlight logic and the brackets around pseudonyms (issue 1). It is a small change that removes a real data-safety contradiction.
2. Re-aim the marketing plan with the new T2 and T3 and the broader promise (issue 2).
3. Make A0 deliver the plan's own `today` prompt and the 5 titles from the JSON, and have A1–A3 each name one plan task (issues 3 and 8).
4. Name the lessons, and add the per-task "La curs…" line that shows where the chat version stops (issue 4).
5. Add the one-line training opt-out (issue 5).
6. Apply the prompt replacements for avocat T2 and T4, contabil T3 and T5, and antreprenor T4, plus the small edits. Make the contabil copy timeless.
