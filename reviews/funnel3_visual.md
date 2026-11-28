# Funnel review 3: visual / art direction

Evidence: `shots/funnel4/*`, compared against `reviews/funnel2_visual.md`.

## Score: 8.3 / 10 (round 2: 7.8). Expected 9.0 once blocker 1 is fixed.

| Criterion | R2 | R3 |
|---|---|---|
| Hierarchy | 7.5 | 8.5 |
| Typography | 8 | 8.5 |
| Colour / palette discipline | 8.5 | 9 |
| Spacing (4/8 grid) | 8 | 8.5 |
| Alignment / centring | 7 | 8.5 |
| Consistency with index.html | 8 | 8.5 |
| Phone rendering | 6.5 | 8 (confirmare is broken; everything else is good) |
| Desktop rendering | 7.5 | 8 (confirmare is broken; everything else is good) |

**Verified as fixed:**
- **Plan, phone:** the overflow is gone (`phone_plan_contabil_02`).
- **Checkout choice cards:** the dot sits on the title's row and the price drops below (`phone_inscriere_rate_00`).
- **Plan hero:** the task index fills the left column.
- **Rule card:** it hugs its content and has the petrol tint (`desk_plan_avocat_02`).
- **Dialog:** no cropped ring, and 32px padding on desktop.
- **Lab button:** the label stays on one line.
- **firma builder:** both action buttons are full width and equal.

---

## Blocker for 9

### 1. confirmare.html: the "Ce urmează" timeline is broken on both phone and desktop (new regression)
`desk_confirmare_00` and `phone_confirmare_00` show only step 1 styled. Steps 2–4 appear as bulleted, unstyled list items. On desktop they spill into the right-hand column, and the "Ce ai vrea…" card is pushed to full width at the bottom.

The cause is a markup error in line 70, at the end of step 1, which the new in-app hint introduced:
```html
<p class="muted tiny" id="inapp" hidden>Ești în aplicația Facebook sau Instagram? … ca să adaugi sesiunile.</div></div></li>
```
The `<p>` is never closed, and the extra `</div>` closes the ancestor `.stack`. That pops `ol.next` early, so items 2–4 end up outside the list. Fix:
```html
<p class="muted tiny" id="inapp" hidden>Ești în aplicația Facebook sau Instagram? Deschide pagina în browser (meniul cu trei puncte) ca să adaugi sesiunile.</p></div></li>
```
After fixing it, run the page through an HTML validator, or check `document.querySelectorAll('.next > li').length === 4`.

---

## Polish (not blocking 9)
- **confirmare, phone:** the primary button wraps to "Adaugă în calendar (iPhone, / Outlook)". Shorten the label to "Adaugă în calendar", since the paragraph above already names iPhone and Outlook.
- **Heading system:** firma's "Cere proforma" and plan's "Ai o întrebare…" are still sans `h3` section titles. Use `class="display h2"`.
- **Placeholder highlights:** in plan they are still grey petrol, while firma's are brass. Fix: `.prompt mark { background: var(--hl); }`.
- **Lead dialog opened from outside the lab** (`dlg_out_phone`): the consent line already says "pentru avocați" before any job chip is chosen. Use a neutral line ("…pentru meseria ta") until a chip is picked.
- **Lab table** (`lab_cta_desk`, `lab_cta_phone`): the last rows are blank while the counter reads "8 din 8". This is probably the screenshot catching the stagger mid-animation. Confirm that the rows fill in at the end of the run.
