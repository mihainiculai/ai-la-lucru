# Round 1: copy review (native Romanian senior copywriter)

Scope: index.html (including the week view, curriculum, FAQ and ad LEDE variants), demos.js, plan.html, inscriere.html, confirmare.html, firma.html, and the COHORT strings in funnel.js. I read all visible text, JS strings, toasts, errors and aria-labels. Placeholders in brackets were ignored.

Diacritics are clean: no cedilla ș/ț anywhere, and no missing diacritics. Dates and weekdays check out against the 2027 calendar: 2 Feb is a Tuesday, 18 Feb is a Thursday (session 6), 4 Mar is a Thursday, and 31 Jan and 17 Jan are Sundays. The VAT figures in the checkout (519 lei and 174 lei, at 21%) are correct. The demos.js legal and tax facts hold: art. 2517 and art. 1244 of the Civil Code, the 21% VAT rate from 1 August 2025, the 25 May deadline, and the 14-day withdrawal right.

## 1. Overall score: 7.5 / 10

The landing page is close to something I would sign. It is warm, direct and uses "tu" consistently, and the demos are excellent: specific, believable, and written the way Romanian professionals actually write. The score comes down because of the secondary pages (plan, firma, inscriere), which still have English calques and unclear labels, and because of a few legal claims I would not publish.

## 2. Scores

| Dimension | Score |
|---|---|
| Naturalness | 8 |
| Clarity | 7.5 |
| Consistency | 7 |
| Persuasion without hype | 8.5 |
| Correctness (grammar + legal) | 6.5 |

## 3. Replacements (46: 4 blocker, 22 important, 20 nit)

Old strings are copied exactly from the source. On index.html, and for funnel.js strings that render on index.html, every replacement is the same length or shorter.

index.html | "A creat Singularity, cel mai folosit agent AI intern de la Adobe." → "A creat Singularity, un agent AI folosit intern la Adobe." | unverifiable superlative, employer data | blocker
index.html | "Plus povestea lui Singularity, cel mai folosit agent intern de la Adobe." → "Și povestea lui Singularity, agentul creat de Mihai la Adobe." | superlative; "Plus" is a calque | blocker
firma.html | "Mihai a creat Singularity, cel mai folosit agent AI intern de la Adobe." → "Mihai a creat Singularity, un agent AI folosit intern la Adobe." | unverifiable superlative, employer data | blocker
inscriere.html | "1.000 lei acum, apoi peste o lună și peste două luni" → "1.000 de lei acum și câte 1.000 de lei peste o lună și peste două luni. Cu cardul, ratele se retrag automat." | automatic charge not disclosed | blocker
index.html | "agentul AI intern al Adobe" → "agent AI intern la Adobe" | implies the only one | important
index.html | "Un singur preț, fără costuri ascunse." → "Tot ce plătești, spus de la început." | contradicts rates and Claude Pro | important
index.html | "La final primești o adeverință de participare." → "Primești și un certificat de participare." | firma says "certificat" | important
index.html | "Ne scrii un e-mail și îi primești în 5 zile lucrătoare." → "Ne scrii un e-mail și îi trimitem în 5 zile lucrătoare." | you can't promise receipt | important
index.html | "Faci tema, 1–2 ore, pe un caz din munca ta." → "Faci tema, 1–2 ore, și o predai până seara." | Tuesday homework has no deadline | important
funnel.js | "o sesiune 1:1 de 30 de minute pentru proiectul tău" → "30 de minute doar cu noi, pentru proiectul tău" | "sesiune" clash; "1:1" anglicism | important
inscriere.html | "Vreau pe WhatsApp mementouri înainte de sesiuni. Poți renunța oricând." → "Vreau să primesc pe WhatsApp un memento înainte de fiecare sesiune. Pot renunța oricând." | word order; switches I/you | important
inscriere.html | "2</span>Cum plătești</h2>" → "2</span>Integral sau în rate</h2>" | steps 2 and 4 overlap | important
inscriere.html | "4</span>Plata</h2>" → "4</span>Cum plătești</h2>" | steps 2 and 4 overlap | important
inscriere.html | ">Completează</button>" → ">Caută în ANAF</button>" | sounds like an order to you | important
inscriere.html | "<span>Am citit <a" → "<span>Am citit și accept <a" | consent must be explicit | important
confirmare.html | "Ne uităm la toate înainte de start și le folosim ca exemple la curs." → "Le citim pe toate înainte de start, iar pe unele le folosim ca exemple la curs, fără nume." | privacy: work shown to group | important
plan.html | "Copiază textul, completează ce e marcat și lipește-l în Claude, ChatGPT sau Gemini." → "Copiază textul, lipește-l în Claude, ChatGPT sau Gemini și completează ce e marcat." | steps in wrong order | important
plan.html | "O regulă până înveți restul" → "Regula de bază, de azi înainte" | English calque, unclear | important
plan.html | "La curs le construiești pe cazurile tale" → "La curs le pui la punct pe cazurile tale" | calque of "build on" | important
plan.html | "Sursele, tu. AI-ul poate inventa studii și procente." → "Fiecare sursă, una câte una. AI-ul poate inventa studii și procente." | fragment doesn't read | important
firma.html | "Sarcini care merg fără supraveghere" → "Sarcini repetitive, automatizate" | contradicts the data-safety pitch | important
firma.html | "La final, merge și e măsurat." → "La final, funcționează și are rezultate măsurate." | calque, awkward | important
firma.html | "După program, deci fără zile libere de la birou." → "După program, deci nu lipsești de la birou." | ambiguous: sounds like a loss | important
firma.html | "Atașează linkul la această pagină." → "Butonul adaugă singur linkul spre această pagină." | you don't attach a link; copying already adds it | important
firma.html | "Confirmați cu contabilul firmei." → "Verifică și cu contabilul firmei." | breaks the "tu" tone | important
firma.html | "Subiect: Cerere pentru un curs de AI aplicat pe munca noastră" → "Subiect: Aprobare pentru un curs de AI" | calque, too long | important
index.html | "Vrei asta pentru munca ta?" → "Vrei la fel în munca ta?" | calque of "want this" | nit
index.html | "Vezi cursul</a>" → "Vezi prețul</a>" | button goes to the price | nit
index.html | "proiectul final, cu rezultate măsurate" → "proiectul final, cu cifre concrete" | "Rezultat: … rezultate" repeats | nit
inscriere.html | "Bifează că ai citit termenii." → "Ca să continui, bifează că accepți termenii." | match the consent wording | nit
inscriere.html | "Îți trimitem proforma pe e-mail. Locul e rezervat 3 zile lucrătoare." → "Îți trimitem proforma pe e-mail și îți păstrăm locul 3 zile lucrătoare." | match firma wording, active voice | nit
inscriere.html | "Adresa e necesară pe factură." → "Scrie adresa, ca s-o trecem pe factură." | match other "Scrie…" errors | nit
confirmare.html | "Când vedem banii, îți trimitem factura." → "Când primim plata, îți trimitem factura." | too colloquial here | nit
plan.html | "Pașii, împreună cu cine face treaba." → "Pașii și cine răspunde de fiecare." | awkward | nit
plan.html | "Cronologia faptelor și lista întrebărilor deschise." → "Cronologia faptelor și ce rămâne de lămurit." | calque of "open questions" | nit
plan.html | "Primele răspunsuri noi, în primele săptămâni." → "Răspunsurile noi, în primele săptămâni." | "primele" repeated | nit
plan.html | "Zece variante, în tonul brandului." → "Zece variante, pe tonul brandului." | idiom is "pe ton" | nit
plan.html | "pentru o reclamă pe Facebook, în același ton." → "pentru o reclamă pe Facebook, pe același ton." | idiom is "pe ton" | nit
plan.html | "uită-te la Promoții sau Spam" → "uită-te în Promoții sau Spam" | a folder takes "în" | nit
plan.html | "2.990&nbsp;lei cu TVA, sau 3 rate de 1.000&nbsp;lei." → "2.990&nbsp;de&nbsp;lei cu TVA sau 3 rate de 1.000&nbsp;de&nbsp;lei." | "de lei" in a sentence; no comma before "sau" | nit
plan.html | "Programează 15 minute cu Ștefan sau Mihai" → "Vorbește 15 minute cu Ștefan sau Mihai" | calque of "schedule" | nit
firma.html | "în care învăț să folosesc AI-ul pe sarcini din munca mea" → "în care învăț să folosesc AI-ul în munca de zi cu zi" | calque of "use on" | nit
firma.html | "Costul e de 2.990 lei cu TVA" → "Costul e de 2.990 de lei cu TVA" | "de lei" in a sentence | nit
firma.html | "Prețul e 2.990 lei cu TVA." → "Prețul e de 2.990 de lei cu TVA." | "de lei" in a sentence | nit
firma.html | "O aplicație mică, făcută doar descriind-o." → "O aplicație mică, pe care doar o descrii." | gerund calque; match landing | nit
firma.html | "Proforma ajunge pe e-mail în aceeași zi lucrătoare." → "Îți trimitem proforma pe e-mail în cel mult o zi lucrătoare." | fails on weekends | nit

## 4. What would make this a 9

1. **Clear the Adobe and Singularity material with Adobe in writing.** Removing "cel mai folosit" fixes the advertising risk: under Legea 158/2008, an unverifiable superlative is misleading advertising. It does not fix the employment risk. A course that tells "povestea lui Singularity" exposes internal information about Adobe, so get written approval or keep it general.
2. **Founder titles on the phone hero.** The `founders-mini` line abbreviates the titles ("Inginer AI la Adobe. Master în AI, Bocconi." and "…ASE."), which breaks the rule to keep titles exactly. The exact title ("Inginer în inteligență artificială, Adobe") is 2 characters longer than Mihai's current line, so it is not in the list above. Decide whether the phone hero shows only the exact engineer title, with the Master's degree left to the "Cu cine înveți" section, or whether the line may wrap.
3. **Name the "grup".** "Ne scrii în grup" and "Răspundem în grup" (the week view) sit next to "grupa din februarie". A Romanian reader will mix up *grup* (the chat) and *grupă* (the cohort). Say once what the chat is: "grupul de WhatsApp" or "grupul de pe Slack".
4. **Be honest about the Claude Pro cost.** The setup starts a week before 2 February and the course ends on 4 March, so most people will pay for two months, about 200 lei. "Cam 100 de lei pe lună" is technically true but will feel like a trick later. Write "cam 200 de lei în total (două luni)" on the checkout and on the firma page.
5. **Use "de lei" consistently.** Keep "2.990 lei" on price labels and buttons, but use "2.990 de lei" and "1.000 de lei" inside sentences. The FAQ and the pricing subline already do this. The plan and firma pages don't, and neither does `F.lei()` when it is used in running text.
6. **Fix the dynamic strings.** These are code issues, not text replacements:
   - `ofJob()` and the plan title lowercase whatever the visitor typed. The input's own placeholder suggests "HR", which becomes "munca de hr", and a phrase such as "lucrez în vânzări" becomes "munca de lucrez în vânzări". Keep the original casing, and fall back to "munca ta" when the input is longer than one or two words.
   - `Mai sunt ${seatsLeft} locuri` gives "Mai sunt 1 locuri", and for 20 or more it needs "de locuri". Use "Mai e un singur loc" for 1, "Mai sunt N locuri" for 2–19, and "Mai sunt N de locuri" for 20 and up.
7. **Legal pieces the copy can't fix alone.**
   - The checkout needs the OUG 34/2014 consent ("Vreau să încep cursul înainte de expirarea celor 14 zile de retragere…") and the 14-day withdrawal right in the Terms. Your refund policy is more generous than the law, but it still has to be written down.
   - The plan-dialog e-mail form needs a link to the privacy policy.
   - When enrollment is closed, the text says "Lasă-ne e-mailul…" but the page shows no field for it.
8. **Ad-variant hero leads (LEDE).** "cu un AI pe care știi să-l verifici" presumes a skill the visitor doesn't have yet. "cu AI pe care înveți să-l verifici" is the same length and keeps the promise honest. The "pentru avocați: contracte, dosare și termene, cu…" structure also reads like a list translated from English. Consider a shorter, verb-led sentence in round 2.
9. **Small consistency items.**
   - Founders appear as Ștefan, then Mihai in the hero and as Mihai, then Ștefan in "Cu cine înveți". Pick one order.
   - Number style mixes "Zece sesiuni … în 5 săptămâni" with "Douăzeci de locuri, cinci săptămâni". Pick words or digits per section.
   - "Construiești" is the only phase name that is a verb. The others are nouns.
   - "Comanda ta" in the checkout could be "Înscrierea ta", to stay with the term "înscriere".
10. **Tone polish on the secondary pages.** The landing page and demos.js already have the right voice. Apply the same discipline to plan.html and firma.html: short sentences, verbs before nouns, no English sentence skeletons. After that I would sign it.
