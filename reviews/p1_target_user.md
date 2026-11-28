# P1: Assembled landing page, phone-first review + Romanian copy edit

Persona: **Mihaela, 47, partner at a small law firm in Cluj**, reading on her phone between hearings. Where an accountant would react differently, I add a **[Dan, 52, accountant, Brașov]** note.

Sources:
- `website/index.html`: every Romanian string, including the title and meta description, the JS LABEL, SLOTS, WHY, ROWS, LESSONS, PHASES, FAQ and MQ strings, and the button state labels.
- `shots/p1/phone_01–13`, plus `ctx_phone.png` and `desk_06`.

Client constraints I respected:
- **No "not affiliated with Adobe" line.** I don't ask for one. The current wording only states employment facts ("Inginer AI, Adobe", "doi ingineri de la Adobe"), which is the safe way to do it. Keep it that way: no Adobe logo, never "curs Adobe".
- **Testimonials stay examples until launch.**

---

## SCORE: 7/10

On her phone, Mihaela understands what this is in the first screen, trusts the tone, and finds every money fact in one card.

**Would she buy?** Probably, after one e-mail ("Scrie-ne") and once real names and photos replace the placeholders.

The copy rewrite worked: almost everything now reads as native Romanian, not as a translation.

Two phone problems pull it down from the 8 the board reached in R3:
1. **The bottom bar covers the result of every demo.**
2. **"Trei exemple pentru avocați" promises lawyer examples, then shows two tax/accounting examples.**

Fix those two and this is an 8 again.

---

## Walking through it on the phone

| Screen | What Mihaela experiences |
|---|---|
| 01 Hero | Clear in five seconds: who, what, February, 20 seats, online in Romanian, "Nu trebuie să fii din IT". "Învață să lucrezi cu AI, alături de doi ingineri de la Adobe" sounds natural. The mini founder row labels Ștefan only as "Fondator [compania ta]". The headline says *two Adobe engineers*, so she wonders which one is the second. |
| 02 E pentru tine? | Best trust screen. "Vrei să te îmbogățești peste noapte cu AI" → "Nu, dacă" tells her these aren't gurus. |
| 03 Profession | Easy, with big tap targets. Two chrome bars are now on screen at once (nav pill with "Vezi cursul" on top, price bar with "Rezervă-ți locul" at the bottom). Together they take about 170 of 844 px, and the bottom bar cuts the next section's text ("Dacă nu poți ajunge, primești…"). |
| 04 Context | **Understood without help.** The 1-2-3 strip explains it and the "consultați un avocat" joke lands. **But** when she taps "Cum scriu", the change (new greeting, and the closing "Cu stimă, Av. Ioana Marin") happens at the bottom of the letter, **under the price bar**. She sees the greeting change but not the signature. The meter label "Cât de util e" reads like an unfinished sentence. |
| 05 Greșeala | Understood. The explanation box above the text is a good phone pattern. The instruction starts with "Treci cu mouse-ul…" on a phone-first page. The second red phrase ("Termenul-limită este 15 martie") sits under the price bar until she scrolls. **For her as a lawyer:** she chose "Avocat" and got a PFA tax example. |
| 06 Agentul | Mostly understood: approve the plan, it works, check what it marked. "Agent" is never explained on this screen. The task (invoices vs bank statement) is an accountant's job, not a lawyer's. The results table runs under the bar. **[Dan]** His favourite. He'd like to see what was paid for the flagged rows (the "Plătit" column is hidden on phone). "De mână, cam un sfert de oră" vs 40 seconds doesn't impress him without the monthly volume. |
| 07 Cum arată o săptămână | Excellent. "Singurul moment fix: joi, 19:00" is exactly what a busy partner wants to read. "În cel mult două zile… îți răspundem personal" is concrete. |
| 08 Programa | Clear and non-technical now: short titles, one-line descriptions, "Rezultat:". **But only 3 of the 4 phase tabs are visible**: "Proiectul tău" is off-screen to the right, with no hint to scroll. She sees lessons 0–2 and may think that's the whole first page of the programme. |
| 09 Cu cine înveți | Readable and natural. Placeholders aside, fine. |
| 10 Preț | **Very good.** Price, VAT, installments, what's included, refund, first session date and the Claude Pro cost, all in one card on one screen. The refund wording ("Dacă renunți înainte de a șasea sesiune, îți dăm toți banii înapoi") is natural and unambiguous. Missing: the last session date, and for how long she pays Claude Pro. |
| 11 Păreri | Honest "Texte de exemplu". The strip moves; she'd pause it. Fine until launch. |
| 12 Întrebări | The confidentiality answer first is right for her. The Claude answer contradicts itself (see copy table). The human card "Îți răspunde unul dintre noi, de obicei în aceeași zi" is reassuring. |
| 13 Final + footer | Warm. The names under the signature are in cursive again, which is hard to read for her. The footer has contact details, a refund policy link and ANPC/SAL. Good. |

**Would she understand the demos without help?**
- Context: yes.
- Mistake: yes.
- Agent: mostly. Add one sentence defining "agent".

**Is the curriculum clear?** Yes, if she finds the fourth tab.

**What feels cramped?** The two chrome bars, and the three context chips in one row (the last one touches the edge).

**What's missing?**
- the last session date;
- how long she'll pay for Claude Pro;
- what happens when she taps "Rezervă-ți locul" (right now every "Rezervă-ți locul" button just jumps to `#pret`, including the one inside the price card itself).

---

## BLOCKERS

1. **The bottom price bar hides content on phones, including the demo results.**
   - The bar shows everywhere except the hero, price and final sections. It is about 85 px tall, on top of a ~70 px floating nav.
   - It covers:
     - the closing "Cu stimă, Av. Ioana Marin" that the "Cum scriu" chip changes (phone_04);
     - the second red phrase in the mistake demo (phone_05);
     - the results table in the agent demo (phone_06);
     - the bottom of "Cum arată o săptămână" and of the lesson cards (phone_03, 08).
   - "Every section fits one screen" doesn't hold while the bar is up.
   - *Fix (simplest first):*
     - hide the bar while `#demo` is in view (as is already done for `#pret` and `#final`);
     - and/or add `scroll-padding-bottom` and bottom padding equal to the bar height on each `[data-screen]` section;
     - and/or show the bar only after the curriculum.
   - Also consider dropping "Vezi cursul" from the nav pill on phones while the bar is visible: two CTAs at once is one too many.

2. **The profession choice makes a promise the demos don't keep.**
   - She taps "Avocat" and the title becomes **"Trei exemple pentru avocați"**. Slides 2 and 3 are a PFA tax answer and invoice reconciliation.
   - Dan picking "Contabil" gets "Trei exemple pentru contabili", and slide 1 is a lawyer's letter.
   - "Altceva" + "medic" produces **"Trei exemple pentru medic"**: wrong number, and no example is medical.
   - For a sceptical professional this looks like a bait-and-switch, at the moment she is most engaged.
   - *Fix:* keep the first slide tailored and change the title so it doesn't over-promise, e.g. `Începem cu un exemplu pentru ${label}`. For "Altceva", always use `Trei exemple din munca de birou`, without echoing the typed text. (Longer term: one tailored variant per profession for each demo.)

### Launch gates (client tasks, not design)
- Real checkout target for every "Rezervă-ți locul" (currently `href="#pret"`, so the price-card button jumps to its own section).
- Real names and photos.
- CUI, Reg. Com., address, e-mail and phone in the footer.
- VAT status.
- Expert check of the demo facts.

---

## SHOULD FIX

1. **Curriculum phase tabs on phone:** "Proiectul tău" is off-screen with no scroll cue. Use a 2×2 grid of tabs on narrow screens, or shorter labels ("Început · În munca ta · Construiești · Proiect"). The 0–10 week chips are clickable but `aria-hidden`/`tabIndex -1`; either make them real controls or purely decorative.
2. **Define "agent" in the agent demo** with one line under the title (see copy table #6). Lesson 2 defines it, but she sees the demo first.
3. **Hero mini founder row:** Ștefan shows only "Fondator [compania ta]", while the headline says *two* Adobe engineers. Use "Inginer la Adobe" for him there too.
4. **Mistake demo instruction** is mouse-first on a phone-first page, and the idle box repeats it. See copy table #2–3.
5. **Agent demo for Dan on phone:** for the flagged rows, show the paid amount under the status (e.g. "Plătit 2.430,00"). Add the monthly-volume line back to the result (#5).
6. **Legal precision in the mistake demo [Dan]:** "dacă întârzii, plătești penalități". For declarația unică, late *filing* means a fine, and late *payment* means interest and penalties. The board's "pot apărea penalități" was safer (#4).
7. **Claude FAQ contradicts itself:** "L-am ales pentru că… are cele mai bune unelte" and then "tot ce înveți merge la fel de bine și în ChatGPT". If it works equally well, why pay for Claude? (#8)
8. **Pricing fine print:** add the last session date, and how long she pays Claude Pro (#11–12).
9. **Signature names** are in cursive (phone_13). Repeat them in the body font.
10. **`ctx_phone.png` doesn't match index.html.** It shows longer, clearer labels: "Contractul clientului", "Cine sunt eu", "Cum scriu eu", "Cât de util e răspunsul", and a fuller 1-2-3 strip. Those are better than the current short ones. If that was a later iteration, port it into index.html.
11. **Testimonial strip:** on phones it starts moving immediately. For this audience, start it paused (or as a swipeable row) and let people press "Continuă".

### Register
The page uses "tu" throughout, and the formal register appears only inside the lawyer's letter, which is correct. As in R2/R3, this is the client's choice, not a blocker.

---

## Romanian copy check

- **Diacritics:** clean. Only comma-below ș/ț, no cedilla forms, nothing missing ă/â/î, and correct „…” quotes.
- **Naturalness:** the rewrite largely worked. These now read like a native wrote them:
  - "treburile repetitive îți mănâncă ore întregi"
  - "Nu trebuie să fii din IT"
  - "cum îl prind cu ocaua mică"
  - "a pus pe picioare o firmă"
  - "Singurul moment fix: joi, 19:00"
  - "Dacă renunți înainte de a șasea sesiune, îți dăm toți banii înapoi"
  - "AI-ul n-a verificat nimic: a scris ce i s-a părut plauzibil"
- **Still sounds translated or unfinished:**
  - "zero copy-paste" (English marketing calque);
  - "Cât de util e" (a sentence fragment);
  - "Corecturi în scris" ("corecturi" suggests proofreading, not homework feedback);
  - "Cum e făcută o aplicație, în 20 de minute" (ambiguous: is the app built in 20 minutes?);
  - "Trei exemple pentru medic" (generated title).

### TOP COPY CORRECTIONS (OLD copied exactly from index.html)

| # | Where | OLD | NEW | Why |
|---|---|---|---|---|
| 1 | Context meter | `Cât de util e` | `Cât de util e răspunsul` | Reads as an unfinished sentence. |
| 2 | Mistake instruction | `Treci cu mouse-ul peste textul roșu (sau atinge-l, pe telefon) ca să vezi de ce e greșit.` | `Atinge textul roșu ca să vezi de ce e greșit.` | Phone-first; hover still works on desktop. |
| 3 | Mistake idle box | `Atinge un text roșu ca să vezi explicația.` | `Explicația apare aici.` | Avoids repeating the instruction directly above it. |
| 4 | Mistake text | `iar dacă întârzii, plătești penalități.` | `iar dacă întârzii, riști amenzi și penalități.` | Late filing means a fine; late payment means penalties. An accountant will notice. |
| 5 | Agent result (JS) | `, găsite în 40 de secunde. De mână, cam un sfert de oră.` | `, găsite în 40 de secunde. De mână, cam un sfert de oră; la 200 de facturi pe lună, înseamnă ore întregi.` | 15 minutes alone doesn't impress; the monthly volume does. |
| 6 | Agent title | `Opt facturi, un extras de cont, zero copy-paste.` | `Opt facturi, un extras de cont, nimic copiat de mână.` *(add below:)* `Un agent e un AI care lucrează singur, pas cu pas, după ce îi aprobi planul.` | "zero copy-paste" is a calque; "agent" is undefined on screen. |
| 7 | Demo title (JS) | `` `Trei exemple pentru ${label}` `` | `` `Începem cu un exemplu pentru ${label}` ``; for "Altceva", always `Trei exemple din munca de birou` | Blocker 2: don't promise three tailored examples; avoids "pentru medic". |
| 8 | FAQ Claude | `Abonamentul costă cam 100 de lei pe lună, iar tot ce înveți merge la fel de bine și în ChatGPT.` | `Abonamentul costă cam 100 de lei pe lună. Principiile pe care le înveți se aplică și în ChatGPT.` | Removes the contradiction with "cele mai bune unelte". |
| 9 | Lesson 7 (JS) | `Cum e făcută o aplicație, în 20 de minute. Apoi îți construiești una.` | `În 20 de minute îți arătăm cum e făcută o aplicație. Apoi îți construiești una, doar descriind-o.` | Ambiguous (app made in 20 minutes?); ties back to the lesson title. |
| 10 | Lesson 6 result (JS) | `o sarcină care se face singură` | `o sarcină care rulează săptămânal, fără tine` | Repeats the title "Treburi care se fac singure". |
| 11 | Pricing fine print | `Prima sesiune: joi, 4 februarie 2027.` | `Prima sesiune: joi, 4 februarie 2027. Ultima: joi, [data].` | She plans around court dates. |
| 12 | Pricing fine print | `Separat: abonament Claude Pro, cam 100 de lei pe lună.` | `Separat: abonamentul Claude Pro, cam 100 de lei pe lună, cât durează cursul.` | Tells her how long she pays. |
| 13 | Pricing sub | `cu TVA inclus. Sau în 3 rate lunare de 1.000 de lei.` | `TVA inclus. Sau 3 rate lunare de 1.000 de lei (3.000 de lei în total).` | "cu … inclus" is redundant; the total is transparent. |
| 14 | How, step 3 title | `Corecturi în scris` | `Feedback personal, în scris` | "corecturi" suggests proofreading. |
| 15 | Hero mini founder | `<small>Fondator [compania ta]</small>` | `<small>Inginer la Adobe</small>` | Matches "doi ingineri de la Adobe". |
| 16 | Context chips | `Contractul` / `Cine sunt` / `Cum scriu` | `Contractul clientului` / `Cine sunt eu` / `Cum scriu eu` | Clearer (as in ctx_phone.png). If width is tight, wrap to two rows. |
| 17 | Context 1-2-3 | `Ceri un răspuns` / `Adaugi context` / `Compari` | `Ceri un răspuns pentru un client` / `Îi spui AI-ului ce trebuie să știe` / `Vezi cum se schimbă răspunsul` | "Adaugi context" and "Compari" are abstract; the ctx_phone.png version explains the demo on its own. |
| 18 | Ștefan bio | `Te învață cum îl pui la muncă într-o afacere mică.` | `Te învață cum îl pui la treabă într-o afacere mică.` | "a pune la treabă" is the idiomatic form. |

Everything else I'd keep exactly as written.
