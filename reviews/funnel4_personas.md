# Funnel review 4: persona panel

Sources: `reviews/funnel3_changes.md`, `funnel/emails.md` (A0 and A2), `firma.html`, `funnel/plans/marketing.json`.

## Panel score: **9 / 10** (round 1: 7, round 2: 8, round 3: 8.5)

| Persona | Plan useful to me | Would try a prompt today | Would buy now | Would my company pay |
|---|---|---|---|---|
| Mirela, contabilă, Cluj | 9 | 8 | 4 | 7 |
| Andrei, avocat, București | 9 | 8 | 5 | 7 |
| Ioana, marketing | 8 | 8 | 5 | 6 |
| Radu, mobilă, Brașov | 8 | 7 | 5 | 7 |
| **Average** | **8.5** | **7.75** | **4.75** | **6.75** |

**Verified fixed:**
- **A2 (marketing):** it now has the 30-day lowest-price example, which ties to plan task 2, and the ROAS-average example. Ioana reads it as written by a peer.
- **`firma.html`:** the "Unde lucrezi" select changes the data line. Lawyers get professional secrecy and anonymised documents. Accountants get CNP/IBAN/salaries plus an account set not to train on their data. The first field is now "Cui îi scrii (șef, partener, HR)". Andrei's "would my company pay" goes from 6 to 7.
- **A0 (marketing)** is in sync ("nu din bănuieli").

"Would buy now" stays below 6 because of the price, the 6 hours a week and cold traffic two months out. That is not a funnel defect.

## Blockers for 9 within our control

None.

## Nits (cheap; they don't block)
1. **`firma.html`:** preselect `#fKind` from the lead's profession. A lawyer who signed up as "avocat" shouldn't have to pick again:
   `if (lead.prof === 'avocat' || lead.prof === 'contabil') kind.value = lead.prof;` before the first `render()`.
2. **A2 (marketing):** the shared opening line still says "În al doilea exemplu de pe site, AI-ul a scris un paragraf… Avea două greșeli". The marketing examples are now hypothetical, not from the site. Give marketers their own opening line: **"AI-ul greșește cel mai sigur pe el exact în locurile în care tu ai cel mai mult de pierdut. Două exemple din munca ta:"**

## Owner items (not in our control)
- A numeric team price. It would move "would my company pay" to about 8 for Andrei and Mirela.
- Whether the course counts toward CECCAR or UNBR continuing-education hours.
- The IBAN, and whether the second instalment is charged automatically.
