# AI la lucru: website and funnel

This is the site for the live course "AI la lucru": 10 sessions over 5 weeks, starting Tuesday 2 February 2027, at 2,190 lei.

It's a static site written in plain HTML, CSS and JS, with no build step.

## Run it locally

```
python -m http.server 5180 --bind 127.0.0.1
```

Then open http://127.0.0.1:5180/.

## Pages and how to reach them

| Page | What it is | How you get there |
|---|---|---|
| `index.html` | The landing page: hero, who it's for, the lab (3 demos per job), a week of the course, curriculum, founders, price, FAQ | Home |
| `plan.html?p=<job>` | The free plan: 5 tasks for that job, with prompts ready to paste | "Primește planul gratuit" in the lab, then submit the form |
| `inscriere.html` | Checkout in 4 steps: details, payment plan, invoice, payment | Any "Rezervă-ți locul" button |
| `confirmare.html` | Thank-you page and next steps | After checkout |
| `firma.html` | Pack for when the company pays: an email to the boss and a proforma | The "pe firmă" link next to the price, or the checkout |
| `board.html` | The original design board where the owners picked sections | Direct link only |

`<job>` is one of `avocat`, `contabil`, `marketing`, `antreprenor`, `hr`, `vanzari`, `manager`, `consultant`, `achizitii`, `financiar`, `imobiliare`, `profesor` or `altceva`.

To add a job: write `funnel/plans/<job>.json` (see `funnel/plans/SPEC.md`), add its entry to `demos.js` and to `PROFS` in `funnel.js`, add it to the picker, the dialog chips, the `?pentru=` check and `LEDE` in `index.html` and to the key list in `tools/embed_plans.py`, then run `embed_plans.py` and `bump_assets.py`. Then write its blocks in `funnel/emails.md` (A0, A1, A2, A3, A5, H1, B2), each one right before the matching `altceva` block; the A0 block is copied from the plan file.

The picker shows 11 jobs plus "Altceva" (a 4×3 grid). `achizitii` has a plan, demos and e-mail blocks but no card: it is reachable only by link (`?pentru=achizitii`, `plan.html?p=achizitii`). To list a new job, take another one off the grid the same way.

## Where things live

- **Landing CSS and JS**: inline in `index.html`. The design tokens are at the top, as spacing `--sp-*`, durations `--d-*` and easings `--ease-*`.
- **Shared funnel styles and logic**: `funnel.css` and `funnel.js`. Course facts (price, dates, seats) are in `COHORT` in `funnel.js`.
- **Demo content per job**: `demos.js`.
- **Free plans**: `funnel/plans/*.json`. Embed them into `plan.html` with `python tools/embed_plans.py`.
- **Email sequence**: `funnel/emails.md`. Setup notes, the Claude Team setup and the economics are in `funnel/README.md`.
- **Research behind the use cases**: `funnel/research/`.
- **Design decisions**: `decisions.md`. Review rounds are in `reviews/`.

## URL hooks for testing and screenshots

| Hook | What it does |
|---|---|
| `?pentru=<job>` | Ad variant: changes the hero text and opens the lab on that job |
| `?prof=<job>&demo=0\|1\|2&run` | Opens a demo directly |
| `?dlg=lab` | Opens the sign-up dialog |
| `?invat` | Expands the lesson details |
| `?programa=a\|b\|c` | Switches the curriculum style |
| `?pas=N` | Jumps to a checkout step (`inscriere.html`) |
| `?azi=YYYY-MM-DD` | Fakes the date (`inscriere.html`) |

## Stubs and placeholders before launch

The external connections are stubs. They log an event and store data in the browser's localStorage, so the whole flow can be clicked through, but nothing is sent anywhere. This covers:

- the email tool;
- payments (Stripe);
- the ANAF company lookup;
- tracking (`Funnel.track` pushes to `dataLayer`).

Placeholders still to replace:

- founder photos;
- the contact email and phone (`salut@[domeniu].ro`, `07xx xxx xxx`);
- the IBAN;
- the team price.

## Before deploying

1. **Stamp asset versions** after any change to `funnel.js`, `funnel.css` or `demos.js`. Otherwise returning visitors can get an old cached script with a new page:
   ```
   python tools/bump_assets.py
   ```
2. **Make the social preview absolute.** In `index.html`, `plan.html` and `firma.html`, change `og:image` to `https://<domain>/og.png` and add `og:url`. To regenerate the image, run `python tools/make_og.py`.
3. **Serve `404.html`** as the not-found page. It uses root-relative paths. `robots.txt` blocks `/tools/`.
4. **Replace the placeholders:**
   - legal pages: terms, privacy, cookies, withdrawal;
   - the contact email and phone;
   - the IBAN on `confirmare.html`;
   - the founder photos.
5. **Swap the stubs for real services.** See "Stubs" above.

## Tools

- `tools/snap.py`: headless Edge screenshots. Usage: `python tools/snap.py OUTDIR name=../index.html#section,390x844 ...`
- `tools/_bartest.html`, `tools/_qa_checkout.html`, `tools/_qa_lead.html`: headless test harnesses. Run them with `msedge --headless=new --dump-dom http://127.0.0.1:5180/tools/<file>`.
- `tools/apply_edits.py`: applies reviewer find/replace JSON safely. An edit is applied only when its text matches exactly once.
- `tools/bump_assets.py`: stamps asset versions. `tools/make_og.py` builds the social image and favicons.
