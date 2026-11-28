# R2: Target-user re-review + Romanian copy edit

Persona: **Mihaela, 47, partner at a small law firm in Cluj**, with **[Dan, 52, accountant, Brașov]** notes where he'd react differently.
Sources: r2/desk_p3_00–09, end_p3_03 + end_p3_09, mobile_p3_00–20 (I looked at a sample of slices: 02, 03, 07, 08, 09, 12, 14, 15, 18, 19), board.html (all strings, including the script).

---

## SCORE: 7/10 (up from 5)

Mihaela would now sign up for a call or ask a question, and would seriously consider paying.

What changed her mind:
- the lock line under the demo, with "Pot lucra cu documentele clienților mei?" as the **first** FAQ;
- "Un singur preț, fără costuri ascunse", with Claude Pro stated openly;
- a precise refund;
- the "Nu e pentru tine dacă… cauți o metodă rapidă de îmbogățire" list. That list is the single best trust element on the page now.

What keeps it at 7:
- **On her phone the price card is cut off on the right**, the one block she'd read twice.
- The lawyer demo still has one wrong legal term.
- The founders are still placeholders. That's fine on a board, but it is the last thing between "interesting" and "I'll pay".

To reach 8, fix the two remaining blockers and fill the launch-gate items.

---

## Round-1 blockers: status

| # | R1 blocker | Status | Notes |
|---|---|---|---|
| 1 | Client confidentiality | **Fixed** | Lock note under Hero B, first FAQ item, and lesson 4 mentions protecting client data. The FAQ answer's opening is too glib for a lawyer (see SHOULD FIX). |
| 2 | "Totul inclus" vs Claude Pro | **Fixed** | Stated in Pricing A's fine print and the FAQ. Add a lei equivalent (SHOULD FIX). |
| 3 | Company price higher than personal | **Fixed** | 2.471 + 21% = 2.989,91, so "tot 2.990 lei" is right. Still verify the seller is VAT-registered. The company card doesn't mention refund or installments. |
| 4 | Factual errors in the "catch the AI" examples | **Mostly fixed** | PFA + declarația unică is correct, the invoice sentence is gone, and denunțare unilaterală / preaviz / executor judecătoresc / letter format are all good. **New slip:** the context demo's default answer says "contractele… pot fi **încheiate** înainte de termen". In legal Romanian *a încheia un contract* means to *sign* it. See remaining blocker 2. |
| 5 | Refund wording | **Fixed** | "Banii înapoi integral dacă renunți până după sesiunea 5" plus the FAQ mechanics (e-mail, 5 working days). Clear and consistent. |
| 6 | Curriculum too technical | **Largely fixed** | Plain verbs and outcomes; agents defined in one sentence; n8n/Make glossed. Left over: title A is still "Ce construiești…", lesson 9 contradicts the new "afacere sau cabinet" track, plus "flux" and "asamblat". |
| 7 | Founders: identity + guru copy | **Structure fixed, content pending** | The guru line is gone, the Adobe disclaimer is there, and the track was reframed ("În propria afacere sau cabinet"). Names, LinkedIn, years and teaching record are still placeholders, so this is a **launch gate**, not a design blocker. |
| 8 | Phone clipping | **Fixed except one block** | Everything fits at a true 390px **except Pricing A** (see remaining blocker 1). On the agent demo, the "Stare" column only appears if you scroll the table sideways. |

### "tu" vs "dumneavoastră": blocker or the client's choice?
**It's the client's choice, not a blocker.** The site voice uses "tu" consistently (te / ta / Rezervă-ți / Cu ce te ocupi / Scrie-ne). "Dumneavoastră" appears only inside the lawyer's letter to her client, which is correct. I found no mixing.

In round 1, "tu" made the guru impression worse. Those markers are now gone (honest pricing, the "nu e pentru tine" list, the human FAQ card), so "tu" reads as warm and hands-on rather than salesy. Mihaela notices it but wouldn't leave over it. Dan (52) is the more likely to be mildly put off.

My advice: keep "tu" if it matches how the two founders really talk in the sessions. Show the page to 3–5 real lawyers and accountants before launch. Whichever register wins, apply it everywhere, including e-mails and the checkout.

---

## REMAINING BLOCKERS

1. **Pricing A is clipped on the phone (mobile_p3_15).** "1.000 le…", "cam 20 de…" and "Grupa… ca" are cut at the right edge, in the block where the money is.
   *Likely cause:* `.price` has `white-space: nowrap`, and `.price-sub` inherits it, so "TVA inclus, sau 3 rate lunare de 1.000 lei" can't wrap. On top of that, the container-query fallback `grid-template-columns: 1fr` lets the grid grow to fit.
   *Fix:* `.price-sub { white-space: normal; }` and `minmax(0, 1fr)` in the 900px container query. Re-check at 360px too.

2. **Wrong legal term in the lawyer demo (context demo, default answer).** "pot fi încheiate înainte de termen" means "can be signed before term". The vague answer should be vague, not wrong; a lawyer reads it as the authors' mistake.
   *Fix:* "În general, contractele de închiriere pot înceta înainte de termen în anumite condiții, în funcție de clauzele stabilite."

### Launch gates (must be done before go-live; not design decisions)
- Real full names, photos, one-line credentials with numbers, and LinkedIn links for both founders.
- Legal entity, CUI and Reg. Com. in the footer, plus **contact details** (e-mail, phone, address). The footer has ANPC links but no way to reach a human.
- Confirm the seller's VAT status. If the SRL isn't VAT-registered, "TVA inclus" and "2.471 + TVA" are both wrong.
- A practising lawyer and accountant sign off every domain sentence (the board intro already says this; keep it as a checklist item).
- An explicit line on accreditation. "Adeverință… pentru dosarul de formare profesională" can be read as INPPA/CECCAR credit hours. If it isn't accredited, say so.

---

## SHOULD FIX

- **The confidentiality FAQ answer is too light for a lawyer.** "Da, dacă știi ce setări să folosești" makes secret profesional sound like a settings toggle. See the rewrite in the table: name what you don't send, anonymisation, the training opt-out, and when a firm plan is needed. Mention that lesson 4 covers it.
- **Agent demo on phone:** the Stare column (the actual result) is hidden behind horizontal scroll. Stack each row as "Dedeman: diferență 90 lei" on narrow screens, or drop the "Factură / Plătit" columns there.
- **Agent demo details [Dan]:**
  - "Neplătită" is an assumption; the payment may have gone out of another account or in cash. Use "Nu apare în extras".
  - "De mână: cam 30 de minute" for 8 invoices is still generous, and "de mână" is colloquial. Frame it by monthly volume instead (see table).
- **Lesson 9 vs Founders B:** the track now says "În propria afacere sau cabinet", but lesson 9 still says "de la idee la primii clienți", which implies starting a new business. Align them.
- **Company card (Pricing B):** add "Banii înapoi integral până după sesiunea 5" so it's clear the refund applies to companies too. The CTA "Cere factură pe firmă" is odd before signing up; Romanian firms pay from a **factură proformă**.
- **Claude Pro cost in lei:** "cam 20 de dolari pe lună" → add "(aprox. 100 de lei)". Check the current rate and whether VAT is added on top for Romanian buyers. Mihaela thinks in lei.
- **Leftover jargon in the "catch the mistake" explanations:** "după antrenare", "o ghicește din tipare".
- **Hero A:** "AI … sisteme AI" repeats, the headline runs to 4 huge lines on desktop, and the lede still says "făcut pe munca ta".
- **Hero B on mobile:** the demo bar wraps into 3 lines ("Exemplu: un / cabinet de / avocatură"). Shorten it.
- **Format A:** "Tema, pe munca ta" / "jobul tău" are unchanged from round 1. Name the channel of the "grupul cursului" (WhatsApp? forum? e-mail?).
- **Closing A:** "un sistem AI care rămâne al tău". "Sistem AI" means nothing to Mihaela; round 1's "proiect" was clearer.
- **Signature caption:** it's in a cursive font. Repeat the names in the body font so they're readable.

---

## Element-by-element: what changed for Mihaela

| Group | R2 verdict |
|---|---|
| Nav | A still preferred ("Despre noi"). "Încearcă un demo" is clear enough. |
| Hero A | Overclaim removed, but now long and repetitive. Still last choice. |
| Hero B | **Much better.** The lock note answers her first fear right under the demo, and it stops after two plays. Now a strong option. |
| Hero C | Still her favourite. The 21% and 25 mai notes sit right above the struck values and the facts are correct. Dan wouldn't object now. |
| Who it's for (new) | **Best new element.** "Nu e pentru tine dacă… cauți o metodă rapidă de îmbogățire" tells her these people aren't gurus. |
| Profession picker | Unchanged; B preferred. |
| Demos | Context is still her favourite (fix "încheiate"). Catch the mistake now has a fixed explanation box instead of tooltips, which is much easier to read and tap. Agent now has 8 rows that match 8 invoices, with reasons: Dan's favourite. |
| Format | B's calendar now stacks well on phone. Good. |
| Curriculum | Readable for a non-technical person now. B's page-scroll journey (no nested box) is pleasant; A is still more compact. Either works; B reads better. |
| Founders | A preferred. The disclaimer line is good. Content is pending. |
| Pricing | A preferred: clear and honest. B is now also correct; choose B only if company buyers are a real segment. |
| Testimonials | Hidden at launch: correct decision. |
| FAQ | B now carries the full list plus the human card: **B preferred.** |
| Closing | A. |
| Footer (new) | Good start; add contact details and a refund-policy link. |

**Preferences:** Hero **C** (B is now a close second; you could use B's demo as the first block under C). Demo: **Context** for Mihaela, **Agent** for Dan. Who-it's-for **A**, Format **B**, Curriculum **B**, Founders **A**, Pricing **A**, FAQ **B**, Closing **A**, Footer **A**.

---

## Romanian copy check (round 2)

- **Diacritics:** clean again. Only comma-below ș/ț, no cedilla forms, nothing missing ă/â/î, and „…” quotes are correct (including „gândește”).
- **Register:** consistent "tu"; "dumneavoastră" appears only inside the letter.
- All round-1 table fixes that were applied read naturally. The ones below are new or still open.

### TOP COPY CORRECTIONS

| # | Where | Original | Corrected | Why |
|---|---|---|---|---|
| 1 | Context demo, default | În general, contractele de închiriere pot fi încheiate înainte de termen în anumite condiții… | În general, contractele de închiriere pot înceta înainte de termen în anumite condiții… | *A încheia un contract* = to sign it. A legal error in the lawyer demo. |
| 2 | FAQ 1 answer | Da, dacă știi ce setări să folosești. Îți arătăm cum anonimizezi documentele, ce setări de confidențialitate activezi și ce nu trimiți niciodată unui AI. E parte din curs, nu o notă de subsol. | Da, cu reguli clare. Îți arătăm ce date nu trimiți deloc unui AI, cum anonimizezi documentele, ce setări de confidențialitate activezi (inclusiv ca datele tale să nu fie folosite la antrenare) și când ai nevoie de un abonament pentru firme. E o parte importantă din lecția 4. | "dacă știi ce setări" trivialises secret profesional/GDPR; this is concrete and points to where it's taught. |
| 3 | Hero A h1 | Învață să lucrezi cu AI de la doi ingineri care construiesc sisteme AI la Adobe. | Învață să lucrezi cu AI de la doi ingineri care construiesc agenți AI la Adobe. *(or shorter:)* Învață AI de la doi ingineri care lucrează cu el zilnic la Adobe. | Repeats "AI", runs to 4 lines, and "sisteme" is vague. |
| 4 | Hero A lede | …și un proiect real, făcut pe munca ta. | …și un proiect real, aplicat pe cazurile tale. | Calque (still open from R1). |
| 5 | Pricing A sub | TVA inclus, sau 3 rate lunare de 1.000 lei | TVA inclus. Sau 3 rate lunare de 1.000 lei (3.000 lei în total). | Two separate facts; total transparency. (Also must wrap; see blocker 1.) |
| 6 | Pricing A fine print + FAQ | …abonamentul Claude Pro, cam 20 de dolari pe lună, pe durata cursului. | …abonamentul Claude Pro, cam 20 de dolari (aprox. 100 de lei) pe lună, pe durata cursului. | She thinks in lei. Verify the rate and VAT. |
| 7 | Pricing B CTA | Cere factură pe firmă | Cere factură proformă | Romanian B2B norm: companies pay from a proformă. |
| 8 | Pricing B company card | *(no refund line)* | + "Banii înapoi integral până după sesiunea 5" | Parity with the individual card. |
| 9 | FAQ Claude | …iar ce înveți se aplică și la ChatGPT sau Gemini. | …iar ce înveți se aplică și în ChatGPT sau Gemini. | Preposition: se aplică **în**. |
| 10 | FAQ invoice | …o adeverință de participare, pentru dosarul de formare profesională. | …o adeverință de participare. (Cursul nu este acreditat pentru ore de pregătire profesională continuă.) | Avoid implying INPPA/CECCAR credit. Change it if it *is* accredited. |
| 11 | Founder C | …într-o companie mare, unde contează siguranța datelor și ca oamenii să-l adopte. | …într-o firmă, acolo unde contează securitatea datelor și ca oamenii chiar să-l folosească. | Data protection is "securitate"; "să-l adopte" is corporate calque; "companie mare" excludes the persona. |
| 12 | Founders A + footer | …nu este afiliat cu Adobe Inc. | …nu este afiliat la Adobe Inc. și nu este susținut de Adobe. | "a se afilia **la**" is the standard construction; "susținut" closes the endorsement question a lawyer will ask. |
| 13 | Lesson 9 | …Sau în propria afacere, de la idee la primii clienți. | …Sau în propria afacere sau cabinet: pe munca de zi cu zi sau pe un serviciu nou pentru clienți. | Align with the Founders B track; owners of an existing firm aren't starting from an idea. |
| 14 | Curriculum A h3 | Ce construiești în 10 săptămâni | Ce vei ști să faci după 10 săptămâni | Outcome, not "build" (still open from R1). |
| 15 | Lesson 4 outcome | un flux între două aplicații, cu aprobarea ta, și planul proiectului final | o automatizare între două aplicații, care îți cere aprobarea, și planul proiectului final | "flux" is jargon. |
| 16 | Lesson 8 outcome | proiectul final asamblat | proiectul final, pus cap la cap | "asamblat" sounds translated. |
| 17 | Lesson 8 desc | Cum împarți o muncă mare în pași clari și pași de judecată, cu mai mulți agenți. | Cum împarți o muncă mare în pași fixi, pe care AI-ul îi urmează mereu la fel, și decizii, pe care le verifici tu. Cu mai mulți agenți. | "pași de judecată" is opaque. |
| 18 | Agent sub | Aprobă planul și urmărește-l cum lucrează singur. | Aprobă planul și urmărește cum lucrează singur. | Doubled clitic (still open from R1). |
| 19 | Agent plan 3 | Le potrivește cu extrasul de cont | Le compară cu plățile din extrasul de cont | Trade wording (still open). |
| 20 | Agent status | Neplătită | Nu apare în extras | Accurate: it may have been paid another way. |
| 21 | Agent result | 2 probleme găsite în 40 de secunde. De mână: cam 30 de minute. | 2 diferențe găsite în 40 de secunde. Manual durează cam 15 minute; la 200 de facturi pe lună, înseamnă ore întregi. | "de mână" is colloquial; the time claim is more credible to an accountant. |
| 22 | Explanation 1 | …nu știe ce s-a schimbat după antrenare. | …nu știe ce s-a schimbat de atunci. | Jargon (still open). |
| 23 | Explanation 2 | Modelul nu caută informația, o ghicește din tipare și o spune… | AI-ul nu caută informația: o ghicește după cum sună de obicei astfel de texte și o spune… | Jargon, and a colon reads better than the comma splice. |
| 24 | Format A | Tema, pe munca ta / …o parte e despre jobul tău. | Tema, pe cazurile tale / …o parte e despre meseria ta. | Calque + anglicism (still open). |
| 25 | Format A/B | …în grupul cursului. | …în grupul cursului de pe [WhatsApp / forum]. | Name the channel. |
| 26 | Hero B demo bar | Exemplu: un cabinet de avocatură | Exemplu: cabinet de avocatură | Shorter; stops the 3-line wrap on phone. |
| 27 | Closing A | Douăzeci de locuri, zece săptămâni, un sistem AI care rămâne al tău. | Douăzeci de locuri, zece săptămâni, un mod de lucru cu AI care rămâne al tău. | "sistem AI" is opaque to the persona. |
| 28 | Footer | *(no contact)* | Contact: [e-mail] · [telefon] · [adresă] + link „Politica de rambursare” | Expected by Romanian buyers; Mihaela wants a human to call. |

**Strings that are now good (keep as-is):**
- "AI-ul scrie repede. Și greșește fără să clipească."
- "AI-ul te poate scuti de ore întregi de muncă."
- "Același preț, două feluri de a plăti"
- "Un singur preț, fără costuri ascunse."
- the entire "E / Nu e pentru tine dacă" block
- the letter text after the context is added (Stimate domnule Popescu… Av. Ioana Marin)
- the lesson 0–3, 5, 6, 10 descriptions
- "Scrie-ne. Îți răspunde unul dintre noi, nu un robot, de obicei în aceeași zi."
