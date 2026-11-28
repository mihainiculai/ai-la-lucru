# Round 1: conversion and UX-flow review

Reviewer role: conversion-rate and funnel specialist (paid online courses).
Scope: index.html → lab → lead dialog → plan.html → inscriere.html → confirmare.html, plus firma.html, funnel.js and funnel.css.
Method: read funnel/README.md and reviews/funnel_research.md, all screenshots in shots/review1/, the HTML and JS of every page, and one extra capture (`index.html?pentru=contabil` at 390×844) to check the ad-variant behaviour.
Bar: a 9 means I would send cold Meta and Google traffic to it as-is. I have not penalised the stubs (payments, ESP, ANAF, Cal.com, WhatsApp) or the known company placeholders, only the UX they imply.

---

## 1. Overall score: 6.5 / 10

The funnel is the right shape for this market. It is honest, the lab is a genuinely good interactive asset, the plan page delivers real value right away, and the checkout is lean. It is not yet a 9 for cold traffic for four reasons:

- There is nothing on the page that a sceptical Romanian stranger can verify about the people behind it (no faces, a missing surname, no links).
- The only route to a lead runs through the lab. Anyone who skims to the price and leaves is lost.
- The strongest risk-reversal you have is a small grey line.
- The CTA vocabulary drifts between pages and sections.

## 2. Scores by criterion

| Criterion | Score | One-line reason |
|---|---|---|
| Clarity of the offer in 5 seconds | 7 | What, who teaches and the format are clear. When (date, 19:00) and the tangible outcome are missing above the fold. |
| Trust | 5.5 | Placeholder photo boxes dominate the desktop hero, "Ștefan [Nume]", no LinkedIn links, no proof substitute, and "fără costuri ascunse" sits next to an extra cost. |
| Lead-capture flow | 6.5 | The lab dialog and the instant plan page are excellent. There is only one entry point, and on phone the button doesn't say what you get. |
| Checkout friction | 7 | One page, email first, about 8 fields. On phone the trust and summary info is collapsed, the installment mechanics are unexplained and there is no help link. |
| CTA hierarchy and consistency | 6 | Four different labels lead to the same place, the sticky bar appears in only 2 of 9 sections, and firma.html has no way to enrol. |
| Objection handling | 7 | The FAQ covers the big six. Missing: "is there a free alternative?", equipment, missed sessions, what you get at the end. The refund rule is under-sold. |
| Mobile journey | 7 | Sections fit and the bottom-sheet dialog is good. Losses: the lab CTA has no context, the checkout summary is collapsed, and the .ics file is unreliable on Android. |

---

## 3. Ranked issues

Severity: **B** = blocker for 9, **I** = important, **N** = nit.

### B1. No human, verifiable faces (trust): index.html hero, #echipa, FAQ card, checkout summary
- On desktop the hero's right half is two 260×320 beige boxes with "Ș" and "M" (`.hero-photos .photo-box`). On phone the founders are initials in circles. The hero, #echipa and the footer all show "Ștefan [Nume]".
- For a cold Romanian visitor (37% distrust the merchant, per Cargus) with no testimonials, the founders' faces are the product's main trust asset.
- **Fix:**
  - Real photos in every `.photo-box`: hero, founders-mini, #echipa, the FAQ `.card.person` and the checkout `.faces`.
  - Fill in Ștefan's surname.
  - Wrap each founder name in #echipa in a LinkedIn link: `<a href="https://www.linkedin.com/in/…" rel="noopener">Mihai Niculae</a>`.
- The company placeholders are known, but the photos and the surname are not company data. Treat them as launch-blocking.

### B2. No proof substitute (trust): index.html #echipa
- You can't use testimonials, and shouldn't. You still need one verifiable piece of evidence that these two people teach well.
- **Fix:** a 60–90 s video in the #echipa section, with the two founders on camera explaining one real thing (e.g. the demo-2 "21% TVA" catch). Show it as a poster image with a play button in place of one photo box, so the section still fits one screen. Caption: "Un minut din lecția 1, așa cum o predăm." Load it lazily (`preload="none"`).
- If a video is impossible before launch, link Mihai's Singularity claim to anything public, and show Lucid Labs' website.

### B3. A lead can be captured only from inside the lab: index.html #pret, #final
- The strategy is "ads buy an email; email sells". Yet the dialog opens only from `#planOpen` inside `#carouselStep`. A visitor who taps "Vezi cursul și prețul", reads the price and hesitates has no soft exit. That is exactly the 98% the README plans for.
- **Fix:** add a secondary text link under the price card's `.guarantee` and under the closing button:
  `<button class="link" data-plan-open>Nu ești gata? Primește gratuit planul pentru meseria ta</button>`
  It opens the same `#planDialog`. When no profession has been chosen yet, show the 5 profession chips inside the dialog (one tap, required) above the name field. Tag the lead with `source: 'pret' | 'final'`.
- Don't add a popup. This is a pull, not a push.

### B4. The refund promise is under-sold, and the price headline contradicts the fine print: index.html #pret
- "Dacă renunți înainte de a șasea sesiune…" is the single best answer to Romanian fraud fear. It means you attend half the course risk-free. Today it is a 15px line with no date.
- Meanwhile the H2 says "Un singur preț, fără costuri ascunse", and the same card adds "Separat: abonamentul Claude Pro, cam 100 de lei pe lună". A careful reader will see that as the first broken promise.
- **Fix:**
  - H2: **"Un singur preț. Și jumătate de curs fără risc."**
  - Lede (replacing the 20-seats line, which already appears in the hero and the bar): **"Vii la primele 5 sesiuni. Dacă nu-ți folosește, ne scrii până pe 18 februarie și îți dăm toți banii înapoi, în 5 zile lucrătoare."**
  - Move Claude Pro into the `.incl` list as a neutral item: "Ai nevoie și de Claude Pro, cam 100 de lei pe lună, plătit direct la Anthropic."
  - On desktop the left column of #pret is empty below the H2 (see screen_desk_pret.png), so the guarantee can sit there at lede size.
- Repeat the same dated sentence on plan.html under the bridge CTA. It is missing there today.

### B5. The CTA vocabulary is inconsistent: all pages
- Today the same intent has different labels, and different intents share one:

  | Where | Label | Goes to |
  |---|---|---|
  | Nav pill | "Vezi cursul" | #pret |
  | Hero primary | "Vezi cursul și prețul" | #pret |
  | Price card, closing, sticky bar, plan bridge | "Rezervă-ți locul" | inscriere.html |
  | Hero secondary | "Încearcă și tu" | #demo |
  | Lab | "Primește planul gratuit" | dialog |

  "Vezi cursul" on the course page reads as "nothing new here".
- **Fix:** one verb per destination.
  - Anything that goes to #pret: **"Preț și înscriere"** (nav pill) and **"Vezi prețul și datele"** (hero).
  - Anything that goes to inscriere.html: **"Rezervă-ți locul"** (keep).
  - The lab: **"Încearcă gratuit, 2 minute"** (hero secondary, and the nav link "Încearcă și tu" → "Încearcă gratuit").
  - Lead: **"Primește planul gratuit"** (keep).

### B6. The sticky price bar covers only 2 of 9 sections: index.html `[data-bar]`
- `data-bar` is set only on #pentru-cine and #echipa. On phone, in #cum, #program and #intrebari (where buy intent forms), the only path to buy is the nav pill → #pret → button, which is two taps.
- **Fix:** add `data-bar` to `#intrebari`. On phone its content ends at about 630px, so it still fits one screen with the bar. Also add it to `#cum` if the planner card can lose 8–16px. Leave it off #demo, #program, #pret and #final.
- Add the start date to the bar copy so it pulls its weight: `<b>2.990 lei</b><span>Începem pe 2 februarie · 20 de locuri</span>`.

### I1. The hero doesn't say when: index.html `.facts`
- "Următoarea grupă: februarie 2027" is vague. "Marți și joi, 19:00" (after work, the key time objection for lawyers and accountants) appears only inside the interactive week view on Tuesday and Thursday, and on the other pages.
- **Fix:** `.facts` → `<span><strong>Începem marți, 2 februarie</strong></span><span>Marți și joi, 19:00–20:30, online</span><span>20 de locuri</span>`. It fits on the same two lines on phone.
- In #cum, step 1 should read "Marți și joi, 19:00, live".

### I2. Ad variants don't do what the README promises: index.html `?pentru=`
- The README says `?pentru=contabil` "opens straight on the lab". The code only swaps the hero lede and pre-renders the lab three screens down. The H1 and both buttons stay generic (verified at 390×844). An ad that shows the invoice-reconciliation agent lands on "Învață să lucrezi cu AI…" with an "Încearcă și tu" button.
- **Fix (keeps the founders-first hero):**
  - When `LEDE[pentru]` is set, also relabel the hero secondary CTA: `$('#top .btn.ghost').textContent = 'Vezi 3 exemple pentru ' + F.PROFS[pentru].plural`.
  - For demo-angle ads, use `?pentru=contabil#demo`, which already scrolls to the lab with the profession pre-selected.
  - A/B test hero-first against #demo-first per ad set.
  - Correct the README sentence.

### I3. On phone the lab CTA doesn't say what the plan is: index.html `.lab-cta`
- At under 600px, `.lab-cta p { display: none; }` hides "Primești planul: 5 sarcini…". The visitor sees only "Primește planul gratuit". Which plan?
- **Fix:** make the label dynamic, `Primește gratuit planul pentru ${F.PROFS[curKey].plural}` (it fits at 390px for "contabili" and "avocați"; use "planul tău" as the fallback for marketing and altceva). Or show the line at 14px above the button instead of hiding it.

### I4. firma.html is a dead end
- There is no link to inscriere.html anywhere on the page. "Cum se plătește → 1. Cu cardul firmei: la înscriere alegi «Pe firmă»" is plain text.
- **Fix:**
  - In the hero cluster and after "Cum se plătește", add `<a class="btn" href="inscriere.html?factura=firma">Rezervă-ți locul, plătește firma</a>`. inscriere.html already reads `factura=firma`.
  - Make "la înscriere" in step 1 a link.

### I5. The boss email has no deadline, and there's no one-tap send on phone: firma.html #email
- A manager's approval takes days, but the email never mentions that enrolment closes on 31 January. Copy-to-clipboard on a phone is also clumsy.
- **Fix:**
  - Add to MAIL: "Înscrierile se închid pe 31 ianuarie, iar grupa are 20 de locuri; cu o proformă, locul se păstrează 3 zile lucrătoare."
  - Add a second button: `<a class="btn ghost sm" href="mailto:?subject=…&body=…">Deschide în e-mail</a>`, built with `encodeURIComponent` from MAIL with the page URL substituted.
  - Add og:title, og:description and og:image to firma.html (and index.html), so the link forwarded on WhatsApp or Teams shows a proper preview card. None of the pages has og tags today.

### I6. The proforma form on firma.html can't actually reserve anyone
- It collects CUI, company name, email and seat count, but not who is attending. The success text doesn't say the seat is held (unlike checkout's "Locul e rezervat 3 zile lucrătoare"), and nothing routes to confirmare.html.
- **Fix:**
  - Add a "Numele participantului (sau ale participanților)" field (a textarea when seats > 1).
  - Success text: "Gata. Proforma ajunge azi pe e-mail. Păstrăm locul (locurile) 3 zile lucrătoare."
  - Since 5 seats is 25% of the cohort, cap the select at 3 and send larger requests to the "scrie-ne" line.

### I7. On phone the checkout hides its own reassurance: inscriere.html
- At under 900px everything that sells (dates, what's included, the founders, Claude Pro) is inside the collapsed "Comanda ta: 2.990 lei" toggle. Leads arriving from email in another browser see a bare form.
- **Fix:** under the H1, add a static one-line strip that is always visible on phone: "2 februarie – 4 martie · marți și joi, 19:00 · bani înapoi până pe 18 februarie". Keep the toggle for the detail.

### I8. The installment option hides its mechanics: inscriere.html `plan=rate`
- "1.000 lei acum, apoi peste o lună și peste două luni" doesn't say how the later payments happen or what the total is. That is only revealed on confirmare.html. People hesitate on the unknown.
- **Fix:** the `small` text becomes "1.000 lei acum, apoi încă două rate, retrase automat de pe același card. Îți scriem cu 3 zile înainte. Total 3.000 lei." If the plan is rate and the method is transfer, the line becomes "Primești câte o proformă pentru fiecare rată."

### I9. There's no help exit at the point of payment: inscriere.html `.pay-box`
- Hesitation peaks at the pay button and there is no contact. The footer has only a placeholder email.
- **Fix:** below `.secure`, add `<p class="muted small">Ai o întrebare înainte să plătești? <a class="link" href="https://wa.me/40…">Scrie-ne pe WhatsApp</a>, îți răspunde Ștefan sau Mihai.</p>`.
- Do the same on the landing FAQ card. Its "Scrie-ne" is a `mailto:` today, which on a phone opens a mail app most people don't use. Make WhatsApp the primary link there and email the secondary.

### I10. The checkout can't close: inscriere.html `!F.enrollOpen()`
- After 31 January only `#closeLine` changes. The form and "Plătește 2.990 lei" still work, which is a real problem once launch email B8 links there.
- **Fix:** when enrolment is closed, hide `#form` and the summary, and show a waitlist form with email only ("Anunță-mă la grupa următoare", tracked as `waitlist`). Apply the same switch to the #pret card and the sticky bar on index.html.

### I11. The confirmation page misleads late buyers and Android users: confirmare.html
- Step 3 says "Cu o săptămână înainte de start: Ghidul video…". The research expects up to half of buyers in the last 1–2 weeks, and anyone who pays on 30 January is already inside that week.
- "Fișierul merge în Google Calendar…": on Android, a downloaded .ics usually does not open in the Google Calendar app.
- **Fix:**
  - Step 3 label: "Imediat după înscriere sau, cel târziu, pe 26 ianuarie".
  - Add a second button: `Adaugă în Google Calendar`, linking to `https://calendar.google.com/calendar/render?action=TEMPLATE&text=AI%20la%20lucru&dates=20270202T170000Z/20270202T183000Z&recur=RRULE:FREQ%3DWEEKLY;BYDAY%3DTU,TH;COUNT%3D10&details=…`.
  - Keep the .ics for iPhone and Outlook.

### I12. The lead dialog has no privacy link: index.html `#planDialog .dlg-fine`
- The marketing disclosure is honest, but there is no link to the privacy policy at the moment of capture. That is a GDPR expectation and a trust cue.
- **Fix:** append "Vezi <a href="confidentialitate.html">cum folosim datele</a>." to `.dlg-fine`. The README already flags whether a separate opt-in tick is needed; get the lawyer's answer before launch.

### I13. Missing objections in the FAQ: index.html `FAQ`
- **Fix:** add or replace up to 2 entries, keeping 6–7 visible so the section fits one screen.
  - Swap "Ce este Claude…" for a merged entry, **"Nu găsesc asta gratis pe YouTube?"**: "Găsești bucăți. Aici le aplici pe munca ta, cu feedback scris de la noi la fiecare temă și un proiect care merge la final. Principiile merg și în ChatGPT; folosim Claude, cam 100 de lei pe lună, pentru că are acum cele mai bune unelte pentru agenți."
  - Add **"Ce-mi trebuie ca să particip?"**: "Un laptop cu Windows sau Mac și internet. Zoom merge și de pe telefon, dar temele le faci pe laptop."
  - Make sure "Dacă lipsesc la o sesiune?" is answered in the time entry: "Primești înregistrarea în aceeași seară."

### I14. The plan page asks its questions too late: plan.html `#intrebari`
- The 4 segmentation questions sit after the petrol sales bridge, where scroll depth has dropped off, yet they drive the firma branch.
- **Fix:** move `#intrebari` between the 5 tasks/rule section and the bridge, and retitle it "Ca să-ți trimitem doar ce te ajută: 4 întrebări, 20 de secunde".

### N1. index.html hero CTAs aren't tracked
- "Vezi cursul și prețul" and "Încearcă și tu" have no `data-cta`, so the ad-variant A/B test will be blind on the two highest-traffic buttons.
- **Fix:** add `data-cta="hero-pret"` and `data-cta="hero-lab"`, and send `track('cta_click')` for in-page anchors.

### N2. inscriere.html address takes 3 fields
- **Fix:** one `Adresa completă (pentru factură)` field plus a `Județul` `<select>` of the 42 counties. A select is faster than typing on phone and avoids typos on the e-Factura.

### N3. inscriere.html WhatsApp tick doesn't depend on the phone number
- The WhatsApp tick shows even with the phone field empty.
- **Fix:** show `label.tick` only once `#phone` has 9 or more digits.

### N4. "Certificat de participare" (firma.html) vs "adeverință de participare" (FAQ)
- **Fix:** pick one. "Certificat de participare" is the clearer word for HR.

### N5. Founder order flips between sections
- The hero lists Ștefan first; #echipa lists Mihai first.
- **Fix:** use the same order everywhere.

### N6. index.html desktop #pret
- The left column is empty under the H2. B4 fills it.

### N7. inscriere.html `[procesator]`
- When the processor is chosen, show its logo and the Visa/Mastercard/Apple Pay/Google Pay marks next to the pay button. Romanian buyers look for the Netopia or Stripe badge.

---

## 4. What would make this a 9 (minimal set)

1. **Faces and proof:** real photos everywhere, Ștefan's surname, LinkedIn links, and one 60–90 s founder or lesson clip in #echipa (B1, B2).
2. **A second capture route:** "Nu ești gata? Primește gratuit planul pentru meseria ta" under the price card and the closing button, opening the existing dialog with profession chips (B3).
3. **Risk reversal as the headline:** "Vii la primele 5 sesiuni…", dated, on #pret, plan.html and the checkout strip. Remove "fără costuri ascunse" and list Claude Pro openly (B4, I7).
4. **One CTA vocabulary, and the bar where intent forms:** relabel the nav pill and hero buttons, add `data-bar` to #intrebari, and put the date in the bar (B5, B6).
5. **When, above the fold:** "Începem marți, 2 februarie · marți și joi, 19:00–20:30" (I1).
6. **Ad message-match:** a profession-specific hero secondary CTA and `#demo` links for demo-angle ads (I2), plus hero CTA tracking (N1).
7. **No dead ends:** an enrol button on firma.html, a deadline in the boss email, a WhatsApp link at the pay button, installment mechanics spelled out, and a closed state for checkout (I4, I5, I8, I9, I10).

With 1–5 done and the owners' company data filled in, I would score it 8.5. With 6–7 done as well, it is a 9 I'd put paid traffic behind, then let the 1,500–2,500 lei December test decide the rest.
