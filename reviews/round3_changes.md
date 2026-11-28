# Round 3: what changed

**Copy**
- All round-3 copy replacements were applied. Two were already handled by the trust fixes: the pricing lede and the checkout privacy line.

**Trust**
- Pricing lede: "15 ore live și 10 teme corectate de noi. Dacă renunți în primele cinci sesiuni, îți dăm toți banii înapoi." The "fără risc" claim is gone.
- Checkout privacy line now reads: "Folosim datele tale pentru înscriere, factură și mesajele despre curs, inclusiv un memento dacă nu termini înscrierea."
- emails.md:
  - The D1 body has the 14-day withdrawal sentence, the instalment rule and the attachments line.
  - C1 goes to everyone; C2 and C3 only with consent.
  - Automations 6 and 7 add people to the next-cohort list only with consent.
  - Claude Pro is shown with the total everywhere.
- funnel.js: the `claudePro` string is updated.

**Conversion**
- Both "not ready" links now start with "Primește gratuit planul pentru meseria ta", to avoid "Ia" reading as "la".
- Only links to the checkout log `cta_enroll`; everything else logs `cta_click`.
- Leads are tagged with their real source (`lab`, `pret` or `closing`).
- The price-card link is left-aligned.

**Motion**
- Agent demo: rows are cleared and rebuilt in the same frame, so the table never collapses. The result line reserves three lines.
- Marker: `box-decoration-break: slice`, so it draws as one stroke across the line break.

**Accessibility**
- Mistake spans use `aria-pressed`, with no state change on focus.
- `#dlgProf` is described by its error.
- Empty live regions stay rendered.
- The CUI field gets focus back on error.

**Visual**
- The landing page uses a compact type scale: phone 13/15/16/18, desktop 14/16/18/20. 90 declarations were mapped, and every section still fits at 390×844.
- Phone calendar cells have one-letter labels plus a legend line.
- plan.html phone: the task title takes the full row, and the lesson tag always wraps under it.

**Mobile**
- The sheet has a full-width, 48px drag strip at the top, stopping before the close button.
- `pointercancel` resets the sheet, and it springs back when released.
