# P2: Landing page round 2, phone-first review + Romanian copy edit

Persona: **Mihaela, 47, partner at a small law firm in Cluj**, on her phone. Where an accountant would react differently, I add a **[Dan, 52, accountant, Brașov]** note.

Sources:
- `website/index.html`: every Romanian string, including the JS SLOTS, WHY, ROWS, LESSONS, PHASES, FAQ and MQ strings, the demo title logic and the button state labels.
- `shots/p2/phone_01–13`, plus `desk_04` and `desk_05`.

Client decisions respected:
- no Adobe non-affiliation line;
- testimonials are examples until launch;
- the testimonial strip moves (paused only for reduced-motion users).

---

## SCORE: 8/10 (P1 7 → P2 8)

On her phone, Mihaela now gets through the whole page without anything covering what she's trying to read. All three demos show their result on one screen, and the title no longer promises lawyer examples it doesn't have.

**Would she buy?** Yes, likely. She would send one e-mail ("Scrie-ne") to ask about confidentiality in her own words, then pay once real names and photos are up and the button leads to a real checkout.

The copy reads as native Romanian throughout.

---

## Round-1 blockers: status

| # | P1 blocker | Status | Notes |
|---|---|---|---|
| 1 | Price bar hides content, including demo results | **Fixed** | phone_04/05/06: the signature, both red phrases with the explanation, and the agent table plus summary row are all visible with no bar. Pricing, curriculum, how-it-works and FAQ are also clear. One edge case remains: the bar is driven by "is a `data-bar` section in view", so it can still sit over the *next* section's top or bottom while the previous one is visible (see SHOULD FIX #1). |
| 2 | Profession choice over-promises | **Fixed for Avocat, Contabil, Antreprenor and Altceva; still wrong for Marketing** | "Începem cu un exemplu pentru avocați" is honest, and "Altceva" → "Trei exemple din munca de birou" is right. But **Marketing has `data-first="0"`**, so "Începem cu un exemplu pentru oameni de marketing" opens on a lawyer's letter about a lease. Not a blocker for Mihaela or Dan, but it is the same bait-and-switch for that segment (SHOULD FIX #2). |

**Remaining blockers: none.**

### Launch gates (client tasks)
- **Every "Rezervă-ți locul" still points to `#pret`.** The one inside the price card jumps to its own section. It needs a real checkout or sign-up target.
- Real names and photos ("[Colegul]", "[Nume complet]", "[compania ta]").
- Footer data: firm, CUI, Reg. Com., address, real e-mail and phone.
- VAT status.
- Expert check of the TVA, declarația unică and lease facts.

---

## Walking through it on the phone

| Screen | Verdict |
|---|---|
| 01 Hero | Clear and credible. Both people are now "Inginer la Adobe", which matches the headline. "teme cu feedback scris" is good. |
| 02 E pentru tine? | Still the best trust screen. The bar appears here, which is fine: nothing interactive is under it. |
| 03 Profession | Easy, big targets, no bar. |
| 04 Context | **Understood without help.** The 1-2-3 strip ("Ceri un răspuns pentru client / Îi spui AI-ului ce să știe / Vezi cum se schimbă"), clear chips, a full meter label, and the signature is visible. The chips are now three equal tiles with the icon above the label. When active, the icon is "×", which some people read as "delete". Acceptable. |
| 05 Greșeala | Understood. "Atinge textul roșu…", with the explanation box directly under the text. "riști amenzi și penalități" is accurate. **[Dan]** He'd nod: PFA + declarația unică + 25 mai + 21% from 1 Aug 2025 are all right. |
| 06 Agentul | Understood. The definition line answers "what's an agent?". The ✓ boxes, "8 din 8 facturi citite", two flagged rows and "Celelalte 6 facturi: în regulă" fit on one phone screen. **[Dan]** He'd like to see what was paid for the two flagged rows (the "Plătit" column is hidden on phone). Minor. |
| 07 Cum arată o săptămână | Excellent, and now fits one screen. |
| 08 Programa | **Fixed:** all four phases are visible as a 2×2 grid with "Lecțiile 0–2" etc. Lesson cards are short and plain. A non-technical reader understands every line. |
| 09 Cu cine înveți | Fine (placeholders). The bar overlaps the top of the dark pricing band as it scrolls in (SF #1). |
| 10 Preț | **Complete:** price, VAT, installments with total, what's included, refund, first and last session (4 Feb – 8 Apr 2027, ten consecutive Thursdays; I checked the dates) and Claude Pro "cât durează cursul". Nothing left to ask. |
| 11 Păreri + FAQ | The strip moves (client's choice); the "Pauză" button is visible. **The bar covers the third FAQ question** while the testimonials are still in view (SF #1). |
| 12 FAQ | Clean; the confidentiality question comes first. |
| 13 Final + footer | The names under the signature are now in the normal font. Good. |

---

## SHOULD FIX

1. **The price bar still overlaps neighbouring sections at the boundaries.**
   - phone_11: it covers "Pot primi factură pe firmă?" while "Ce spun cursanții" is still on screen.
   - phone_09: it sits over the start of the pricing band, showing "2.990 lei / Rezervă-ți locul" on top of "Un singur preț…".
   - *Fix:* decide visibility by which section occupies the bottom ~100 px of the viewport (where the bar would sit), not by whether any `data-bar` section intersects the viewport. E.g. `document.elementFromPoint(innerWidth/2, innerHeight - 50)?.closest('[data-screen]')?.hasAttribute('data-bar')`.
2. **Marketing → lawyer letter.** "Începem cu un exemplu pentru oameni de marketing" opens on a lease letter to a client.
   - *Fix (cheapest):* give Marketing `data-prof=""`, so it gets "Trei exemple din munca de birou".
   - *Fix (better):* a marketing variant of the context demo, e.g. a reply to a client asking for a campaign report.
3. **Desktop only, please verify: ghost nav and slide bleed** (desk_04, desk_05).
   - Both shots show **two navs at once** (the full-width bar with logo and "Vezi cursul" behind the floating pill). `.nav` has `view-transition-name: nav`, so every demo `startViewTransition` (profession pick, context chips) snapshots the nav. If the bar-to-pill morph happens in the same frame, users can see both.
   - desk_05 also shows **the previous slide's letter card peeking in at the far left edge** (x≈0–70), outside the content column.
   - If these are only screenshot timing, ignore them. If not: remove `view-transition-name` from `.nav`, since the morph is a CSS transition anyway; and clip the track on desktop (`overflow: clip` on `.track-clip` at full width, or hide non-active slides with `visibility`).
4. **Agent table on phone [Dan]:** for the two flagged rows only, show the paid amount under the status ("Plătit 2.430,00" / "Plătit: —"). Optional.
5. **Two copy repetitions and one verbless clause** (see table #1–3).

### Register
"tu" throughout; "dumneavoastră"/"vă" only inside the lawyer's letter. Consistent. As before, this is the client's choice, not a blocker.

---

## Romanian copy check

- **Diacritics:** clean. Only comma-below ș/ț, no cedilla forms, nothing missing ă/â/î, and correct „…” quotes. Non-breaking spaces in "20 de locuri", "2.990 lei", "4 februarie" and similar prevent bad line breaks on phone. Good.
- **All P1 corrections were applied and read naturally:**
  - "Cât de util e răspunsul"
  - "Atinge textul roșu…" / "Explicația apare aici."
  - "riști amenzi și penalități"
  - "nimic copiat de mână", and the agent definition line
  - "Principiile… se aplică și în ChatGPT"
  - lessons 6 and 7
  - "Ultima: joi, 8 aprilie 2027"
  - "cât durează cursul"
  - "(3.000 de lei în total)"
  - "Feedback personal, în scris"
  - "Inginer la Adobe"
  - the full context labels
  - "la treabă"
- **Nothing still sounds translated.** The remaining points are style polish.

### TOP COPY CORRECTIONS (OLD copied exactly from index.html)

| # | Where | OLD | NEW | Why |
|---|---|---|---|---|
| 1 | Agent result (JS) | `, găsite în 40 de secunde. De mână, cam un sfert de oră; la 200 de facturi pe lună, ore întregi.` | `, găsite în 40 de secunde. De mână, cam un sfert de oră; la 200 de facturi pe lună, înseamnă ore întregi.` | The last clause has no verb and reads like a note to self. |
| 2 | Ștefan bio | `a pus pe picioare o firmă în care AI-ul face o bună parte din treabă. Te învață cum îl pui la treabă într-o afacere mică.` | `a pus pe picioare o firmă în care AI-ul face o bună parte din muncă. Te învață cum îl pui la treabă într-o afacere mică.` | "treabă" twice in two sentences (a side effect of the "la treabă" fix). |
| 3 | Lesson 6 (JS) | `'Treburi care se fac singure'` | `'Sarcini care pornesc singure'` | "Treburi… treabă" also repeats lesson 8 ("Când treaba e mai mare"). "Sarcini" matches the result line ("o sarcină care rulează săptămânal"). |
| 4 | Lesson 2 (JS) | `Un agent își face singur planul și lucrează direct cu fișierele tale.` | `Un agent își face singur planul și, după ce îl aprobi, lucrează direct cu fișierele tale.` | Matches the demo definition ("după ce îi aprobi planul") and reassures the cautious reader that nothing happens without her OK. |
| 5 | Demo title for Marketing (HTML) | `data-prof="oameni de marketing" data-first="0"` | `data-prof="" data-first="0"` | Until there's a marketing variant, use "Trei exemple din munca de birou" rather than a false promise. |
| 6 | Context, default closing (JS) | `close: [['Cu stimă.'],` | `close: [['Cu stimă,'],` | Even the "generic" letter shouldn't contain a punctuation error a lawyer would notice. Its genericness is the missing name and tone, not wrong punctuation. |

Everything else I'd keep exactly as written.
