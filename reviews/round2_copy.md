# Round 2: copy re-score (native Romanian senior copywriter)

I re-read all the pages, demos.js and the COHORT strings in funnel.js after the round 1 fixes, including the new copy: the dialog consent, the closing link, the checkout notices, the firma tax note, the FAQ answers and the demo changes.

I did not score down the owner decisions listed in round1_changes.md: the Singularity superlative, the hero credentials, the guarantee line and the Adobe wording.

The round 1 fixes landed cleanly. The demos are now excellent: the commercial lease, the VAT-paying company, the quote requests, the made-to-measure exception, and the status cells that spell out the values. Diacritics are still clean.

## Scores

| Dimension | Round 1 | Round 2 |
|---|---|---|
| **Overall** | 7.5 | **8.5** |
| Naturalness | 8 | 8.5 |
| Clarity | 7.5 | 8.5 |
| Consistency | 7 | 8 |
| Persuasion without hype | 8.5 | 9 |
| Correctness | 6.5 | 8.5 |

The main thing still holding the score below 9 is the Claude Pro cost. The pricing card says "cam 200 de lei pe toată durata cursului", while the checkout, the confirmation page and the firma page (twice) still say "cam 100 de lei pe lună". The rest is a handful of new lines that read as translated, and two pieces of logic that the new consent checkbox has made wrong.

## Remaining replacements (23: 0 blocker, 13 important, 10 nit)

Old strings are copied exactly from the source. In plan.html, inscriere.html, confirmare.html and firma.html, "e‑mail" is written with a non-breaking hyphen (U+2011), and the strings below keep it. On index.html, every replacement is the same length or shorter.

index.html | "Folosești ChatGPT doar ca pe un chat: întrebi, copiezi, lipești" → "Folosești ChatGPT doar așa: întrebi, copiezi, lipești" | "ChatGPT ca pe un chat" is circular | important
index.html | "Da, cu trei reguli. Unu: nu lipești nume, CNP-uri, adrese sau numere de dosar; le înlocuiești cu [Client A]. Doi: setezi contul ca datele tale să nu fie folosite la antrenarea modelelor; îți arătăm unde, în prima săptămână. Trei: pentru documente cu date personale ale clienților folosești un cont de firmă (Claude Team), care vine cu un contract de prelucrare a datelor. Lecția 4 e despre asta" → "Da, cu trei reguli. Întâi, nu lipești nume, CNP-uri, adrese sau numere de dosar: le înlocuiești cu [Client A]. Apoi, setezi contul ca datele să nu fie folosite la antrenarea modelelor; îți arătăm unde, în prima săptămână. Iar pentru documente cu date personale ale clienților folosești un cont de firmă (Claude Team), care vine cu un contract de prelucrare a datelor. Lecția 4 e despre asta." | "Unu/Doi/Trei" is a calque; missing period | important
index.html | "Dacă plătești în rate, nu mai plătești ratele rămase. Ne scrii un e-mail și atât" → "Dacă ai ales ratele, nu le mai plătești pe celelalte. Ne scrii doar un e-mail." | "plătești" repeated; missing period | important
index.html | "Nu ești gata? Primește gratuit planul pentru meseria ta" → "Te mai gândești? Ia-ți gratuit planul pentru meseria ta" | "Nu ești gata" is a calque | important
funnel.js | "Dacă plătești în rate, nu mai plătești ratele rămase." → "Dacă ai ales ratele, nu le mai plătești pe celelalte." | "plătești" repeated | important
inscriere.html | "Separat, pe durata cursului: abonamentul Claude Pro, cam 100 de lei pe lună, plătit direct către Anthropic." → "Separat: abonamentul Claude Pro, cam 200 de lei pe toată durata cursului, plătit direct către Anthropic." | contradicts the pricing card | important
inscriere.html | "Ai dreptul legal să te retragi în 14 zile, fără să spui de ce. În plus, îți dăm banii înapoi dacă renunți înainte de a șasea sesiune." → "Ca persoană fizică, ai dreptul legal să renunți în 14 zile de la înscriere, fără să spui de ce." | right is consumers-only; repeats the refund line | important
confirmare.html | "Abonamentul costă cam 100 de lei pe lună." → "Abonamentul costă cam 200 de lei pe toată durata cursului." | contradicts the pricing card | important
plan.html | "Promoții sau Spam și mută-l în Principale, ca să primești și următoarele e‑mailuri." → "Promoții sau Spam și mută-l în Principale." | further e-mails need consent | important
plan.html | "cu numele părților și numărul dosarului acoperite." → "cu numele părților și numărul dosarului anonimizate." | "acoperite" is ambiguous | important
firma.html | "Pentru multe firme, cursul e o cheltuială cu pregătirea profesională a angajatului, deductibilă la impozitul pe profit, iar pentru angajat nu e venit impozabil, dacă are legătură cu postul lui. La microîntreprinderi regulile diferă." → "Dacă firma plătește impozit pe profit, cursul e de regulă o cheltuială deductibilă cu pregătirea profesională. Pentru tine nu e venit impozabil, dacă are legătură cu postul tău. Microîntreprinderile au alte reguli." | vague; condition attaches to the wrong clause | important
firma.html | "Separat, pe durata cursului, e nevoie de un abonament Claude Pro, cam 100 de lei pe lună." → "Separat, e nevoie de un abonament Claude Pro: cam 200 de lei pe toată durata cursului." | contradicts the pricing card | important
firma.html | "plus un abonament Claude Pro de circa 100 de lei pe lună cât durează cursul" → "plus un abonament Claude Pro de circa 200 de lei pe toată durata cursului" | the boss needs the total | important
index.html | "'Planul tău, pentru meseria ta'" → "'Planul tău pentru meseria ta'" | stray comma | nit
index.html | "cu un AI pe care știi să-l verifici" → "cu AI pe care înveți să-l verifici" | honest promise; replace all 3 | nit
inscriere.html | "Lasă-ne e‑mailul și îți scriem când deschidem grupa următoare." → "Scrie-ne și îți spunem când deschidem grupa următoare." | no e-mail field shown | nit
plan.html | "Patru întrebări scurte, ca să-ți trimitem doar ce te ajută" → "Patru întrebări scurte, ca să știm ce te ajută" | e-mails may not be consented | nit
plan.html | "Ținem cont de răspunsuri în e‑mailurile următoare." → "Ținem cont de ele când pregătim exemplele de la curs." | e-mails may not be consented | nit
plan.html | "ce întrebări rămân deschise" → "ce a rămas nelămurit" | calque of "open questions" | nit
plan.html | "'Cifrele, cu balanța.'" → "'Cifrele, comparate cu balanța.'" | elliptic, unclear | nit
firma.html | "Factura prin e-Factura" → "Factură transmisă prin e-Factura" | "factura" repeated | nit
firma.html | "un proiect final pe un proces real de la noi" → "un proiect final construit pe un proces real din firmă" | colloquial in a formal e-mail | nit
firma.html | ">Înscrie-te, plătește firma</a>" → ">Înscrie-te cu factură pe firmă</a>" | telegraphic button | nit

These two points are outside the replacement format; the owner should check them:
- The FAQ recommends Claude Team for client data. Team has its own per-seat price and a minimum number of seats, so a solo lawyer or accountant may not be able to use it.
- `ofJob()` and the plan title still lowercase the job the visitor typed, so "HR" becomes "munca de hr". This is a code change.

With the 13 important items applied, I would score the copy 9.
