# Round 3: copy re-score (native Romanian senior copywriter)

I re-read all the pages, demos.js and funnel.js after the 23 round-2 replacements, including the new copy listed in round2_changes.md. The owner decisions still hold and are not scored: the Singularity superlative, the hero credentials, and the Adobe wording.

All the round-2 fixes read correctly. Claude Pro is now about 200 lei everywhere. The FAQ refund answer and the plan opt-in are clean. The Google Calendar note is clear and natural. Diacritics are still clean.

## Scores

| Dimension | R1 | R2 | R3 |
|---|---|---|---|
| **Overall** | 7.5 | 8.5 | **8.5** |
| Naturalness | 8 | 8.5 | 9 |
| Clarity | 7.5 | 8.5 | 9 |
| Consistency | 7 | 8 | 9 |
| Persuasion without hype | 8.5 | 9 | 9 |
| Correctness | 6.5 | 8.5 | 8 |

Overall stays at 8.5 because the new copy brought in three problems:
- The checkout privacy line says "doar" (only), but the data is also used for reminders and Zoom links.
- The firma certificate line uses the wrong term for accreditation.
- The pricing lede has a "fără risc" calque.

With the 4 important items below fixed, I would sign the copy: a 9.

## Remaining replacements (8: 0 blocker, 4 important, 4 nit)

Old strings are verified as unique and exact. "e‑mail" in the funnel pages uses U+2011, but none of the strings below contain it. Every index.html replacement is shorter than the original or the same length.

index.html | "Primele cinci sesiuni sunt fără risc: dacă renunți, îți dăm banii înapoi." → "Dacă renunți înainte de a șasea sesiune, îți dăm banii înapoi." | "fără risc" calque; "when?" unclear | important
index.html | "Pentru toate astea ajunge Claude Pro. Dacă vrei mai târziu să lucrezi cu documente reale ale clienților, un cont de firmă (Claude Team) vine cu un contract de prelucrare a datelor." → "Pentru asta ajunge Claude Pro. Pentru documente reale ale clienților îți trebuie, mai târziu, un cont de firmă (Claude Team), cu contract de prelucrare a datelor." | "vine cu" hides that it's required | important
inscriere.html | "Datele tale le folosim doar pentru înscriere și factură." → "Datele tale le folosim doar pentru curs: înscriere, factură și mesajele despre sesiuni." | "doar" false: reminders, Zoom | important
firma.html | "și un certificat de participare la final, emis de noi (nu e o diplomă acreditată)." → "iar la final, un certificat de participare emis de noi (nu e acreditat ANC)." | HR's term is "acreditat ANC" | important
index.html | "exemple pe meseria mea, programa și data de start" → "exemple din munca mea, programa și data de start" | "exemple pe" is a calque | nit
inscriere.html | "(opțional; necesar pentru WhatsApp)" → "(opțional, dar necesar pentru WhatsApp)" | semicolon in parentheses is clunky | nit
confirmare.html | "Păstrăm locul 3 zile lucrătoare; după ce vine plata, primești factura." → "Păstrăm locul 3 zile lucrătoare, cel mult până pe 31 ianuarie. După ce vine plata, primești factura." | match the checkout wording | nit
firma.html | "Păstrăm locul 3 zile lucrătoare.</p>" → "Păstrăm locul 3 zile lucrătoare, cel mult până pe 31 ianuarie.</p>" | match the checkout wording | nit

Note: the firma certificate item's old string starts at "și", so the comma before it stays. After the replacement the line reads: "Factură transmisă prin e-Factura, plata cu cardul sau prin transfer, iar la final, un certificat de participare emis de noi (nu e acreditat ANC)."
