# Funnel review 2: free plan content

Reviewer role: lead-magnet and content strategist, and a hands-on AI user.
Re-read: `funnel/plans/*.json`, `plan.html`, `shots/funnel3/*plan*`, a fresh 390px snapshot of `plan.html?p=contabil`, and `funnel/emails.md` (A0–A3).

## Overall score: 8.5 / 10 (round 1: 7.5)

Almost every round-1 fix landed, and landed well:
- Pseudonyms are now outside the brackets, and the markers are now in capitals.
- avocat T2/T4 and contabil T3/T5 are rewritten, and marketing now speaks to an in-house generalist.
- antreprenor has a new e-Factura task.
- Each task has a `course` line and the lesson titles.
- There is a "turn off training" line.
- A0 is built from the plan.
- A1–A3 name tasks from the plan.

I checked all 25 prompts again. I found no Romanian fact errors and no risky instructions. Three things still stand between this and a 9.

| Plan / surface | R1 | R2 |
|---|---|---|
| avocat | 8.0 | **9.0** |
| contabil | 8.5 | **9.0** |
| marketing | 7.0 | **8.5** |
| antreprenor | 7.5 | **9.0** |
| altceva (birou) | 8.0 | **8.5** (typed-job mismatch, blocker 3) |
| plan.html presentation | 7.0 | **7.5** (phone overflow, blocker 1) |
| A0–A3 deliver and build on the plan | 6.5 | **8.0** (copy drift, blocker 2) |

---

## Remaining blockers for 9

### 1. plan.html: task cards overflow the screen on phones

**What happens.** At 390px every task card runs past the right edge. Text is cut off, for example "…care nu apar în", "(nu poza),", "…clientului, cu". You can see it in `shots/funnel3/phone_plan_contabil_01.png`, `_02.png` and `phone_plan_avocat_01.png`, and I reproduced it in a fresh snapshot.

**Cause.** `.lesson-tag` has `white-space: nowrap`. Its text now includes the lesson title, so the longest tag is about 400px wide. Example: "La curs: lecția 3, Experiența ta, transformată în rețete". That tag sets the minimum width of the single-column `.tasks` grid track, so the track grows wider than the screen.

**Fix.** In the `<style>` of `plan.html`:
```css
.tasks { grid-template-columns: minmax(0, 1fr); }
.lesson-tag { white-space: normal; }
```
In the `@media (min-width: 900px)` block, change `.tasks { grid-template-columns: 1fr 1fr; … }` to `grid-template-columns: repeat(2, minmax(0, 1fr));`.

### 2. A0–A2 have already drifted from the plan files

A0 says it is copied word for word from the JSON, but the two have already diverged. The page label is also out of step with the emails.

| Where | Now in `emails.md` | Replace with (the JSON is the source) |
|---|---|---|
| A0, avocat, `promise` line | Planul are cinci sarcini din săptămâna unui avocat pe care AI-ul le grăbește, fără să-i lași termenele procedurale sau jurisprudența. | Planul are cinci sarcini din săptămâna unui avocat pe care AI-ul le face mai repede. Termenele procedurale și jurisprudența rămân la tine. |
| A0, avocat, prompt | …După e-mail, separat, listează ce ai înțeles nesigur din notițe… | …După e-mail, separat, listează ce n-ai înțeles sigur din notițe… |
| A0, marketing, task 5 | 5. Landing page-ul verificat contra reclamei | 5. Landing page-ul, comparat cu reclama |
| A0, altceva, `promise` line | …la raportul pentru șef, cu prompturi gata de lipit. | …la raportul pentru șef, cu texte gata de lipit în chat. |
| A1, altceva task line | firul de e-mailuri pe care trebuie să-l tranșezi. | firul de e-mailuri pe care trebuie să-l închizi. |
| A0, line after the profession blocks | Fiecare sarcină din plan se termină cu „Verifici tu”: rândurile pe care le verifici înainte ca rezultatul să plece mai departe. | Fiecare sarcină din plan are un rând „Partea ta”: ce verifici înainte ca rezultatul să plece mai departe. |
| A2, before the profession lines | De asta fiecare sarcină din plan se termină cu „Verifici tu”: e lista scurtă a locurilor în care AI-ul greșește la sarcina aceea. Nu verifici tot textul, verifici rândurile acelea. | De asta fiecare sarcină din plan are un rând „Partea ta”: lista scurtă a locurilor în care AI-ul greșește la sarcina aceea. Nu verifici tot textul, ci doar rândurile acelea. |

To stop the drift from coming back, generate the A0 profession blocks from the JSON with the same script that embeds the plans into `plan.html` (`tools/embed_plans.py`). Hand-editing the email only is what caused the drift.

### 3. altceva: the page title still promises a plan for the job the visitor typed

**What happens.** Say someone typed "Profesor" or "Inginer proiectant". They see "5 sarcini din munca de profesor…" above five Outlook, Teams and SharePoint tasks, which reads like bait-and-switch.

**Already right elsewhere.** A0 handles this case correctly: the subject says "munca de birou" and the email adds the line "Ne-ai spus că lucrezi ca…". The page should say the same thing.

**Fix.** In the `plan.html` script, replace the `const of = …` line with:
```js
const of = key === 'altceva' ? 'birou' : F.PROFS[key].of;
```
Then replace `$('#planLede').textContent = data.promise;` with:
```js
$('#planLede').textContent = (job ? `Ne-ai spus că lucrezi ca ${job}. Am ales sarcinile de birou pe care le are aproape oricine; la curs le aplici pe munca ta. ` : '') + data.promise;
```

---

## What would make this a 9

Apply the two CSS lines, the seven text replacements and the two JS lines above. After that the content is a 9:
- **avocat, contabil and antreprenor** are already at 9.
- **marketing and altceva** reach 9 once blocker 3 and the drift fix are applied. Marketing's remaining gap is a design choice, not a defect: the "today" task (the CPA decomposition) is demanding for a generalist.
