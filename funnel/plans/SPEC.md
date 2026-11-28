# Spec: the free plan for one profession (the lead magnet)

## Context

"AI la lucru" is a live AI course in Romanian for non-technical professionals: 10 sessions in 5 weeks, 2,190 lei. On the website, visitors try three demos and leave their email to get "Planul tău: 5 sarcini din munca de [meserie] pe care le poți da AI-ului de luni". The plan opens on `plan.html` and also arrives by email.

**The problem.** The current plans are generic. A marketer, a lawyer or an accountant reads them and thinks "I knew that". The plan is the first proof of expertise. If it's shallow, nobody buys a 2,190 lei course from the same people.

**The goal.** Someone who does this job every day should read it and think "these people understand my work". They should also be able to use one task the same afternoon and save real time.

## Who reads it

Romanian professionals, 30–55, who use ChatGPT a little or not at all. They are experts in their own field and allergic to generic advice and hype.

## Write it like this

- **Specific Romanian situations, with the real names.** ANAF, SPV, e-Factura, D112, D300, Declarația unică, REVISAL, ONRC, ICCJ, portalul instanțelor (portal.just.ro), Meta Ads Manager, Google Ads, GA4, eMAG Marketplace, SmartBill, Oblio, Saga and so on, wherever they fit the job.
- **Each task names a recurring, painful, concrete job.** Not "analiză de date" but "raportul lunar de campanii pentru clientul care întreabă de ce a crescut CPA-ul".
- **Facts must be correct for Romania as of November 2026.** If you aren't sure of a rule, figure or deadline, don't state it; make the task about checking it instead. Known facts: standard VAT rate 21% since 1 August 2025. Declarația unică is due 25 May.
- **Never invent statistics, studies or "X% faster" claims.** The `saves` field is an honest, modest estimate per occurrence, framed as an estimate, e.g. "cam 1 oră de fiecare dată".
- **Each prompt must work today in free ChatGPT, Claude or Gemini by pasting text.** No tools or agents needed. Write it in Romanian, ready to copy, with `[placeholder-uri între paranteze drepte]` for the reader's data. Each prompt should:
  - give the AI a role and the context;
  - state the exact output format (a table, a list, an email under 150 words, and so on);
  - say what it must not do (invent sums, deadlines or sources);
  - ask it to flag what it isn't sure of.
  Aim for 60–140 words.
- **Data safety.** Prompts must never ask for names, CNPs, IBANs or case numbers; they use `[Client A]`.
- **Each `check` tells the expert exactly what to verify,** and against what source.
- **Map each task to the lesson where the course takes it further:**
  1. Un asistent care te cunoaște (context, instructions)
  2. Agenți care duc treaba la capăt (agents working with files)
  3. Experiența ta, transformată în rețete (repeatable recipes/skills)
  4. AI conectat la e-mail și documente (connections, data safety)
  5. Cât de des greșește AI-ul (measuring and reducing errors)
  6. Sarcini care pornesc singure (scheduled/triggered tasks)
  7. O aplicație pe care doar o descrii (small apps)
  8. Când treaba e mai mare (multi-step processes)
  9. Două drumuri (bringing it into the firm or your own business)
  10. Ziua prezentărilor
- **Language.** Natural Romanian, written by a Romanian expert in this field, using "tu". No English calques, hype or exclamation marks; correct diacritics (ș, ț). Keep each field short, because people read this on phones.

## Output

Write exactly one file, `funnel/plans/<job>.json`, UTF-8, valid JSON:

```json
{
  "of": "contabil",
  "promise": "One sentence under the title: what these 5 tasks give this professional (max 140 chars).",
  "today": { "title": "Încearcă azi: …", "why": "One sentence: why this one first (max 140 chars).", "prompt": "the full prompt" },
  "tasks": [
    {
      "title": "Short, concrete (max 60 chars)",
      "pain": "One sentence: what this costs you today, concretely (max 140 chars)",
      "give": "What you paste in (max 120 chars)",
      "get": "What you get back (max 120 chars)",
      "prompt": "The full ready-to-paste prompt",
      "check": "What you verify and against what (max 140 chars)",
      "saves": "Estimare: … (max 60 chars)",
      "lesson": 1
    }
  ],
  "rule": "The one data-safety rule that matters most for this job (max 220 chars)"
}
```

- Exactly 5 tasks.
- The `today` prompt is the easiest, highest-value one and may repeat task 1's prompt.
- `of` is the word that follows "munca de" in the title.

After writing the file, validate it: `python -c "import json;json.load(open(PATH,encoding='utf-8'))"`. Then reply with two lines: the file path, and the 5 task titles.
