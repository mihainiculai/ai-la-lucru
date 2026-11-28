# Round 3: motion review

Method:
- Re-read the code after `round2_changes.md` and looked at `shots/review3/`.
- Measured the agent demo live in the browser pane at 798px wide.
- Replayed the hero marker in the browser pane.
- No headless Edge profiles were created in this round.

## Scores (round 2 in brackets)

| Area | Score |
|---|---|
| **Overall** | **8.5** (7.5) |
| Choreography | 8.5 (7.5) |
| Feedback to user actions | 8 (7) |
| Consistency with tokens | 8 (8) |
| Performance safety | 8 (7.5) |
| Restraint | 9 (8.5) |

## Round-2 blockers, re-checked

| Blocker | Status |
|---|---|
| View Transitions: types, reduced motion, logo | **Done, correct.** Swaps are typed `swap`, with a `try` fallback for older Chromium. `@view-transition { navigation: none }` applies under reduced motion in both stylesheets. `.nav .logo` is named `brand` and unnamed during swaps. |
| Dialog exit | **Done, good.** 180ms accelerate on desktop, 320ms sheet-out on phone. Esc and backdrop clicks share the same path; reduced motion closes instantly; there's a 400ms safety timer. The grabber drag is a nice touch. |
| Confirmation timing | **Done.** Headline at 400ms, lede at 520ms. |
| Single-stroke marker | **Partly done.** It's one element now, but with `box-decoration-break: clone`. See blocker 2. |
| Ghost rows | **Regressed.** See blocker 1. |

---

## Remaining blockers for a 9

### 1. The agent run still pushes the page, now in both directions

`renderAgent` builds the ghost rows correctly. But `runAgent` still runs `rowsEl.textContent = ''` on its reset line, then rebuilds the rows as `pending` about 2s later. So the ghosts vanish the moment you click.

Measured at 798px, height below the carousel:

| Time after click | Change |
|---|---|
| On click | −142px (485 → 343) |
| About 2.3s | +142px |
| End | +24px for the result line |

This is now worse than round 2.

**Fix part 1: in `renderAgent`, give the status cell its colour class and pre-render the result invisibly.**

Replace the `A.rows.forEach(...)` line:

```js
A.rows.forEach(r => { const tr = el('tr', 'ghost' + (r[3] !== 'ok' ? ' flag' : ' okrow'));
  [r[0], r[1], r[2], r[3] === 'ok' ? A.okLabel : r[3]].forEach((v, i) => tr.appendChild(el('td',
    i === 1 ? 'r' : i === 2 ? 'r paid' : i === 3 ? (r[3] === 'ok' ? 'ok' : 'bad-cell') : '', v)));
  rowsEl.appendChild(tr); });
```

Replace `$('#agentResult').textContent = '';` with:

```js
const res0 = $('#agentResult'); res0.textContent = '';
res0.append(el('b', '', A.result[0]), document.createTextNode(A.result[1])); res0.classList.add('ghost');
glue(rowsEl); glue(res0);
```

**Fix part 2: in `runAgent`, re-ghost the rows instead of deleting them, then reveal them in place.**

On the reset line, replace `res.textContent = ''; rowsEl.textContent = '';` with:

```js
[...rowsEl.children].forEach(tr => tr.classList.add('ghost')); rowsEl.setAttribute('aria-hidden', 'true');
res.classList.add('ghost'); $('#agentLive').textContent = '';
```

Delete everything from `const trs = A.rows.map(` through `glue(rowsEl); rowsEl.removeAttribute('aria-hidden');`, and the `pending` loop. Put this in their place:

```js
rowsEl.removeAttribute('aria-hidden');
for (const tr of [...rowsEl.children]) { await w(150); if (!alive()) return; tr.classList.remove('ghost'); }
```

Replace `res.append(el('b', '', A.result[0]), document.createTextNode(A.result[1])); glue(res);` with:

```js
res.classList.remove('ghost'); $('#agentLive').textContent = res.textContent;
```

**HTML (line 743):** move the live region off the ghosted paragraph.

```html
<p class="agent-result" id="agentResult"></p><p class="sr-only" id="agentLive" role="status"></p>
```

**CSS:** replace lines 382–383 (the `tr` opacity and `.pending` rules).

```css
.sheet tbody td { transition: color var(--d-panel) var(--ease-decelerate); }
.agent-result.ghost { visibility: hidden; }
```

**Acceptance test:** the `#labCta` top must stay the same, to the pixel, from before the click to the end of the run, at 375, 798 and 1280px wide.

### 2. The marker sweeps line by line in parallel, not as one stroke (one-line fix)

With `box-decoration-break: clone`, each line fragment gets its own `background-size: 0 → 100%`. "doi" (83px, line 2) and "ingineri de la Adobe." (530px, line 3) start together, so you see two sweeps at once rather than one marker crossing the break. The end state is right; the gesture isn't. With `slice`, the percentage spans the fragments end to end, so the stroke finishes "doi", then continues on the next line.

```css
.split .mark { -webkit-box-decoration-break: slice; box-decoration-break: slice; }
```

Optionally, make the duration proportional so the longer phrase doesn't look rushed: `calc(var(--d-hero) + var(--d-panel))` (1120ms). That is still within the hero budget, because the marker starts after the words land.

---

Nothing else blocks a 9. Nits left for polish, not scoring:
- The tab label colour leads the ink by about 70ms.
- The nav morph has no hysteresis.
- The WAAPI call hard-codes `320`.
- The signature underline subpath draws at the same time as the name.

With blockers 1 and 2 fixed and verified, I'd score this a **9**.
