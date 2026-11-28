# Funnel review 2: persona panel

The same four personas walked the funnel again on a phone. Sources: `reviews/funnel1_changes.md`, `funnel/plans/*.json`, `funnel/emails.md` A0–A3, `plan.html`, `firma.html`, and the screenshots in `shots/funnel3/`.

## Panel score: **8 / 10** (round 1: 7)

| Persona | Plan useful to me | Would try a prompt today | Would buy now | Would my company pay |
|---|---|---|---|---|
| Mirela, contabilă, Cluj | 8 (was 8) | 8 (was 7) | 4 (was 3) | 7 (was 6) |
| Andrei, avocat, București | 8 (was 8) | 8 (was 8) | 5 (was 4) | 6 (was 6) |
| Ioana, marketing | 8 (was 7) | 8 (was 8) | 5 (was 4) | 6 (was 6) |
| Radu, mobilă, Brașov | 8 (was 7) | 6 (was 5) | 4 (was 4) | 7 (was 7) |
| **Average** | **8.0** | **7.5** | **4.5** | **6.5** |

**What moved them:**
- The A0 email now carries each plan's own "today" prompt.
- "noiembrie" is gone.
- Each task has a "La curs…" line that turns the anonymisation cost into the reason to buy. Andrei and Mirela both noticed this.
- Each rule now has the "turn off training" line.
- The VAT is right (1.644,63 + TVA).
- The firm-pays link always shows.
- New expert tasks: the 30-day lowest-price check for promotions (Ioana) and checking received invoices in SPV (Radu). Both land.

Without blocker 1 below, every plan score would be one point higher.

## Remaining blockers for 9

### 1. Task cards overflow the screen on phones (`plan.html`)
**Where:** `shots/funnel3/phone_plan_contabil_01.png` and `_03.png`, `phone_plan_avocat_01.png` and `_03.png`.

**What the personas see:** Every task card and the "Regula de bază" card lose their right edge, and text is cut off at the screen edge, for example "nu apar în", "Câte", "conversațiile tale".

**Cause:** The new lesson labels are long ("La curs: lecția 3, Experiența ta, transformată în rețete"), and `.lesson-tag` has `white-space: nowrap` (plan.html line 27). That label sets the grid's minimum width, so the cards grow wider than the 390px viewport. About 85% of traffic is on phones, and this is the page whose job is to prove expertise.

**Fix:**
- `.lesson-tag { white-space: normal; }`
- Add `min-width: 0` on the task grid's items, or `grid-template-columns: minmax(0, 1fr)`.
- Check that `document.documentElement.scrollWidth === 390` on every plan.

### 2. The A2 marketing examples are still junior (`emails.md`, A2)
The examples are still "fotografie de pe Google" and "87%". Ioana reads this as advice for beginners, two days after a strong plan. Replace the photo example with an error the plan itself guards against:

> A scris că poți afișa „-40%” față de prețul de luna trecută. La un anunț de reducere, prețul de referință e cel mai mic preț din ultimele 30 de zile. Verifică regula pe anpc.ro. Sarcina 2 din plan e făcută exact pentru asta.
>
> A mai calculat ROAS-ul total ca media ROAS-urilor pe campanii: 3,1. Corect e venitul total împărțit la cheltuiala totală: 2,4. O campanie mică, cu ROAS 9, a tras media în sus.

### 3. No help for a first-time user (`plan.html`, the today box)
The new hint explains the brackets. Radu still doesn't know where to paste. Add one line under "Copiază textul":

> Nu ai folosit niciodată? Deschide chatgpt.com sau aplicația ChatGPT, fă-ți cont gratuit, lipește textul și înlocuiește ce e pe fond gri. Durează două minute.

### 4. firma.html still speaks only to employees
This blocks Andrei's (and Mirela's) "would my company pay".
- **The boss email:** when `lead.prof` is avocat or contabil, swap the second bullet:
  - avocat: **"- reguli scrise despre ce putem da unui AI fără să încălcăm secretul profesional;"**
  - contabil: **"- reguli scrise despre datele clienților (CNP, IBAN, salarii) și AI;"**
- **Field label:** "Cum i te adresezi șefului" → **"Cui îi scrii (șef, partener, HR)"**.
- **Pro forma form:** the cost table now says "pe firmă, pe cabinet sau pe SCA, cu CIF-ul ei", but the form still asks "CUI-ul firmei / Denumirea firmei". Change the labels to **"CUI / CIF (firmă, cabinet, SCA)"** and **"Denumirea (firmă sau cabinet)"**.

### 5. A0 has drifted from the plan JSONs it declares as its source of truth
- **avocat promise:** A0 still says "le grăbește, fără să-i lași…". The JSON now says "le face mai repede. Termenele procedurale și jurisprudența rămân la tine."
- **avocat prompt:** A0 says "ce ai înțeles nesigur", where the JSON says "ce n-ai înțeles sigur". The prompt is meant to be word for word.
- **marketing task 5 title:** A0 says "verificat contra reclamei", where the JSON says "Landing page-ul, comparat cu reclama".

Regenerate the A0 blocks from the JSONs with a script, not by hand.

### Owner items (not fixable by the team, still blocking a 9 on "company pays")
- A numeric team price instead of "preț special, stabilit împreună".
- A one-line, true answer on whether the course counts toward CECCAR or UNBR continuing-education hours.
