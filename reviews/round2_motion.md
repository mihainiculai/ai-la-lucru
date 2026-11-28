# Round 2: motion review

Method:
- Re-read index.html, funnel.css and the four funnel pages after `round1_changes.md`.
- Looked at `shots/review2/`.
- Measured the agent demo live at 375, 798 and 1280px wide.

## Scores (round 1 in brackets)

| Area | Score |
|---|---|
| **Overall** | **7.5** (6.5) |
| Choreography | 7.5 (5) |
| Feedback to user actions | 7 (7) |
| Consistency with tokens | 8 (8) |
| Performance safety | 7.5 (7) |
| Restraint | 8.5 (5) |

**What improved**
- The generic reveals are gone.
- The signature now draws only when seen.
- The confirmation page has a real sequence.
- The hero has an intended moment.
- The phone carousel is steady: 512px throughout the agent run at 375px.

**What still blocks a 9** is the five items below, and nothing else. The tab-label colour lag, the nav hysteresis, the WAAPI token reads, the stagger normalisation and the signature underline subpath stay nits.

---

## Blockers

### 1. The hero marker reads as five dashes, not one stroke

`desk_index_00.png` shows separate bars under "doi", "ingineri", "de", "la" and "Adobe." with gaps at every space. Each word also starts 120ms after the previous one. The eye reads underlined words, not a hand drawing a marker. Put the background on one inline wrapper so it runs through the spaces and across the line break as a single stroke.

JS, in the `[data-split]` block, replace the `words.forEach(...)` line:

```js
const words = text.split(/\s+/), n = +h.dataset.hl || 0, hlFrom = words.length - n;
let run = null;
words.forEach((w, i) => {
  const s = document.createElement('span'); s.className = 'word'; s.style.setProperty('--w', i); s.textContent = w;
  if (n && i === hlFrom) { run = document.createElement('span'); run.className = 'hl-run'; vis.append(run); }
  (run || vis).append(s);
  if (i < words.length - 1) (run || vis).append(' ');
});
```

CSS: delete the two `.split .word.hl` rules and add:

```css
/* one stroke: on a sliced inline box, background-size % spans all line fragments end to end */
.hl-run { background: linear-gradient(var(--hl), var(--hl)) 0 88% / 0% 0.3em no-repeat;
  -webkit-box-decoration-break: slice; box-decoration-break: slice; }
.split.is-in .hl-run { background-size: 100% 0.3em;
  transition: background-size var(--d-hero) var(--ease-standard) var(--d-hero); }
```

### 2. Cross-page View Transitions ignore reduced motion and skip the main hop

There are three problems:

- **Reduced motion is ignored.** `@view-transition { navigation: auto; }` (index.html line 73, funnel.css line 28) is unconditional. The global reset's `*` selector doesn't match `::view-transition-*` pseudo-elements, so reduced-motion users still get the 320ms cross-fade and the logo morph.
- **index.html cuts instead of transitioning.** Its `::view-transition-old/new(root) { animation: none }` (meant for the demo morph) also applies to page navigations. So index ↔ funnel is a hard cut.
- **The landing-page logo isn't named.** Only `.topbar .logo` gets `brand`, so on index → înscriere, the conversion hop, nothing morphs.

index.html: replace lines 72–73.

```css
@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }
html.vt-local::view-transition-old(root), html.vt-local::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
.nav .logo { view-transition-name: brand; }   /* not bare .logo: the footer logo would duplicate the name */
```

index.html `swapView`: scope the root override to same-page transitions.

```js
function swapView(fn) {
  if (document.startViewTransition && !reduced()) {
    const root = document.documentElement; root.classList.add('vt-local');
    const vt = document.startViewTransition(fn);
    vt.ready.catch(() => {});
    vt.finished.catch(() => {}).then(() => root.classList.remove('vt-local'));
    return vt.updateCallbackDone.catch(() => {});
  }
  fn(); return Promise.resolve();
}
```

funnel.css line 28:

```css
@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }
```

### 3. The agent demo still pushes the page during its key moment (tablet and desktop)

The phone layout is now fixed. Wider layouts still jump, because the agent slide is the tallest slide and it grows mid-run:

| Width | What happens below the carousel |
|---|---|
| 1280px | Jumps +78px at about 2s |
| 798px | −20px on click, then +142px, then +25px |

The fix is to render the real rows from the start as "ghost" rows, so the layout (including text wrapping) is final before the run. The run only reveals them. Nothing moves.

JS changes:

- **Pull the row builder out** of `runAgent` so `renderAgent` can use it too.

  ```js
  function agentRows(A) {
    const trs = A.rows.map(r => {
      const tr = el('tr', r[3] !== 'ok' ? 'flag' : 'okrow');
      [r[0], r[1], r[2]].forEach((v, i) => tr.appendChild(el('td', i === 1 ? 'r' : i === 2 ? 'r paid' : '', v)));
      tr.appendChild(el('td', r[3] === 'ok' ? 'ok' : 'bad-cell', r[3] === 'ok' ? A.okLabel : r[3]));
      return tr;
    });
    const sum = el('tr', 'sumrow'); const sd = el('td', '', A.sum); sd.colSpan = 4; sum.appendChild(sd); trs.push(sum);
    return trs;
  }
  const ghost = tr => { tr.classList.add('ghost'); tr.setAttribute('aria-hidden', 'true'); };
  ```

- **In `renderAgent`:** replace the skeleton `for` loop, which follows `rowsEl.textContent = '';`.

  ```js
  agentRows(A).forEach(tr => { ghost(tr); rowsEl.appendChild(tr); }); glue(rowsEl);
  const res = $('#agentResult'); res.textContent = '';
  res.append(el('b', '', A.result[0]), document.createTextNode(A.result[1])); glue(res); res.classList.add('ghost');
  ```

- **In `runAgent`:**
  - On the reset line, replace `res.textContent = ''; rowsEl.textContent = '';` with:

    ```js
    [...rowsEl.children].forEach(ghost); res.classList.add('ghost'); $('#agentLive').textContent = '';
    ```

  - Delete the `const trs = …` block, the `sum` lines and `glue(rowsEl)`. Replace the reveal loop with:

    ```js
    for (const tr of rowsEl.children) { await w(150); if (!alive()) return; tr.classList.remove('ghost'); tr.removeAttribute('aria-hidden'); }
    ```

  - Replace the `res.append(...)` line with:

    ```js
    res.classList.remove('ghost'); $('#agentLive').textContent = res.textContent;
    ```

HTML: move the live region off the ghosted paragraph.

```html
<p class="agent-result" id="agentResult"></p><p class="sr-only" id="agentLive" role="status"></p>
```

CSS: delete the `.sheet tbody tr` / `tr.pending` / `.skeleton` rules and add:

```css
.sheet tbody td { transition: color var(--d-panel) var(--ease-decelerate); }
.sheet tr.ghost td { color: transparent; background-image: linear-gradient(var(--line), var(--line));
  background-repeat: no-repeat; background-size: 55% 8px; background-position: var(--sp-3) 50%; }
.sheet tr.ghost td.r { background-position: right var(--sp-3) top 50%; }
.sheet tr.flag.ghost td { background-color: transparent; }
.agent-result.ghost { visibility: hidden; }
```

### 4. The dialog and bottom sheet still snap shut

The entry animates, but `dlg.close()` is instant. That is the last un-animated state change in a primary flow. Replace lines 251–254 and the two `sheet-in` lines inside the `max-width: 599px` block:

```css
.plan-dlg, .plan-dlg::backdrop { transition: opacity var(--d-hover) var(--ease-accelerate), transform var(--d-hover) var(--ease-accelerate),
  overlay var(--d-hover) allow-discrete, display var(--d-hover) allow-discrete; }
.plan-dlg { opacity: 0; transform: translateY(8px) scale(0.98); }
.plan-dlg[open] { opacity: 1; transform: none; transition-duration: var(--d-panel); transition-timing-function: var(--ease-decelerate); }
.plan-dlg::backdrop { opacity: 0; }
.plan-dlg[open]::backdrop { opacity: 1; transition-duration: var(--d-panel); transition-timing-function: var(--ease-decelerate); }
@starting-style { .plan-dlg[open] { opacity: 0; transform: translateY(16px) scale(0.98); } .plan-dlg[open]::backdrop { opacity: 0; } }
@media (max-width: 599px) {
  .plan-dlg { opacity: 1; transform: translateY(100%); }
  .plan-dlg[open] { transform: none; }
  @starting-style { .plan-dlg[open] { transform: translateY(100%); } }
}
```

Browsers without `overlay` support (Safari) still close instantly, which is graceful.

### 5. Confirmation: the key sentence is blank for 0.7s

`.js .hero h1` sits at opacity 0 until 700ms and is not fully in until 1.2s. That headline is the whole reason the page exists. Overlap it with the seal instead of queueing it behind the seal (the pop lands at 500ms):

```css
.js .hero h1 { animation-delay: 400ms; }
.js .hero .lede { animation-delay: 460ms; }
.js .next li::before { animation-delay: calc(700ms + var(--i, 0) * 120ms); }
```

The sequence still reads seal → check → headline → timeline, but the confirmation is readable by about 0.9s.

---

## Verdict

Fix 1 and 2 and the "one moment plus a coherent site" story is complete. Fix 3 to 5 and every primary interaction answers without a jump or a snap. With all five done, I'd score this a **9**.
