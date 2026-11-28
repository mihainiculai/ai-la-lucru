# Funnel review, round 3: Romanian copy

Re-read after `reviews/funnel2_changes.md`. I checked that the round 2 replacements are in place (terms box, confirmation withdrawal line, transfer note, early-start box). This file lists **only what remains**.

## Score

**Overall: 8.5 / 10** (round 2: 8)

The site copy is close to final. Most of what's left comes from the new copy in round 3:
- The new dialog consent line goes back to the user saying "Trimite-mi" (the cadence was corrected while I was reviewing) and doesn't update when the visitor picks a different job.
- The altceva lede breaks on free text.
- The firma one-seat flow says "within a day" but then confirms the pro forma as already sent.

Owner and lawyer items are unchanged; see `funnel2_changes.md`.

## Note, no replacement needed

`funnel2_changes.md` says the phone tick reads "Mă poți suna…". The markup still has "Vreau să vorbim despre curs la telefon sau pe WhatsApp." I'd keep the current text: it matches the "Vreau" voice of the consent line below it.

## Remaining replacements

Format: FILE | "old exact string" → "new exact string" | reason | severity.

### Important

- index.html | "`Trimite-mi și e-mailurile pentru ${pl}: în primele două săptămâni, câte un exemplu la două zile, apoi programa și data de start.`" → "`Vreau și e-mailurile pentru ${pl}: în primele două săptămâni, câte un exemplu la două zile, apoi programa și data de start.`" | back to user imperative | important
- index.html | "'Trimite-mi și e-mailurile despre curs: în primele două săptămâni, câte un exemplu la două zile, apoi programa și data de start.'" → "'Vreau și e-mailurile despre curs: în primele două săptămâni, câte un exemplu la două zile, apoi programa și data de start.'" | back to user imperative | important
- index.html | "$('#dlgProf').addEventListener('change', e => { curKey = e.target.value; });" → "$('#dlgProf').addEventListener('change', e => { curKey = e.target.value; const pl = curKey !== 'altceva' && F && F.PROFS[curKey] ? F.PROFS[curKey].plural : ''; $('#leadConsentText').textContent = pl ? `Vreau și e-mailurile pentru ${pl}: în primele două săptămâni, câte un exemplu la două zile, apoi programa și data de start.` : 'Vreau și e-mailurile despre curs: în primele două săptămâni, câte un exemplu la două zile, apoi programa și data de start.'; });" | consent names the wrong job | important
- plan.html | "`Ne-ai spus că lucrezi ca ${job}. Am ales" → "`Ne-ai spus cu ce te ocupi: ${job}. Am ales" | breaks on HR, Inginer | important
- firma.html | "O trimitem pe e‑mail în cel mult o zi lucrătoare. Pentru 2 sau mai mulți colegi" → "Pentru un loc, o primești imediat pe e‑mail și îți păstrăm locul 3 zile lucrătoare. Pentru 2 sau mai mulți colegi" | confirmation says already sent | important
- confirmare.html | "$('#bankRef').textContent = 'AI la lucru, ' + ((o.name || '').trim() || 'numele tău');" → "$('#bankRef').textContent = 'AI la lucru, ' + ((o.firm || o.name || '').trim() || 'numele tău');" | firm orders show placeholder | important

### Nits

- firma.html | "'Scrie un CUI valid, de 2–10 cifre.'" → "'Scrie un CUI sau CIF valid, de 2–10 cifre.'" | matches the new label | nit
- firma.html | "'Scrie denumirea firmei.'" → "'Scrie denumirea firmei sau a cabinetului.'" | matches the new label | nit
- inscriere.html | "CUI <span" → "CUI / CIF <span" | same as firma | nit
- inscriere.html | "Denumirea firmei</label>" → "Denumirea firmei sau a cabinetului</label>" | same as firma | nit
- confirmare.html | "Deschide pagina în browser (meniul cu trei puncte) ca să adaugi sesiunile." → "Deschide pagina în browser, din meniul cu trei puncte, ca să adaugi sesiunile." | the bracket lacks a preposition | nit

## What would make it a 9

1. **Apply the six important items.** Above all, the consent line has to stay in the "Vreau" voice, name the job the visitor actually picked, and keep the corrected cadence.
2. **Close the owner and lawyer items.** Then remove the `[DE CONFIRMAT]` and ⚖ markers, so that every fact on the site and in the e-mails is stated once and is final.
