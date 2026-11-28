# The funnel: what it is, why, and what is still a stub

Research behind it: `website/reviews/funnel_research.md`. Email copy: `website/funnel/emails.md`.

## Why this shape

Three findings from the research decided the shape.

1. **Direct purchase is too small to carry the funnel.** Maven's own target for a cohort page is 1–2% of visitors enrolling, and about 0.5% before you have testimonials. That is for warm traffic. Cold Meta traffic at 2,190 lei will convert below that.
2. **Ads should buy an email address; email and the real deadline should sell.**
   - Education landing pages turn a median 8.4% of visitors into leads (Unbounce, 41k pages).
   - About 2–4% of leads go on to buy (Maven, Kajabi).
   - Up to half of cohort enrollments arrive in the last 1–2 weeks before the start (Maven).
   - A fixed start date and a 20-seat cap are an *honest*, external deadline. Fake timers are illegal in the EU, and research shows they don't work anyway.
3. **In Romania, trust is the bottleneck, not cleverness.**
   - 41.7% of people who pay cash on delivery do so out of fear of fraud, and 37% because they distrust the merchant (Cargus/Visa, n=1,002).
   - So the page shows named founders, a full syllabus, the legal 14-day withdrawal right next to the pay button, company invoicing and ANPC/SAL. (Owner decision, 28 Nov: no money-back guarantee.)

## The flow (all built, click through it)

```
Ad (?pentru=contabil)  →  index.html opens straight on the lab for that job, with a matching subtitle
                              │
           ┌──────────────────┴───────────────────┐
           ▼                                      ▼
   Lab: 3 demos → "Primește planul gratuit"   "Rezervă-ți locul" (price card, sticky bar, closing)
           │   (first name + email, in a dialog)          │
           ▼                                              ▼
   plan.html?p=contabil&nou=1                      inscriere.html  (one page)
   - the personalised plan, shown right away         - email first (abandoned-checkout capture)
   - "Încearcă azi": a copyable prompt                - full price or 2 × 1.095 lei  
   - 4 optional one-tap questions (segmentation)      - invoice to me / to a company (CUI)
   - bridge to the course + 15-min call / WhatsApp    - card or bank transfer (pro forma)
           │                                          - withdrawal right at the button, Claude Pro cost  
           ▼                                                  │
   Email: nurture A0–A8, then the dated launch B1–B8          ▼
   (abandoned checkout C1–C3)  ───────────────────►   confirmare.html
                                                       - real .ics calendar file with all 10 sessions
   firma.html: the company pack, an email for the      - what happens next, onboarding question
   boss (copy button), pro forma request
```

Direct purchase stays one tap away from everywhere, and the lab stays optional, as you decided.

## Pages

| Page | What it does |
|---|---|
| `index.html` | Landing. New: the lab sign-up, links to checkout, the close date, the company link, `?pentru=` ad variants |
| `plan.html?p=…` | The lead magnet: 5 tasks per job. What you give the AI, what you get, and what **you** check. Linked to the lessons |
| `inscriere.html` | One-page checkout, about 8 fields, no account |
| `confirmare.html` | After payment or a pro forma request. Calendar download, next steps |
| `firma.html` | For people whose employer pays. Ready-made email for the boss, pro forma request |
| `funnel.js` | Shared facts (dates, price, seats, withdrawal line, bonus) in one `COHORT` object, tracking stub, storage |
| `funnel.css` | Same tokens as the landing page, palette B + Petrol deep |

## Stubs: what is fake right now and what replaces it

| Stub | Replace with |
|---|---|
| Lead form saves to `localStorage` | An email tool (MailerLite/Brevo/Kit): a form API call, tags by `prof` and the answers |
| "Pay" goes straight to `confirmare.html` | **Stripe** (chosen) hosted checkout. Netopia offers 3–4 interest-free instalments (Oney) on ordinary debit cards. Stripe can charge 2 × 1.095 lei to a saved card |
| CUI "Completează" shows a toast | ANAF's public CUI lookup, behind a tiny server function |
| "Programează 15 minute" and WhatsApp show a toast | Cal.com link (cap it at a few slots a week) and a `wa.me/40…` link |
| `track()` writes to `dataLayer` and the console | GA4 + Meta Pixel and Conversions API. Event names are already in place: `landing_view`, `lead_form_open`, `lead`, `plan_view`, `lead_answers`, `cta_enroll`, `checkout_view`, `checkout_email`, `purchase`, `proforma_requested`, `calendar_download` |
| Seat counter hidden (`seatsLeft: null`) | Set `COHORT.seatsLeft` from real sales. Only show it when it's true |
| Footer `[Firma SRL]`, CUI, email, phone | Your real company data. Required before ads, and a trust signal |
| Terms / withdrawal-right links | Real pages. The T&C need the 14-day withdrawal info (OUG 34/2014); have a lawyer check them |

## Claude for students: how we provide it

Decided with the owners: the subscription is included in the price, for **2 months**, so nothing has to fit a tight billing window.

- **Create the Claude Team workspace on Tue 26 Jan 2027**, a week before the start. The setup check runs on the real account, and lesson 1 has full features. The account has to be created from a company-domain email (a Lucid Labs address, not Gmail).
- **Settings before inviting:** Organization settings → Identity and access → add gmail.com, yahoo.com, hotmail.com and similar as allowed domains. Enable the connectors (Gmail, Drive, Calendar), skills with code execution and file creation, skill sharing, Cowork, and member self-export of chats. Test one Gmail invite first.
- **Invite** every student on the email they enrolled with (bulk add), one Standard seat each, about $25/month + VAT. Anyone who pays after 26 Jan is invited the same day.
- **Tell students to pick "keep both accounts"** when accepting, never "move": a move puts their personal history into our workspace and cannot be undone.
- **Last session (Thu 4 Mar):** remind everyone to export their chats and save their skills and files by 26 Mar.
- **Reduce the seats before the second renewal (about 26 Mar).** Otherwise a third month is billed.

## Decisions waiting for you

1. **Early-bird bonus** (on by default, easy to turn off): enroll by **17 January** and get a **30-minute 1:1 to plan your final project**. A bonus instead of a discount keeps 2,190 lei intact and avoids Romania's "lowest price in the last 30 days" rule. To turn it off, set `bonus.enabled: false` in `funnel.js`.
2. **Enrollment close: Sunday 31 January, 23:59.** That is two days before the first session.
3. **Weekend group answers.** The week view promises "Răspundem în grup și în weekend". Keep that only if you will actually do it.
4. **Optional 15-minute calls** with engaged leads. Maven instructors report very high conversion after a call, and 20 seats makes it affordable. Cap the calls per week.
5. **The marketing-consent wording** in the plan dialog. It discloses the follow-up emails. A lawyer should confirm whether you need a separate opt-in tick box.

## KPIs to watch (targets from the research)

| Step | Target |
|---|---|
| Meta link CTR | ≥ 1% |
| Cost per lead | ≤ 35 lei |
| Visitor → lead | 8–12% |
| Lab start → lead | ≥ 35% |
| Lead → buyer by close | ≥ 2% (stretch 4%) |
| Checkout start → paid | ≥ 45% |
| Withdrawals within 14 days | ≤ 10% |

For 20 seats, plan on roughly 800–1,200 leads and 15,000–25,000 lei of ads. Test with 1,500–2,500 lei in December before committing.

**At 2,190 lei** (1,810 lei without VAT), 20 seats bring in about 36,200 lei net. Two months of Claude Team (about $50 per student, about 225 lei) take about 4,500 of that, which leaves about 31,700 lei. The ad budget above would eat half or more of it, so the cost per enrolled student has to stay under about 800 lei. Watch cost per lead closely in the December test.
