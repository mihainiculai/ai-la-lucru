# Funnel review 4: free plan content

**Reviewer:** lead-magnet and content strategist, hands-on AI user.

**What I re-checked:**
- `funnel/plans/*.json`
- `plan.html`, including `shots/funnel5/phone_plan_contabil_03.png`
- `funnel/emails.md`, A0–A3. A0 is checked against the JSON with a script.

## Score: 9 / 10 (after the one fix below; 8.5 as it stands)

Both round-3 blockers are fixed:
- **Lesson tags** now wrap inside the card at 390px, and no card edge is clipped.
- **A0** matches all five plans word for word: promise, why, the today prompt, and the titles of tasks 2–5.

The new A2 examples for marketers are better than the old ones. The 30-day lowest-price rule and the ROAS averaging are real, expensive mistakes, and both tie into plan tasks 2 and 1.

| Plan / surface | R3 | R4 |
|---|---|---|
| avocat, contabil, antreprenor, altceva | 9.0 | 9.0 |
| marketing | 8.5 | 9.0 |
| plan.html presentation | 8.5 | 9.0 |
| A0–A3 | 8.5 | 8.5 (9 after the fix) |

## Remaining blocker for 9

### A2 (marketing): the opening line no longer matches the examples

**The problem.** A2 still opens, for every job, with "În al doilea exemplu de pe site, AI-ul a scris un paragraf care arăta impecabil. Avea două greșeli."

The site's second example for marketers is still the photo licence and the made-up 87% study (`demos.js`, line 77). The new marketing block describes two different, hypothetical mistakes. A marketer who ran the demo reads "pe site … două greșeli" and then gets two mistakes they never saw.

**Fix.** In `funnel/emails.md`, A2, replace the opening line with:
```text
[DACĂ meserie ≠ marketing]
În al doilea exemplu de pe site, AI-ul a scris un paragraf care arăta impecabil. Avea două greșeli.
[/DACĂ]
[DACĂ meserie = marketing]
Pe site ai văzut două greșeli ale AI-ului: fotografia „luată de pe Google” și studiul cu 87% care nu există. Uite încă două, mai scumpe, pe care le face la fel de sigur pe el.
[/DACĂ]
```

## Not blocking

When a lesson tag wraps to two lines, its pill shape (`--r-pill`) looks like a lozenge. Change `.lesson-tag` to `border-radius: var(--r-m)`, or keep the pill only while the tag fits on one line.
