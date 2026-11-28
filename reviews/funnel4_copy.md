# Funnel review, round 4: Romanian copy

Re-read after `reviews/funnel3_changes.md`. The round 3 replacements are in place. This file lists **only what remains**.

## Score

**Overall: 9 / 10** (round 3: 8.5)

The copy now reads like a Romanian professional wrote it. The new strings are good:
- The DATA_LINE for lawyers and accountants.
- The "Unde lucrezi" select.
- The phone tick with "Pot renunța oricând".
- The A2 lowest-price example for marketers.

What's left:
- Two places where the new adaptive copy doesn't follow its own logic (both below).
- The owner and lawyer items listed in `funnel2_changes.md`.

## Remaining replacements

Format: FILE | "old exact string" → "new exact string" | reason | severity.

### Important

- firma.html | "un proiect final construit pe un proces real din firmă: '" → "un proiect final construit pe un proces real ' + ({ firma: 'din firmă', avocat: 'din cabinet', contabil: 'din birou' })[kind.value] + ': '" | lawyers do not work in firmă | important
- emails.md A2 | "Cere-i un banner de Black Friday" → "La marketing, greșelile tipice sunt altele decât cele din exemplul de pe site. Cere-i un banner de Black Friday" | intro promises the site example | important

### Nits

- firma.html | "Cui îi scrii (șef, partener, HR)" → "Cum i te adresezi (șef, partener, HR)" | placeholder expects a salutation | nit
- firma.html | "emis de organizator (fără recunoaștere națională ANC)" → "emis de LUCID LABS S.R.L. (fără recunoaștere națională ANC)" | the boss needs the issuer | nit
- inscriere.html | "(emis de LUCID LABS S.R.L., fără recunoaștere ANC)" → "(emis de LUCID LABS S.R.L., fără recunoaștere națională ANC)" | one qualifier everywhere | nit
