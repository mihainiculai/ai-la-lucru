# Funnel review 3: persona panel

The same four personas walked the funnel again on a phone. Sources: `reviews/funnel2_changes.md`, `shots/funnel4/`, `funnel/plans/*.json`, `funnel/emails.md` A0–A3, `firma.html`.

## Panel score: **8.5 / 10** (round 1: 7, round 2: 8)

| Persona | Plan useful to me | Would try a prompt today | Would buy now | Would my company pay |
|---|---|---|---|---|
| Mirela, contabilă, Cluj | 9 | 8 | 4 | 7 |
| Andrei, avocat, București | 9 | 8 | 5 | 6 |
| Ioana, marketing | 8 | 8 | 5 | 6 |
| Radu, mobilă, Brașov | 8 | 7 | 5 | 7 |
| **Average** | **8.5** | **7.75** | **4.75** | **6.5** |

**Verified fixed:**
- **The phone overflow is gone.** In `phone_plan_*_01.png` and `_03.png`, the cards have both edges and the lesson labels wrap.
- **The first-timer line** ("Deschide chatgpt.com, claude.ai sau aplicația lor pe telefon…") moves Radu's "would try today" from 6 to 7.
- **The pro forma labels** now read "CUI / CIF (firmă, cabinet sau SCA)".
- **A0 matches the plan files:** a script check confirms each A0 block carries its plan's prompt and task titles 2–5 word for word.

"Buy now" is limited by cold traffic two months before the start, the price and the 6 hours a week. It is not limited by the funnel's quality.

## Blockers for 9 within our control

### 1. A2 marketing examples are still junior (`emails.md`, A2, `[DACĂ meserie = marketing]`)
The examples are still "fotografie de pe Google" and the "87%" study. This was round 2's blocker 2, and it was not applied. Ioana gets a strong plan, then a beginner's email two days later. Replace the photo example:

> A scris că poți afișa „-40%” față de prețul de luna trecută. La un anunț de reducere, prețul de referință e cel mai mic preț din ultimele 30 de zile. Verifică regula pe anpc.ro. Sarcina 2 din plan e făcută exact pentru asta.

Keep the "87%" study as the second example. You can add the ROAS-average example in the same block.

### 2. The boss email on `firma.html` is still the same for every profession
This was round 2's blocker 4. The labels were fixed; the email and its first field were not. This is what keeps Andrei's "would my company pay" at 6.
- Field `#fBoss`: "Cum i te adresezi șefului" → **"Cui îi scrii (șef, partener, HR)"**.
- Second bullet of the email, depending on `lead.prof`:
  - avocat: **"- reguli scrise despre ce putem da unui AI fără să încălcăm secretul profesional;"**
  - contabil: **"- reguli scrise despre datele clienților (CNP, IBAN, salarii) și AI;"**

### Nit, not a blocker
The marketing plan's promise ends "nu din bănuieli", but A0 line 140 still says "nu din impresii". Regenerate that block.

## Owner items (not in our control)
- A numeric team price.
- Whether the course counts toward CECCAR or UNBR continuing-education hours.
- The IBAN, and whether the second instalment is charged automatically.
