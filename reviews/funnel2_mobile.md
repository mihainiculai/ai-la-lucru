# Funnel review, round 2: mobile UX (390 px)

**Score: 7.8 / 10.** It moves to 9 once the two blockers below are fixed.

## How I measured

I re-measured with my own headless Edge through CDP: a 390×844 mobile viewport with touch, an Android user agent, and an empty localStorage, with a lead or order seeded where a state needed one. I deleted the temporary profiles after each run. The phone field in the dialog is an owner decision, so I did not score it.

**Fixed and verified:**
- **Bottom bar:** the nav's "Vezi prețul" pill now hides whenever the bar shows (pentru-cine, echipa, FAQ). It is back on price and closing, where the bar is hidden.
- **Lead sheet:** content is 828 px, so the direct-buy link is reachable. Back-button resets are in place on both pages.
- **plan.html:** copy now sits directly under each summary (+44 px) and above the "today" prompt (today's copy moved from y = 1,481 to 843). Task 1 no longer repeats today's prompt. The questions moved from y = 6,854 to 1,689.
- **firma.html:** Share, Copy and Mail sit 12 px under the last field (y = 1,074–1,242), not 900 px below it. Enter on the CUI field now moves to the next field.
- **Checkout:** the error status reads "6 câmpuri trebuie corectate."; the terms links sit outside the label.
- **confirmare.html:** on Android, Google Calendar is now the primary button.

## Criteria scores

| Criterion | R1 | R2 |
|---|---|---|
| Lead sheet | 8.0 | 8.5 |
| plan.html | 6.5 | 8.0 |
| Checkout | 7.5 | 7.0 (new layout bug) |
| confirmare.html calendar | 5.5 | 6.5 |
| firma.html | 6.5 | 8.5 |
| Bottom bar | 7.5 | 9.0 |
| Robustness (back button, double tap, in-app browsers) | 6.0 | 8.0 |

## Remaining blockers for 9

**1. inscriere.html, `.choice` cards: on phones the radio dot sits alone on its own row in 3 of the 4 cards.**
The round-1 fix (`@media (max-width:599px) { .choice { flex-wrap: wrap } … }`, inscriere.html line 50) lets the text `<span>` take its full max-content width, so it wraps below the dot. Measured at 390 px:

| Card | Dot → title | Title x | Card height |
|---|---|---|---|
| "În 2 rate" | +32 px | 56 | 230 px |
| "Card" | +32 px | 56 | 167 px |
| "Transfer bancar" | +32 px | 56 | 167 px |
| "Integral" (correct) | same row | 88 | 121 px |

The result is an empty radio circle above a left-flush title, with the price indented under it, on the two money decisions. It looks broken (see the "În 2 rate" screenshot).

*Fix:* Drop `flex-wrap` and switch to a grid under 600 px:

```css
.choice { display: grid; grid-template-columns: 20px 1fr; column-gap: var(--sp-3); }
.choice .side { grid-column: 2; margin: var(--sp-1) 0 0; text-align: left; }
```

Alternatively, keep the flex layout and add `.choice > span:not(.dot):not(.side) { flex: 1 1 0; min-width: 0; }`. Then check all four cards with `?plan=rate` and `?factura=firma`.

**2. confirmare.html + `ai-la-lucru-sesiuni.ics`: the calendar file is malformed, and the link forces a download.**
- **(a) Line endings.** The file's lines end in `CR CR LF` (bytes `0D 0D 0A`, 136 of them). It was written with `\r\n` in text mode on Windows. RFC 5545 needs plain CRLF. Each stray CR leaves a trailing `\r` on every property, or an empty content line, so strict importers (Apple Calendar, Outlook) can reject the file or misread `BEGIN:VCALENDAR\r`. Regenerate the file in binary mode, or with `newline=''`, so every line ends in exactly `0D 0A`. Then confirm with a hex dump.
- **(b) The `download` attribute.** `<a id="ics" … download>` makes iOS Safari save the file to Downloads instead of showing the "Add all events" calendar sheet, which is the whole point of the static link. Remove `download`. The server already sends `text/calendar`; keep it that way in production.
- **(c) In-app browsers on iOS.** Facebook and Instagram on iOS (WKWebView) cannot hand a `.ics` to Calendar, and nothing on the page says so. When the user agent matches `FBAN|FBAV|Instagram` on iOS, replace the file button's hint with "Deschide pagina în Safari (⋯ → Deschide în browser) sau adaugă sesiunile din e‑mailul de confirmare". Attach this same fixed `.ics` to D1: at present the email only links back to the page.
- **Nit, while you're there:** the ghost button's label "Adaugă în calendar (iPhone, Outlook)" wraps to 2 lines (54 px). Shorten it to "Calendar iPhone / Outlook".

Nothing else stands between this funnel and a 9 on a phone. Smaller items from round 1 are still open but are not blockers:
- the lead sheet's iOS keyboard `max-height`;
- placeholders in the middle of the marketing "today" prompt;
- the pro forma submit button is not full width.
