# Round 1: what changed, and what was declined

## Applied

**Copy**
- 43 of the native copywriter's 46 replacements.
- Instalments disclosed at checkout.
- "Tot ce plătești, spus de la început." replaces "fără costuri ascunse".
- "certificat de participare" everywhere.
- The bonus no longer clashes with "sesiune".
- Plan, firma and checkout calques fixed.

**Demos (persona panel)**
- Lawyer demo: now a commercial lease ("spațiul firmei").
- Accountant demo: VAT tied to a VAT-paying company; the PFA files the Declarația unică.
- Business-owner agent: quote requests instead of e-shop orders.
- Hidden phone values are written into the status text.
- "Lead ads" replaces "Video Reels".
- The LinkedIn CTA now says "Linkul e în primul comentariu".
- The returns exception for made-to-measure goods is mentioned.
- The lawyer plan follows its own data rule.

**FAQ**
- Client data: three precise rules (anonymise, training off, Claude Team with a data processing agreement).
- Refund: date and hour; with instalments you stop paying the rest.

**Pricing**
- Ticks sit beside the card; the card holds price, CTA, guarantee and small print. Top-aligned.
- Claude Pro shown as "cam 200 de lei pe toată durata cursului".

**Hero**
- Phone headline 40px.
- One choreographed moment: the words rise, then a brass marker underlines "doi ingineri de la Adobe."
- "Începem pe 2 februarie: marți și joi, 19:00" above the fold.

**Motion**
- Generic fade-and-slide removed. Only real gestures remain: step numbers pop, week cells fill, check marks draw, hero portraits and the price card lift.
- The signature draws only when seen.
- Cross-page View Transitions (`@view-transition`) with a shared brand logo on the funnel pages.
- The confirmation page is choreographed: seal → check → headline → timeline line.

**Lead capture**
- Second path: "Nu ești gata? Primește gratuit planul pentru meseria ta" in the closing section. The dialog asks for the job when it's opened outside the lab.
- Optional, unticked marketing-consent box; the plan is sent either way; privacy link.
- `enterkeyhint`, `interactive-widget=resizes-content`, background scroll lock and contained overscroll.

**Sticky bar**
- Shown on #intrebari too.
- Text now: "Începem pe 2 februarie. 20 de locuri".

**Demo carousel (phone)**
- Steady height: the track takes the tallest slide, so there is no jump between slides.
- The 1-2-3 row is hidden on phone, where the tabs name each slide.
- Tabs fit 360px.

**FAQ behaviour**
- Opening one answer no longer closes the others, so nothing jumps under the finger.

**Accessibility**
- Funnel `:root` tokens, so focus rings show in the top bar.
- Visible skip links on all funnel pages.
- Focused invalid fields get a ring.
- Inputs rest on `--control-line`; placeholder contrast fixed.
- After the three forms, focus moves to the success message.
- Week cells: dark-on-tint with rings.
- Curriculum tabs: no mismatched `aria-label`.
- Textarea labelled by its heading.
- Toast live region created at load.

**Checkout**
- Dates and time in the header.
- Notice that an abandoned e-mail may get one follow-up.
- The 14-day withdrawal line.
- A "Total, în 3 rate: 3.000 lei" row.
- WhatsApp link (stub).
- Purchases blocked after the close date or when sold out.
- CUI field: number keypad, "fără RO".
- WhatsApp reminders require a phone number.

**Firma**
- Hero stacked.
- "Înscrie-te, plătește firma" goes to checkout with the company invoice preset.
- Price net of VAT shown.
- Close date added to the boss e-mail.
- Participant name on the pro forma form.
- Tax note made conditional (microenterprises differ).

**Plan**
- Number circles aligned; both contact cards share one layout.

**Footer**
- Funnel logo mark uses the accent, so it's visible on dark backgrounds.

**Team order**
- Ștefan first, then Mihai, matching the hero.

**Emails**
- The refund cutoff reads "joi, 18 februarie, la 19:00" everywhere.

## Declined, owner decisions (please don't score these down again)

- **"Not affiliated with Adobe".** The owner explicitly forbids any such line.
- **"Cel mai folosit agent AI intern de la Adobe".** The owner confirmed this can be said publicly. It is kept; whether it needs a source is flagged to the owner.
- **The big guarantee box in pricing.** The owner asked to drop it, so the guarantee stays as one line in the card.
- **Hero credentials.** The owner dictated the full titles (Inginer în IA, Adobe; Master în IA, Bocconi Milano / ASE; Lucid Labs SRL; Singularity), so they stay in the desktop hero.

## Owner data or decisions still pending (not fixable by us)

- Real portraits, surnames and LinkedIn links.
- Company identifiers, e-mail and phone.
- The payment processor.
- T&C and privacy pages.
- Official SAL pictogram, cookie banner and self-hosted fonts.
- Whether instalments become 1.000 + 1.000 + 990, to avoid the 10-lei credit cost.
- The early-bird bonus.
- Weekend group answers.
- Team pricing.

## Known limits

The one-screen rule is met at 390×844 and 1440×900, the owner's targets. At 360×780 and in-app browsers several sections are taller than one screen. That is listed for the owner, not designed for yet.
