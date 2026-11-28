# Funnel round 2: what changed

Screenshots for round 3 are in `shots/funnel4/`.

## Phone and layout

- **plan.html overflow fixed:**
  - `.tasks` uses `minmax(0, 1fr)` tracks
  - `.task { min-width: 0 }`
  - `.lesson-tag` wraps
  - desktop uses `repeat(2, minmax(0, 1fr))`
- **Checkout choice cards on phone:** a grid layout (20px + 1fr). The radio sits on the title's row and the price sits under the title.
- **Calendar:**
  - `ai-la-lucru-sesiuni.ics` uses plain CRLF (CR CR LF is gone).
  - No `download` attribute.
  - A hint for the Facebook and Instagram in-app browsers.
- **The nav "Vezi prețul" button is `inert` while the bottom bar is up.** If it had focus, focus moves to #pret.

## Lead dialog

- The consent line names the job ("…pentru contabili: un exemplu nou pe săptămână, programa și data de start").
- On open, focus goes to the title, so there's no cropped ring on the close button.
- 32px padding from 600px up.
- The phone tick reads "Mă poți suna sau îmi poți scrie pe WhatsApp despre curs. Pot renunța oricând."
- Checkout drops the phone number when WhatsApp is unticked.

## plan.html

- Desktop: a task index in the hero (5 links).
- The rule card hugs its content and has a petrol tint.
- A first-timer line: "Deschide chatgpt.com, claude.ai sau aplicația lor pe telefon…".
- The welcome opt-in is a solid button.
- altceva: the title is always "munca de birou", and the lede names the typed job.

## Checkout

- The second instalment date is the same day next month, capped at that month's end.
- The withdrawal period counts "de la plată".
- The certificate qualifier is in the summary.

## firma.html

- A one-seat pro forma request becomes a reservation and goes to confirmare.html, which shows the bank details.
- Labels read "CUI / CIF (firmă, cabinet sau SCA)" and "Denumirea firmei sau a cabinetului".
- Action buttons are full width in the builder column.

## Copy and emails

- All 45 funnel2 copy replacements are applied.
- A0–A2 are synced with the plan JSON: promise, prompt wording, task titles, and the "Partea ta" label.

## Still owner and lawyer items

- IBAN
- A team price as a number
- Whether the second instalment is charged automatically
- A lawyer's check of the early-start rule and of when the 14 days start
- Whether the course counts toward CECCAR or UNBR continuing-education hours
- Whether a one-click opt-in link may go to people who didn't tick consent
