# Good morning: what happened overnight

## Look at it first

1. **Before and after, side by side:** http://127.0.0.1:5180/versions/compare.html. It has a Desktop/Phone toggle. "Before" is the site as it was when you went to sleep.
2. **The live site:** http://127.0.0.1:5180/index.html. Try the lab, then "Primește gratuit planul", then the plan page, then "Rezervă-ți locul" and the checkout.
3. **An ad landing variant:** http://127.0.0.1:5180/index.html?pentru=contabil opens straight on the accountant demo.

These links only work on this computer, while the local server is running.

## What you asked for, and what was done

| You asked | Done |
|---|---|
| Founder credentials, both places, better formatting | Each credential sits on its own line, with the role first and the institution under it. Hero: full titles. Team section: job and master's, with Lucid Labs and Singularity in the bios. Ștefan now comes first in both places. |
| "E pentru tine?" looks bad | Two matched cards with aligned rows. The "Da" card is solid, the "Nu" card is outlined. |
| Scrolling inside the demo box | Fixed. No vertical scroll inside the box; on desktop, horizontal scroll only happens through the tabs and arrows. |
| Two live sessions a week, and the week must not feel empty | Tuesday and Thursday at 19:00, from 2 February to 4 March. The week view has two lanes, "Noi" and "Tu", and the "Noi" lane is filled every day (live, feedback, group). Tap a day to see what happens. It opens on today. |
| Curriculum tabs and lessons hard to scan | Five tabs, one per week, each showing two lesson cards. Each card has the lesson number, the day, the title, a description and a highlighted "Rezultat". |
| Delete the testimonials | Done. Publishing invented reviews is also illegal under EU rules. |
| Remove the colour switcher; keep B + petrol deep | Done. |
| Motion: impressive but professional | There is one signature moment: the headline rises, then a brass marker underlines "doi ingineri de la Adobe". The generic fade-ins are gone. Highlights slide between tabs and days. The week fills in day by day. Ticks draw themselves. The confirmation page plays a short sequence. Pages cross-fade into each other, with the logo morphing. Everything respects reduced-motion settings. |
| Deep research, then build the funnel | See `reviews/funnel_research.md` (cited data) and `funnel/README.md` (the plan, the stubs, the KPIs). Built: the lab sign-up, a plan page per profession (the lead magnet), a one-page checkout, a confirmation page with a real calendar file, and a company pack with a ready-written email for the boss. 26 Romanian emails are in `funnel/emails.md`. |
| 5–10 specialist reviewers, iterating to 9 | 8 reviewers ran 4 rounds (results below). |

## Reviewer scores

| Reviewer | Round 1 | Round 2 | Round 3 | Round 4 |
|---|---|---|---|---|
| Conversion and UX flow | 6.5 | 7.5 | 8.5 | **9** |
| Trust, pricing, legal | 6 | 7.5 | 8 | **9** |
| Romanian copy | 7.5 | 8.5 | 8.5 | **9** |
| Accessibility (WCAG 2.2 AA) | 7 | 8 | 8.5 | **9** |
| Mobile UX | 6.5 | 8 | 8.5 | **9** |
| Motion | 6.5 | 7.5 | 8.5 | **9** |
| Visual / art direction | 7 | 7.6 | 8.1 | 8.4, then **8.7** in round 5 |
| Target customers (4 personas) | 6 | 7.5 | 8.5 | 8.5 |

The two that aren't at 9 are each held back by things only you can provide:
- **Visual:** real portraits.
- **Personas:** portraits with surnames and LinkedIn links, the company identifiers, and a price for teams.

Every review is in `reviews/round*_*.md`. What changed each round is in `reviews/round*_changes.md`.

## What I need from you

1. **Names:** done (Ștefan Uifalean, Mihai Niculai). LinkedIn links added (linkedin.com/in/uifaleanstefan, linkedin.com/in/mihai-niculai). Still needed: a contact email and phone for the course.
2. **Photos:** two portraits, ideally 4:5. The page uses initials until then.
3. **Company data:** done (LUCID LABS S.R.L.). Payment processor: Stripe.
4. **Decisions:**
   - Early-bird bonus: 30 minutes 1:1 for anyone who enrolls by 17 January. It's on now; you can switch it off in `funnel.js`.
   - Weekend group answers: the week view promises them. Keep that only if you'll do it.
   - Price: done. 1,990 lei, or 2 × 995 lei (same total, so there's no cost of credit). It is updated on every page and in every email.
   - A price for teams (2–5 colleagues).
   - The schedule I assumed: Tuesday and Thursday 19:00, 2 Feb – 4 Mar, enrollment closing 31 Jan.
   - The FAQ now says the course uses only anonymised documents, so Claude Pro is enough. Claude Team (for real client documents) is optional, later.
5. **Before running ads:** have a lawyer check the T&C and privacy pages and the withdrawal form. You'll also need the official SAL pictogram, a cookie banner before the tracking pixels, and self-hosted fonts.

## Two things you should know

- **I kept two of your decisions against reviewer advice:** no "not affiliated with Adobe" line, and Mihai's "cel mai folosit agent AI intern de la Adobe" claim. The trust reviewer flags both; that's your call.
- **The C: drive filled up overnight.** Each headless screenshot left a temporary browser profile behind; 395 of them took 5.2 GB. I deleted only those folders, so there's about 5 GB free again, and the scripts now clean up after themselves.

## Where things are

- Site: `website/` (index, plan, inscriere, confirmare, firma)
- Funnel: `funnel/README.md`, `funnel/emails.md`, `reviews/funnel_research.md`
- Versions: `versions/before`, `versions/after`, `versions/compare.html`

## Update, 28 November: funnel review

Eight specialists ran 4 rounds on the funnel: lead popup, free plan, checkout, confirmation, company page and emails.

| Reviewer | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Conversion | 7.0 | 8.0 | 8.8 | **9** |
| Free-plan content | 7.5 | 8.5 | 8.5 | **9** (after the last fix) |
| Visual | 7.4 | 7.8 | 8.3 | **9** |
| Mobile | 7.0 | 7.8 | **9** | |
| Accessibility | 8.0 | 7.5 | 8.5 | **9** |
| Romanian copy | 7.5 | 8.0 | 8.5 | **9** |
| Trust and legal | 6.5 | 8.0 | 8.5 | **9** |
| Customer panel | 7.0 | 8.0 | 8.5 | **9** |

### Still needed from you or a lawyer before ads

- **IBAN**, for the bank-transfer details.
- **Team price** as a number. Right now it says "preț special, stabilit împreună".
- **Second instalment:** confirm Stripe charges it automatically.
- **Lawyer check:** the early-start wording (199 lei per session held), the start of the 14 days (from payment), the terms, withdrawal and privacy pages, the SAL pictogram, and a cookie banner before any tracking pixel.
- **CECCAR / UNBR:** whether the course counts toward their continuing-education hours.
- **Contact:** the email address and phone for the site.
