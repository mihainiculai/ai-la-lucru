# R3: Target-user re-review + Romanian copy edit

Persona: **Mihaela, 47, partner at a small law firm in Cluj**, with **[Dan, 52, accountant, Brașov]** notes where he'd react differently.

Sources:
- board.html: all strings, including the script.
- r3 desktop slices: desk_p3_07 (pricing) and desk_p3_10.
- r3 end-state slices: end_p3_03 (demos) and end_p3_04 (format and curriculum).
- r3 mobile slices: mobile_p3_01, 02, 06, 07, 13, 14 and 18. I did not open the other desktop, end-state or mobile slices.

---

## SCORE: 8/10 (R1 5 → R2 7 → R3 8)

This now meets the bar: **Mihaela would seriously consider buying.** She would most likely e-mail first ("Trimite un mesaj"), then pay once she sees real faces and names.

What got it here:
- the price block reads cleanly on her phone, with the refund promise above the price;
- the lawyer demo is legally clean;
- the confidentiality answer is concrete enough for a lawyer;
- every cost, including Claude Pro in lei, is on the page;
- the "Nu e pentru tine dacă…" list tells her this isn't a guru course.

What keeps it from 9:
- the founders are still placeholders. That's the client's task, but it's the biggest remaining trust lever;
- there are no exact course dates;
- the agent result is still half-hidden on phones.

---

## Round-2 blockers: status

| # | R2 blocker | Status | Notes |
|---|---|---|---|
| 1 | Pricing A cut off on phones | **Fixed** | mobile_p3_13: price, "TVA inclus. Sau 3 rate lunare de 1.000 lei (3.000 lei în total).", the list, the button and the Claude Pro line all fit at 390px. `.price-sub` now has `white-space: normal`. Moving the refund promise into its own box above the price is a real improvement: on phones she reads "Banii înapoi integral" before she sees 2.990. |
| 2 | "pot fi încheiate înainte de termen" | **Fixed** | Now "pot înceta înainte de termen". The letter text has no legal-term slips left. |

**Remaining blockers: none at design and copy level.**

### Pre-launch gates (client tasks, as agreed; listed so they don't get lost)
- Real names, photos, credentials with numbers and LinkedIn links for both founders.
- Confirm VAT registration ("TVA inclus" and "2.471 + TVA" both depend on it).
- State whether the course gives INPPA/CECCAR credit. Until that's known, see SHOULD FIX #3 for the copy.
- A practising lawyer and accountant sign off the demo facts.
- Real footer data: CUI, Reg. Com., e-mail, phone, plus a registered address.

---

## SHOULD FIX (none of these block a purchase)

1. **Agent result is hidden on phones.**
   - mobile_p3_06 shows the header cut at "Sta…".
   - The result column now holds the longest strings ("Diferență 90 lei", "Nu apare în extras"), so the actual finding only appears if you scroll the table sideways.
   - This is Dan's favourite demo, and he will look at it on his phone.
   - *Fix:* below ~480px, stack each row as "Dedeman · 2.340,00 / 2.430,00 · Diferență 90 lei", or drop the Factură/Plătit columns and keep Furnizor + Stare.
2. **Hero B loses its "Exemplu" label on phones.**
   - `.demo-label` is hidden at ≤520px (mobile_p3_02 shows only the dots and "Pauză").
   - A lawyer seeing a chat about 30 contracts with no "this is an example" tag may assume it's a real case; the lock note sits below the window.
   - *Fix:* keep the label, shortened to "Exemplu: cabinet de avocatură", and let it take the free space; or move it above the window.
3. **FAQ "Pot primi factură pe firmă?" still says "…pentru dosarul de formare profesională".**
   - Lawyers and accountants read "formare profesională" as continuing-education credit.
   - Until the client confirms accreditation, use: "Da. Primești și programa cursului și o adeverință de participare." Add the credit sentence only if it's true.
   - The same applies to "pentru dosar" on the company pricing card.
4. **Exact dates are still missing.**
   - "februarie 2027" plus "joi, 19:00–20:30" isn't enough to put it in a calendar, and Mihaela will want to check against court dates.
   - *Fix:* add one line to the hero facts or the pricing band: "Prima sesiune: joi, [data] · ultima: joi, [data]". Mention any break week, e.g. around Easter.
5. **What "Rezervă-ți locul" does is still unstated** (open since R1).
   - *Fix:* one line under the button: "Plătești pe pagina următoare, cu cardul sau prin transfer. Factura vine pe e-mail."
6. **Consistency nits:**
   - Format A says "grupul privat al cursului"; Format B says "Întrebări în grupul cursului". Use one name.
   - Ideally name the channel (WhatsApp, forum…).
7. **Founder C still says "într-o companie mare".** It excludes the persona; "într-o firmă" works for both a multinational and a cabinet.
8. **Two curriculum lines still open from R2:**
   - Lesson 4 title "AI legat de…" should be "AI conectat la…".
   - Lesson 8's "pași clari și pași de judecată" is still opaque (see table).
9. **Footer:**
   - Add a "Sediu: [adresă]" line and a "Politica de rambursare" link next to T&C.
   - Removing the SOL link is correct, as far as I know: the EU online-dispute (ODR) platform closed in July 2025. Keep the ANPC/SAL link.

### "tu" vs "dumneavoastră"
Unchanged position: **the client's choice, not a blocker.**
- The site voice uses "tu" consistently.
- The formal register appears only inside the lawyer's letter (6 occurrences, all correct).
- If they keep "tu", carry it into the e-mails, checkout and invoices.

---

## What Mihaela sees now, element by element

| Group | R3 verdict |
|---|---|
| Hero A | "Învață AI pentru munca ta, de la doi ingineri Adobe." Short and honest, a big improvement. Still her third choice because the faces are empty. |
| Hero B | Strong, and the safety note is now well placed. Loses the "Exemplu" tag on phones (SF #2). |
| Hero C | Still her favourite. |
| Who it's for | Still the best trust element. |
| Demos | Context is clean and convincing for a lawyer. "Catch the mistake" explanations are now in plain words. Agent: 8 rows, real reasons, a credible time claim ("15 minute… la 200 de facturi pe lună, ore întregi"). **[Dan]** He'd believe this one. |
| Format | "Tema, pe cazurile tale" reads naturally. The new colour key on B (Sesiune live / Temă / Feedback) helps. |
| Curriculum | "Ce vei ști să faci după 10 săptămâni" is the right frame. Lesson 9 now fits owners. |
| Founders | Copy is fine; content is pending. The disclaimer "Nu este afiliat la Adobe Inc. și nu este susținut de Adobe" is exactly what a lawyer looks for. |
| Pricing A | Clear on desktop and phone. The refund promise is prominent, the total is shown, Claude Pro is in lei. **Best version so far.** |
| Pricing B | Correct and consistent: refund on both cards, "Cere factură proformă". |
| FAQ | The confidentiality answer is now good enough for a lawyer. "cum oprești folosirea conversațiilor la antrenarea modelelor" is the specific she wanted. |
| Closing A | "un mod de lucru cu AI care rămâne al tău", and names in a readable font. Good. |
| Footer | Contact column added. Needs the address and refund-policy link. |

**Preferences (unchanged):**
- Hero C, with B's demo as the first block under it.
- Demo: Context for Mihaela, Agent for Dan.
- Who-it's-for A.
- Format B.
- Curriculum B.
- Founders A.
- Pricing A.
- FAQ B.
- Closing A.
- Footer A.

---

## Romanian copy check (round 3)

- **Diacritics:** clean. Only comma-below ș/ț, no cedilla forms (ş ţ), nothing missing ă/â/î, and correct „…” quotes.
- **Register:** consistent "tu"; "dumneavoastră"/"vă" appear only in the letter.
- **Applied R2 corrections read naturally.** I checked:
  - Hero A lede;
  - "pot înceta";
  - the confidentiality FAQ;
  - "de atunci" and "după cum sună de obicei astfel de texte";
  - "urmărește cum lucrează" and "Le compară cu plățile din extras";
  - "Nu apare în extras" and the new time claim;
  - "Tema, pe cazurile tale";
  - "securitatea datelor… chiar să-l folosească";
  - "nu este afiliat la… nu este susținut de";
  - "(3.000 lei în total)", "aprox. 100 de lei" and "se aplică și în";
  - "Cere factură proformă";
  - "un mod de lucru cu AI";
  - lesson 9.

### Remaining copy corrections

| # | Where | Current | Suggested | Why |
|---|---|---|---|---|
| 1 | FAQ invoice | …o adeverință de participare, pentru dosarul de formare profesională. | …o adeverință de participare. | Don't imply INPPA/CECCAR credit until confirmed. |
| 2 | Pricing B company card | Programa și adeverința de participare, pentru dosar | Programa și adeverința de participare | Same reason; "pentru dosar" adds nothing. |
| 3 | Lesson 4 title | AI legat de e-mail, calendar și documente | AI conectat la e-mail, calendar și documente | "conectat" is the natural word for apps. |
| 4 | Lesson 8 desc | Cum împarți o muncă mare în pași clari și pași de judecată, cu mai mulți agenți. | Cum împarți o muncă mare în pași pe care AI-ul îi face mereu la fel și decizii pe care le verifici tu, cu mai mulți agenți. | "pași de judecată" is opaque. |
| 5 | Founder C bio | …util într-o companie mare, unde contează… | …util într-o firmă, acolo unde contează… | Includes small firms. |
| 6 | Format B, Wednesday | Întrebări în grupul cursului | Întrebări în grupul privat al cursului | Match Format A. |
| 7 | Hero A h1 (optional) | Învață AI pentru munca ta, de la doi ingineri Adobe. | Învață să folosești AI în munca ta, cu doi ingineri de la Adobe. | "Învață AI" can read as learning the technology itself. "ingineri Adobe" is acceptable but "de la Adobe" is more natural. Keep the current one if the shorter line matters more. |
| 8 | Hero B demo bar | Exemplu: un cabinet de avocatură | Exemplu: cabinet de avocatură | Shorter, so it can stay visible on phones (SF #2). |
| 9 | Under "Rezervă-ți locul" (new) | — | Plătești pe pagina următoare, cu cardul sau prin transfer. Factura vine pe e-mail. | Answers "what happens when I click". |
| 10 | Hero facts / pricing band (new) | — | Prima sesiune: joi, [data] · ultima: joi, [data] | Lets her put it in a calendar. |
| 11 | Footer (new) | — | Sediu: [adresă] · Politica de rambursare | Expected legal and trust details. |
