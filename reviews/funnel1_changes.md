# Funnel round 1: what changed

Screenshots for round 2: `shots/funnel3/`.

## Content (plans and emails, by the content editor)

**Plans**
- Marketing is retargeted to an in-house generalist: new T2 (promo discounts vs the 30-day lowest-price rule) and revised T3.
- avocat T2 has no page numbers. avocat T4 is checked against art. 1015 CPC.
- contabil T3 separates contest from reply. contabil T5 uses synthetic accounts only. "noiembrie" is gone.
- antreprenor T4 is replaced with checking received e-Factura invoices; T1–T3 were tightened.
- **All plans:**
  - pseudonyms without brackets; AI markers in caps (DE VERIFICAT)
  - a "turn off training" line in each rule
  - a new `course` field per task, shown on the page

**Emails**
- A0 is rebuilt from each plan's "today" prompt, with a plan-only version for leads without consent.
- A1–A3 each point to a named plan task.
- B emails require consent.
- Leftover refund and third-instalment lines are gone.
- Certificate wording: emis de LUCID LABS S.R.L., fără recunoaștere ANC.
- New: P1–P2 (pro forma, with transfer buyers taken out of C), H1 (holiday email), and the accountant year-end answer in B4.

**Copy**
- All funnel1 copy replacements applied. Greedy-parse artefacts were cleaned up and every file was rescanned.

## Site

**Lead dialog**
- The call/WhatsApp tick truly hides until a phone number is typed.
- The phone number is stored only with call consent.
- The job the visitor already picked stays selected.
- Double taps are ignored; the button resets when the back button returns to the page.

**Bottom bar**
- The subtitle wraps below 360px.
- The top "Vezi prețul" pill hides while the bar is visible on phones.

**Plan page**
- A course strip sits right after the hero ("Ce faci azi într-un chat, la curs transformi în ceva ce merge singur…" plus buttons).
- Segmentation questions moved up.
- A firm-pays link is always shown in the bridge.
- The opt-in second chance sits in the welcome banner.
- The copy button now sits above the prompt (today and every task). Task 1 no longer repeats today's prompt.
- Lesson tags show the title. Each task shows what the course adds.
- The "Regula de bază" card fills the 6th grid cell on desktop.
- Data-safe hint: "înlocuiește ce e între paranteze drepte… Fără nume sau date reale de clienți".
- Summaries and copy buttons have unique accessible names.

**Checkout**
- Early start:
  - A checkbox to start before the 14 days are up, with sessions held charged at 199 lei each.
  - Shown 22 days before the start; required within 15 days; individuals only.
  - To test, open `?azi=2027-01-25`.
- The withdrawal line is neutral, with no shield. Company invoices get a "no consumer withdrawal right" line.
- In instalment mode, a note above the pay button gives today's amount, the date of the automatic second charge and the total.
- Terms links sit outside the checkbox label.
- Errors are counted in a status region; the CUI error is no longer a live region.
- The empty sidebar is hidden on phones.
- Double tap and back-button reset.
- On phone, the instalment card's price sits on its own row.

**Confirmation**
- A static `ai-la-lucru-sesiuni.ics` link that works in in-app browsers and can be attached to D1.
- Google Calendar comes first on Android.
- Bank-transfer details card: beneficiary, CUI, IBAN placeholder, amount, reference.
- Spacing fixed.

**firma.html**
- The preview is no longer a live region; only the counter is announced, and only when it changes.
- The heading spans both columns. Actions sit under the fields, and the fields stay sticky on desktop.
- A share-sheet button on touch devices.
- The boss email names the teachers.
- The pro forma section is white. Participant names are optional.
- The invoice can go to a firm, a cabinet or an SCA (CIF).
- Enter on the phone keyboard moves to the next field.

**Shared CSS**
- White sections have white cards.
- Inputs are 48px.
- Clearer hover and selected states on choice cards.
- Stacked buttons are full width on phones.

## Owner items, not fixable by us

- IBAN.
- A lawyer's check of the early-start and withdrawal wording, and of the 199 lei/session rule.
- A numeric team price.
- Whether the course counts toward CECCAR or UNBR continuing-education hours.
