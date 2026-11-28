# Round 2: conversion and UX-flow re-score

Inputs: reviews/round1_changes.md, every screenshot in shots/review2/, and a fresh read of index.html, plan.html, inscriere.html, confirmare.html and firma.html.

I have not scored down:
- the owner decisions: no non-affiliation line, the Singularity claim, the guarantee kept as one line, and the hero credentials;
- the pending owner data: portraits, surnames, LinkedIn, company identifiers, processor, legal pages, SAL pictogram, WhatsApp number.

## Overall: 7.5 / 10 (round 1: 6.5)

Most of the round-1 fixes landed well:
- The start date and the 19:00 slot are above the fold.
- "Tot ce plătești, spus de la început" now matches what the card shows.
- The checkout explains how instalments work, has a help link and closes after the deadline.
- firma.html now has an enrolment button.
- The sticky bar covers the FAQ.

What still keeps this from a 9 is mostly the lead engine. One change made it weaker: the marketing opt-in is now an unticked box placed *under* the submit button. That decides how many leads the nurture and launch emails can reach, and those emails are where the README expects most sales to come from.

| Criterion | R1 | R2 | Why |
|---|---|---|---|
| Clarity of the offer in 5 seconds | 7 | 8 | What, who, when and the format are all on the first phone screen. |
| Trust (pending owner data excluded) | 5.5 | 7.5 | The cost contradiction is gone, and the refund and 14-day withdrawal are stated at the button. Faces are still owner-pending. |
| Lead-capture flow | 6.5 | 6.5 | Second path added, but the opt-in placement starves email, and the outside-lab dialog defaults to "Avocat". |
| Checkout friction | 7 | 8.5 | Dates in the header, instalments explained, WhatsApp exit, closed state. |
| CTA hierarchy and consistency | 6 | 7.5 | "Vezi prețul" in the nav and the bar on #intrebari are good. The hero secondary and the phone lab CTA are still vague. |
| Objection handling | 7 | 8 | The FAQ data rules and the refund date and hour are precise. The plan page bridge still has no guarantee. |
| Mobile journey | 7 | 8 | The carousel holds a steady height, the dialog is solid, and the checkout header carries the facts. |

---

## Remaining blockers for a 9 (each with the exact fix)

### 1. The marketing opt-in is placed where most people won't see it, and they get no second chance
- In `#planDialog` the `label.dlg-tick` comes **after** `#planSubmit`. On a phone the bottom sheet is submitted before the box is ever read. "Planul îl primești oricum" then tells people they don't need it.
- Nothing on plan.html asks again.
- Keeping the box unticked is right legally. Its placement is a conversion choice. With A1–A8 and B1–B8 reaching perhaps 20–30% of leads instead of 60%+, the 2% lead-to-buyer target is out of reach.
- **Fix:**
  1. Move `label.dlg-tick` above `#planSubmit`, directly under the email field. Rewrite it around the benefit:
     "**Da, ține-mă la curent cu grupa din februarie**: un exemplu util pe săptămână și data deschiderii înscrierilor. Cel mult două e-mailuri pe săptămână."
     Keep it unticked, and keep "Planul îl primești oricum" under the button.
  2. On plan.html, when `nou=1` and `lead.marketing !== true`, add one line to `#welcome`, followed by a button:
     "Vrei și invitația la grupa din februarie?" `<button class="btn sm" id="optIn">Da, trimite-mi-o</button>`
     On click: `F.store.set('lead', {...lead, marketing: true}); F.track('lead_optin_late')`, then replace the button with "Gata, ești pe listă."
  3. Add `marketing_optin_rate` to the README KPI table, with a target of at least 55% of leads.

### 2. The dialog opened from outside the lab pre-selects "Avocat" for people who never chose
- `curKey` starts as `'avocat'` (`renderProf('avocat')`). `openPlan(true)` then checks the radio matching `curKey`.
- So a visitor who never opened the lab and taps "Nu ești gata?" sees **Avocat already selected**. If they don't notice, they get the lawyer plan and the lawyer email track.
- **Fix:**
  - Add `let picked = false;` and set it to `true` in the picker click handler and in the `?pentru=` branch.
  - In `openPlan(true)`, only pre-check when `picked`; otherwise clear every `input[name=dprof]`.
  - In submit, when `!$('#dlgProf').hidden` and nothing is checked, show "Alege meseria, ca să-ți facem planul potrivit." and focus the first chip.

### 3. There's no soft exit where the hero CTA lands (#pret)
- "Vezi cursul și prețul" jumps straight to #pret. That is the moment of price hesitation, but the only "Nu ești gata?" link is two sections further down, in #final.
- On phone #pret already fills the screen (the card ends at about 818 of 844px).
- **Fix:**
  - Delete the #pret lede "Doar 20 de locuri, ca să avem timp pentru fiecare." It is already in the hero, the sticky bar and #final, and removing it frees about 56px.
  - Put the same `text-btn` directly under `.price-card`: `<p class="not-ready"><button type="button" class="text-btn" data-plan-open>Nu ești gata? Primește gratuit planul pentru meseria ta</button></p>`.
  - Bind both buttons with `$$('[data-plan-open], #planOpen2')`, and track `source: 'pret'`.

### 4. The ad variants still don't match the ad, and the hero CTAs aren't measured
- `?pentru=contabil` still changes only the lede. "Încearcă și tu" stays generic, and the README still says the page "opens straight on the lab".
- The two hero buttons, the most-clicked on the page, have no `data-cta`. You can't A/B test or tune paid traffic without them.
- **Fix:**
  - In the `if (LEDE[pentru])` branch, add `$('#top .btn.ghost').textContent = 'Vezi 3 exemple pentru ' + F.PROFS[pentru].plural;`.
  - Use `?pentru=X#demo` for demo-angle ad sets.
  - Add `data-cta="hero-pret"` and `data-cta="hero-lab"` to the hero buttons, and route all `[data-cta]` clicks to `F.track('cta_click', {where})`, not only enrol links.
  - Correct the README line.

### 5. The phone lab CTA still doesn't say what you get
- At under 600px, `.lab-cta p { display: none; }` leaves a bare "Primește planul gratuit". It is the main lead button, on the main device.
- **Fix:** in `renderProf`, set
  `$('#planOpen').textContent = curKey === 'altceva' || curKey === 'marketing' ? 'Primește gratuit planul tău' : 'Primește gratuit planul pentru ' + F.PROFS[curKey].plural;`
  It fits at 390px for "avocați", "contabili" and "antreprenori".

### 6. The lead-to-buy bridge on plan.html has no risk reversal
- plan.html is where email clicks land. Its "Rezervă-ți locul" has no guarantee next to it, while the landing card, the checkout and the confirmation page all have one.
- **Fix:** under the `.cluster` in the bridge, add `<p class="small">Dacă renunți înainte de a șasea sesiune (joi, 18 februarie, la 19:00), îți dăm toți banii înapoi.</p>`, filled from `C.refund`.

### 7. The confirmation page promises something Android doesn't do
- "Fișierul merge în Google Calendar, Outlook și pe iPhone" is unreliable on Android, where most Romanian phone traffic is. Missed early sessions feed refunds before session 6.
- **Fix:**
  - Add a second button: `<a class="btn ghost sm" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=AI%20la%20lucru%3A%20sesiune%20live&dates=20270202T170000Z/20270202T183000Z&recur=RRULE:FREQ%3DWEEKLY%3BBYDAY%3DTU,TH%3BCOUNT%3D10">Adaugă în Google Calendar</a>`.
  - Change the copy to "Fișierul merge în Outlook și pe iPhone; pe Android, folosește butonul Google Calendar."

---

## What a 9 needs

Fixes 1–3 are the lead engine. Together they are worth more than everything else left. Fixes 4–7 are small, under an hour of work combined.

With all seven done, and the owner's portraits and company data in place, I would score this a 9 and put the December test budget behind it.
