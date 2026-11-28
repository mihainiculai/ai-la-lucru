# Funnel review 3: free plan content

**Reviewer:** lead-magnet and content strategist, hands-on AI user.

**What I re-checked:**
- `funnel/plans/*.json`
- `plan.html`, including `shots/funnel4/*plan*`
- `funnel/emails.md`, A0–A3, checked against the JSON with a script

## Score: 8.5 / 10 now, 9 once the two fixes below are in

The content is at a 9. All 25 prompts are still sound and correct for Romania, and A0 matches every plan's `today` prompt and task titles word for word. The altceva title and lede are fixed, and the new hero list of tasks and the first-time line help.

Two small leftovers stop me from signing off.

| Plan / surface | R2 | R3 |
|---|---|---|
| avocat | 9.0 | 9.0 |
| contabil | 9.0 | 9.0 |
| marketing | 8.5 | 9.0 (8.5 until blocker 2 is fixed) |
| antreprenor | 9.0 | 9.0 |
| altceva | 8.5 | 9.0 |
| plan.html presentation | 7.5 | 8.5 (9 after blocker 1) |
| A0–A3 | 8.0 | 8.5 (9 after blocker 2) |

## Remaining blockers for 9

### 1. plan.html: the longer lesson tags still overflow their card on phones

**Where to see it.** In `shots/funnel4/phone_plan_contabil_03.png`, the tag "La curs, lecția 3: Experiența ta, transformată în rețete" runs to the card's right edge. "Textul pentru AI" and the other blocks in that card are pushed past the edge too.

**Cause.** Line 28 sets `white-space` twice: `white-space: normal;` near the start and `white-space: nowrap;` at the end. The later one wins. The grid tracks are now `minmax(0, 1fr)`, so the page no longer scrolls sideways. Instead the card's own inner grid grows to fit the tag.

**Fix.** On line 28 of `plan.html`, delete the trailing `white-space: nowrap;`. The rule then reads:
```css
.lesson-tag { flex: 0 1 auto; white-space: normal; font-size: var(--fs-xs); font-weight: 600; color: var(--text-2); padding: 2px var(--sp-2); border-radius: var(--r-pill); box-shadow: inset 0 0 0 1px var(--line); }
```

### 2. A0 (marketing) no longer matches the plan file

The JSON `promise` was edited after the A0 sync.

**In `funnel/emails.md`, A0, the marketing block, replace:**
> Planul are cinci sarcini din săptămâna ta de marketing, de la raportul de campanii la promoții și landing page. Pornești din date, nu din impresii.

**with:**
> Planul are cinci sarcini din săptămâna ta de marketing, de la raportul de campanii la promoții și landing page. Pornești din date, nu din bănuieli.

This is the second time A0 has drifted after a copy pass. Re-run the JSON-to-A0 check (or the generator) as the last step of every copy pass, not just once after the sync.

## Not blocking (for the content editor, optional)

Several fields are over the SPEC limits. That only matters for how much the reader has to read on a phone:

| Plan | Field | Length | Limit |
|---|---|---|---|
| contabil | T5 `check` | 195 chars | 140 |
| contabil | T2 `give` | 125 chars | 120 |
| marketing | T3 `check` | 142 chars | 140 |
| avocat | `rule` | 225 chars | 220 |
| altceva | `rule` | 228 chars | 220 |

A shorter contabil T5 `check` (138 chars):
> Fiecare cifră, cu contul și coloana din balanță; rezultatul cumulat, cu soldul lui 121 sau, la închidere anuală, cu rulajele claselor 7 și 6.
