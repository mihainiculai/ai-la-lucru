# Round 2: what changed

All round-2 copy replacements were applied (23). The owner decisions from round1_changes.md still hold.

**Lead capture**
- The consent box now sits *above* the submit button, with honest wording (no frequency promise).
- When the dialog is opened outside the lab, no job is preselected and choosing one is required, with an inline error.
- The dialog has an exit animation; Esc and backdrop clicks close it with the same animation.
- On phone:
  - a grabber, with swipe-down to close
  - the sheet lifts above the iOS keyboard (via `visualViewport`)
  - the sticky bar is hidden while the dialog is open
- The lab button names the plan: "Primește gratuit planul pentru contabili".
- plan.html offers "Trimite-mi și e‑mailurile despre curs" to leads who didn't tick the box.
- emails.md now states that only leads with consent get A1–A8 and B.

**Pricing**
- The lede is now "15 ore live și 10 teme corectate de noi. Primele cinci sesiuni sunt fără risc: dacă renunți, îți dăm banii înapoi."
- The duplicate guarantee line in the card was removed.
- New link: "Nu știi încă? Ia gratuit planul pentru meseria ta".
- Claude Pro: "cam 200 de lei în total". Checkout, firma, FAQ and emails are consistent.

**Hero**
- The marker is one continuous stroke over the whole phrase (`box-decoration-break: clone`).
- Ad variants relabel the second button: "Vezi 3 exemple pentru contabili". Both hero buttons are tracked.

**FAQ**
- The client-data answer: the course uses anonymised documents only, so Claude Pro is enough. Claude Team is optional, for later.

**Sticky bar**
- Shows whenever a bar section is at the middle of the screen, so it no longer flickers or stays hidden.

**Motion**
- View Transitions:
  - Cross-page transitions are off under reduced motion.
  - The root cross-fade is suppressed only for same-page swaps (view-transition type `swap`).
  - The nav logo is named `brand` for page changes.
- Agent demo: the real rows exist from the start as height-true "ghost" placeholder bars, so running it no longer moves the page.
- Confirmation headline starts at 400ms.

**Visual**
- Dark sections are tinted petrol (#141B1C / #1C2627 / #212C2E).
- Calendar labels are 11px and fit; phone gaps are on the 4px grid.
- `text-wrap: wrap` on phone.
- firma:
  - the hero is left-aligned on the grid
  - "Ce rămâne în firmă" uses numbered items with display numerals
- plan: on phone the lesson tag wraps under the title.
- Checkout: step spacing 16px; the secure/privacy lines are left-aligned.

**Checkout**
- Enter moves to the next field instead of submitting.
- `autocapitalize` set on name and address fields.
- The phone field shows an inline error when WhatsApp is ticked.
- The CUI error is announced (polite live region).
- The phone order summary is inert while collapsed.
- New lines:
  - privacy line
  - "un memento" (was "o dată")
  - transfer hold "cel mult până pe 31 ianuarie"

**Confirmation**
- "Adaugă în Google Calendar" link (weekly Tuesday/Thursday, 10 sessions).
- Inline error when the form is submitted empty.

**firma**
- The certificate is "emis de noi (nu e o diplomă acreditată)".
- The pro forma form respects the close date and the seat limit.

**Accessibility**
- Carousel arrows announce "Exemplul 2 din 3: …".
