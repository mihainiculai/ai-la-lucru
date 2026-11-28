# Launch readiness (overnight pass, 28 November 2026)

## What was checked and fixed

The checks were done by independent reviewers, plus scripted tests in a headless browser. Everything is committed and pushed.

**Copy (native Romanian review)**
- 124 edits across the landing page, demos, funnel pages, the 5 plans and the email sequence: grammar, calques, inconsistent terms, vague claims and legal-risk wording.
- In the emails, merge tags (`{{data_rata_2}}`) were fixed. Wrong claims were corrected: the "last email" that wasn't the last, the "contul tău Pro", and the Claude invitation dates. The A3 email no longer contradicts the demos.

**Accessibility (WCAG 2.2 AA)**
- 154 colour pairs were measured, and no text fails contrast.
- Fixed:
  - placeholder contrast;
  - the selected week day, which is now a filled label pill;
  - focus rings on text fields, made stronger than hover;
  - heading order;
  - screen-reader labels on the week planner and the checkout steps;
  - tap targets;
  - FAQ questions, which are now headings;
  - links that open a new tab, which now say so.

**Funnel QA (scripted end to end)**
- Checkout: details carry over from the free-plan sign-up, CUI validation uses the real check digit, rate totals are right, the terms check works, the order is saved and the confirmation page reflects it.
- The checkout now requires first and last name, because the invoice needs both.
- The confirmation page, opened without an order, no longer tells a stranger they're enrolled.
- One promise for the proforma everywhere: within one working day.
- Asset version stamps, so a cached old `funnel.js` can't break a new page. This was a real bug found in testing.

**Motion**
- The bottom bar has two predictable switches, each animated.
- The phone sign-up sheet finishes its slide and glides above the keyboard.
- Week tabs animate their height, and the checkout steps glide.
- Things that appear fade in instead of popping.
- Smooth anchor scrolling.
- Ad landing pages (`?pentru=`) no longer flash the generic text.
- All delays use the timing tokens.

**Production basics**
- Favicon, social preview image (`og.png`), meta and Open Graph tags, Course structured data, a 404 page and `robots.txt`.

## Decisions only you can make

1. **Legal pages are missing.** Terms and conditions, privacy, cookies and withdrawal all link to `#`. This blocks launch: checkout asks people to accept terms that don't exist yet.
2. **Placeholders:** the contact email and phone, the IBAN on `confirmare.html`, and the founder photos.
3. **Certificate name.** Two reviewers flagged "certificat de absolvire" separately: in Romania it's the name of the ANC-accredited diploma. It's now **"certificatul AI la lucru"** everywhere. Revert it if you prefer the old name and accept the risk.
4. **"Cel mai folosit agent AI intern de la Adobe"** (Singularity) was kept, because you said it can be said publicly. The reviewers flagged it as hard to prove. Please confirm with Mihai.
5. **Last-day enrolment by bank transfer.** A transfer started on 31 January can't arrive before the start date. Decide whether the last days are card only.
6. **Withdrawal vs start date.** For anyone who enrols after about 19 January, the 14 days run into the course. The checkout asks for consent to start early, with 219 lei per session already held deducted. Have a lawyer confirm this, together with the terms.
7. **Proforma process.** The site promises it "within one working day". Make sure someone actually sends it that fast.
8. **Kept on purpose:**
   - "Lecția" for curriculum units and "sesiune" for the live meetings, the same as in the plans and emails;
   - the header's "Vezi prețul" button next to the bottom bar, which goes to checkout, so it's a different action.

## Deploy checklist

See `README.md` → "Before deploying": run `tools/bump_assets.py`, make `og:image` absolute, serve `404.html`.
