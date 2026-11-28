# Funnel review brief (shared by all reviewers)

ROOT = the `website/` folder this file sits in, one level up from `reviews/`.

## Product

"AI la lucru" is a live course in Romanian that teaches non-technical professionals to use AI at work. The audience is lawyers, accountants, marketers and small-business owners.
- 10 live sessions in 5 weeks, Tuesday and Thursday 19:00–20:30, from 2 February to 4 March 2027.
- Homework after each session, with written feedback.
- Price: 1,990 lei including VAT, or 2 × 995 lei.
- 20 seats; enrollment closes 31 January.
- **No money-back guarantee** (owner decision). Only the statutory 14-day withdrawal right for private individuals (OUG 34/2014).
- A completion certificate (certificat de absolvire), issued by LUCID LABS S.R.L. and not ANC-accredited, for anyone who hands in the final project.
- Teachers: Ștefan Uifalean and Mihai Niculai, engineers at Adobe.
- Seller: LUCID LABS S.R.L. Payments: Stripe (stubbed).
- Traffic: cold Meta and Google ads, about 85% on phones.

## The funnel under review

The landing page (`index.html`) has already been reviewed to 9/10. **This review is about the funnel after the landing page.**

1. **Lead capture.** The dialog asks for first name and email, an optional phone with its own call/WhatsApp consent, and an optional marketing opt-in. It also has a direct-buy link. The lab button has a "sau rezervă-ți direct locul" link. Two entry points: the lab's "Primește gratuit planul pentru …" button (`index.html`, `#planDialog`), and "Nu știi încă? / Nu ești gata?" in the price and closing sections, which open the dialog with job chips.
2. **`plan.html?p=<job>`.** Rewritten by profession experts; the content is in `funnel/plans/*.json` and embedded in the page. It is the lead magnet: 5 AI tasks per job, a copyable prompt, optional segmentation questions, an opt-in for later, and a bridge to the course. `&nou=1` shows the welcome state after sign-up, which needs localStorage data from the dialog.
3. **`inscriere.html`.** One-page checkout: full price or instalments, invoice to a person or a company (CUI), card or bank transfer (pro forma), terms, refund, Stripe. `?plan=rate` and `?factura=firma` preset the choices.
4. **`confirmare.html`.** After payment: .ics and Google Calendar, next steps, an onboarding question.
5. **`firma.html`.** Rebuilt from scratch. For when the employer pays: what stays in the company, the syllabus, a ready-made email to the boss, payment options, a pro forma request, team pricing ("preț special, stabilit împreună").
6. **`funnel/emails.md`.** 26 emails: nurture A, launch B, abandoned checkout C, after purchase D.

Strategy and data are in `funnel/README.md` and `reviews/funnel_research.md`. Shared code is in `funnel.css` (tokens, type scale `--fs-xs/s/m/l`) and `funnel.js` (the `COHORT` facts, a `track()` stub, a localStorage stand-in).

## How to see it

- **Screenshots:** `shots/funnel2/`.
  - `desk_<page>_NN.png` and `phone_<page>_NN.png` are full-page chunks, in order.
  - `dlg_*` show the sign-up dialog, opened from the lab and from outside it.
  - `lab_cta_*` shows the lab's sign-up button; `price_*` shows the price section's exit link.
- **Local server:** http://127.0.0.1:5180. For extra screenshots, run `python tools/snap.py OUTDIR name=/path?query,WxH` from ROOT/tools. It deletes its temporary Edge profile itself.
- **If you run your own headless browser,** delete its profile afterwards. The disk filled up once.
- **Do NOT edit site files.** Only write your review.

## Known and accepted (don't score down)

- **Stubs:** payments, the email tool, the ANAF lookup, booking, WhatsApp. Judge the UX they imply.
- **No portraits yet.**
- **Contact email and phone** still say `[domeniu]`.
- **Owner decisions:** no "not affiliated with Adobe" line; the Singularity claim; the early-bird bonus.

## Hard constraints

- Phone first. Romanian only.
- Palette: petrol #1B4651 and brass #E3B566, on cream/sand/white/ink sections. Fonts: Newsreader and Hanken Grotesk.
- Spacing on the 4/8px grid. Motion with custom easings only, and reduced motion respected.
- No fake testimonials or fake scarcity.
- The funnel pages don't have the landing page's one-screen rule, but on a phone each step must be easy to complete.

## Output (every reviewer)

Write `reviews/funnel1_<role>.md` with:
- a score out of 10;
- scores for your own criteria;
- a ranked list of issues, each with severity (blocker for 9 / important / nit), page, element and the exact fix;
- "what would make this a 9".

Reply in under 250 words with your scores and your top fixes.
