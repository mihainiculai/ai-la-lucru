# Round 3: conversion and UX-flow re-score

Inputs: reviews/round2_changes.md, shots/review3/, and a fresh read of index.html, plan.html, inscriere.html, confirmare.html and firma.html. I did not run headless Edge this round.

As before, I did not score down the owner decisions or the pending owner data: portraits, surnames, LinkedIn, company identifiers, processor, legal pages and the WhatsApp number.

## Overall: 8.5 / 10 (R1 6.5, R2 7.5)

All seven round-2 blockers are fixed, and I verified each one in code:
- The opt-in box sits above the submit button.
- Leads who didn't tick it get a second chance on plan.html.
- The dialog opened from outside the lab has no job preselected, and choosing one is required.
- The price card has a "not ready" exit.
- Ad variants relabel the hero's second button.
- The lab button names the plan.
- The plan bridge carries the guarantee.
- The confirmation page has an Android calendar path.

Putting the guarantee in the pricing lede ("Primele cinci sesiuni sunt fără risc") is a strong change.

| Criterion | R2 | R3 |
|---|---|---|
| Clarity of the offer in 5 seconds | 8 | 8.5 |
| Trust (pending owner data excluded) | 7.5 | 8 |
| Lead-capture flow | 6.5 | 8.5 |
| Checkout friction | 8.5 | 8.5 |
| CTA hierarchy and consistency | 7.5 | 8.5 |
| Objection handling | 8 | 8.5 |
| Mobile journey | 8 | 8.5 |

## Remaining blockers for 9

Two small issues remain. Together they are about 10 minutes of work.

### 1. Both new capture links read as "la" on screen
- The links are "Nu știi încă? **Ia** gratuit planul…" (#pret) and "Te mai gândești? **Ia-ți** gratuit planul…" (#final).
- In Hanken Grotesk a capital I looks the same as a lowercase l. In screen_phone_pret.png and screen_phone_final.png they read as "la gratuit" and "la-ți gratuit", which looks like a typo.
- These are the two soft exits the lead engine depends on.
- **Fix:** start both links with a word that can't be misread.
  - #pret: `Nu știi încă? Primește gratuit planul pentru meseria ta`
  - #final: `Te mai gândești? Primește gratuit planul pentru meseria ta`

### 2. Clicks on the hero and on the plan links are recorded under the wrong names
- index.html line ~1325 sends every `[data-cta]` click as `cta_enroll`. That now includes `hero` (which goes to #pret) and `hero-demo` (which goes to the lab).
- `cta_enroll` is the "intent to buy" event in the README. Mixing in scroll and lab clicks inflates it and corrupts any Meta or GA4 optimisation built on it.
- Separately, leads from the #pret link are tagged `source: 'closing'`, because `source` only distinguishes "lab" from everything else.
- **Fix:**
  - Send `F.track(a.getAttribute('href').startsWith('inscriere') ? 'cta_enroll' : 'cta_click', { where: a.dataset.cta })`.
  - In `openPlan(fromOutside, src)`, store `src` from the clicked button: add `data-src="pret"` or `data-src="final"` to each link, and pass it into the `lead` event.

## Not blocking (polish)

- **Long lab button for marketing.** It wraps to two lines: "Primește gratuit planul pentru oameni de marketing". Use "…planul pentru marketing" instead.
- **Plan page, task 1 on phone.** The title "Răspunsuri la întrebările clienților" still breaks into four short lines beside the lesson tag (phone_plan_00.png). Tasks 2–5 wrap the tag under the title; task 1 doesn't.
- **Landing after 31 January.** The landing page has no closed state. Checkout and firma block purchases correctly, but index.html still says "Rezervă-ți locul". Swap the CTAs for a waitlist before cohort 2 traffic.

With fixes 1 and 2 done, and the owners' portraits and company data in place, this is a 9. I'd send paid traffic to it.
