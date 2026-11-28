# Funnel review, round 1: mobile UX (390 px)

**Score: 7.0 / 10**

The basics are solid. Inputs are 48–52 px tall, the keyboard types are right (`inputmode`, `autocomplete`, `enterkeyhint`), the checkout's Enter key moves to the next field, errors focus the first invalid field, the summary collapses into a one-line toggle, the sheet respects the safe area, and the sticky bar is `inert` when hidden. What keeps it from a 9 is distance and dead ends. On a phone the main action of three pages sits 700–830 px below the thing it acts on. The calendar step fails silently in the in-app browsers that Meta ads send people to. And two pages can come back from the back button stuck in a "loading" state.

## How I measured

I ran my own headless Edge through CDP: a 390×844 mobile viewport with touch, DPR 2, and an empty localStorage, with a lead or order seeded where a state needed one. To simulate the Android keyboard with `interactive-widget=resizes-content`, I set the viewport to 390×508. All numbers below come from `getBoundingClientRect` in those runs. I deleted the temporary profile after each run. My screenshots are in the session scratchpad (`…/scratchpad/shots/`), not in the site folder.

| Page (phone) | Page height | Where the main action sits |
|---|---|---|
| Lead sheet, from outside | sheet 812 tall, content 891 | Submit at 746 (above the fold). The direct-buy link at 881 needs a scroll inside the sheet |
| `plan.html?p=marketing&nou=1` | 8,036 px (9.5 screens) | Today's copy button at 1,481 (the "Încearcă azi" card is 1,051 tall). Course CTA at 6,307. Questions at 6,854 |
| `inscriere.html` | 2,789 px | Pay at 2,158. The "În 2 rate" card is 232 px tall with a 155 px text column |
| `confirmare.html` | 1,995 px | Calendar buttons at 598 / 666 |
| `firma.html` | 4,546 px | The e-mail preview is 832 px tall. "Copiază" at 1,963, which is 900 px below the last field (1,014) |

## Criteria scores

| Criterion | Score |
|---|---|
| Lead sheet (fields, keyboard, consent, phone, direct buy) | 8.0 |
| plan.html on a phone (prompts, copying, details, questions) | 6.5 |
| Checkout on a phone keyboard (steps, errors, summary, pay area) | 7.5 |
| confirmare.html calendar on Android and iOS | 5.5 |
| firma.html e-mail builder and pro forma | 6.5 |
| index.html floating bottom bar | 7.5 |
| Robustness (back button / bfcache, double tap, in-app browsers) | 6.0 |

## Issues, ranked

### Blockers for a 9

**1. confirmare.html, `#ics` + `F.ics()`: the calendar fails silently where most buyers are.**
The `.ics` is a `blob:` URL with `a.download`.
- In the Facebook and Instagram in-app browsers (iOS and Android) the click does nothing, and Meta ads are the main traffic source.
- In iOS Safari it lands in Downloads, so it takes two extra taps (Files → Add All) to reach the calendar.
- In iOS Chrome it is unreliable.

The toast says "Calendarul s-a descărcat" no matter what happened. The copy also asks the buyer to work out which button fits their phone, and the primary button is the iPhone one, although most Romanian phones are Android.

*Fix:*
- (a) Serve a static file, `/sesiuni-feb-2027.ics` with `Content-Type: text/calendar`, and point a plain `<a href>` at it. iOS Safari then opens the "Add all 10 events" sheet directly. Drop the blob.
- (b) Sniff the platform. On Android, make "Adaugă în Google Calendar" the primary button and the file the ghost one. On iOS, label the primary "Adaugă în Calendar (iPhone)". Remove the "Pe iPhone…, pe Android…" sentence.
- (c) Inside an in-app browser (UA contains `FBAN|FBAV|Instagram`), hide the file button and say "Ți-am trimis invitația și pe e‑mail: o deschizi de acolo cu un tap."
- (d) Attach the `.ics` to the confirmation e-mail (D1), because Gmail and iOS Mail show an inline "Add to calendar".
- (e) Change the toast to "Se deschide calendarul…", or drop it.
- (f) Add `&ctz=Europe/Bucharest` to the Google link.

**2. plan.html, "Încearcă azi" card (`#prompt`, `#copyPrompt`): the copy button is 700 px below its heading.**
The card is 1,051 px tall and the prompt alone is 702 px. The only button sits under it, so a first-time visitor scrolls 1.7 screens of dense prompt before the one action. The same prompt then appears again, word for word, as task 1's prompt for every job (lengths match: 716/716, 767/767, 828/828…). That is another 750 px of duplicate text.

*Fix:* On phones, put "Copiază textul" above the prompt, next to the "Copiază, lipește…" line. Clamp the prompt to about 8 lines with a fade and a "Vezi tot textul" toggle. In task 1, replace the prompt with "E textul de mai sus" plus a copy button, or pick a different task for "today".

**3. plan.html, each task's `<details class="ptxt">`: copy sits after a 751 px prompt.**
When opened, a task grows from 653 px to 1,472 px and the copy button comes 12 px after the end of the prompt. Users who only want to copy have to open the details and then scroll the whole prompt.

*Fix:* Put the copy action in the summary row: `[Textul pentru AI ▾]  [Copiază]` (two 44 px targets). Then anyone can copy without opening, and opening becomes "read it" only. Also flatten the nesting on phones. Card padding 20, plus details margin 12, plus prompt padding 16, leaves a 270 px column (about 32 characters a line). Set `.ptxt .prompt { margin: 0; padding: var(--sp-3); }` under 600 px.

**4. firma.html, the builder (`#fBoss/#fProc/#fName` → `#mailBody` → `#copyMail`): you can't see the live preview, and the actions sit 900 px below the fields.**
I typed into "Ce proces…" with the keyboard viewport. The field was at 268 of 508 px and the highlighted span it fills was at 805, off-screen. "Textul se actualizează pe loc" is therefore never visible on a phone, and "Copiază e‑mailul" is 832 px of preview below the last field.

*Fix:* Under 900 px, put the action row directly under the three fields. Make the primary a **"Trimite șefului…" button that calls `navigator.share({ title, text })`**, which opens WhatsApp, Teams, Gmail or Outlook in one tap and suits how Romanians often ask a boss. Keep "Copiază" as the secondary action and as the fallback when `share` is missing. Then put the preview behind "Vezi e‑mailul (12 rânduri)" or clamp it to about 10 lines. Add an optional "E‑mailul șefului" field (`type=email`) so the `mailto:` gets a `to:`.

**5. inscriere.html, the "În 2 rate" choice card: a 232 px card with a 155 px text column.**
The `.side` price ("2 × 995 lei", 79 px) sits in the same row as the explanation. Inside a card inside a card, that leaves 155 px, and the sentence breaks into 7 lines. It is the tallest element of the checkout, on the choice that needs the clearest reading.

*Fix:* Under 600 px, use `.choice { display: grid; grid-template-columns: 20px 1fr auto; }` and put the `<small>` on its own row spanning columns 2–3 (`grid-column: 2 / -1`), so only the title shares a row with the price. Shorten the copy to "995 lei acum, 995 lei peste o lună. Cu cardul, a doua rată se retrage automat. Fără cost în plus." The card drops to about 120 px.

**6. inscriere.html (`#payBtn`) and index.html (`#planSubmit`): the back button restores a stuck "Se procesează…" or "Se trimite…".**
Both submits rewrite the button label and then navigate. Neither page has a `pageshow` handler. When someone backs out of Stripe (the real flow) or out of plan.html, bfcache restores the page as it was: the pay button still says "Se procesează…" with `aria-busy`, and on index the sheet is still open with "Se trimite…".

*Fix:* Add to both pages: `addEventListener('pageshow', e => { if (e.persisted) { /* restore label from sync() / 'Trimite-mi planul', remove aria-busy/aria-disabled, close the sheet */ } })`. While you're there, make the guard real. Ignore the submit when `aria-busy` or `aria-disabled` is already `"true"`; today a double tap fires two `purchase` or `lead` events.

**7. index.html: two floating CTAs on screen at once.**
When the bottom bar shows (pentru-cine, echipa, FAQ), the floating top nav still shows "Vezi prețul". The phone then has two pills with two different CTAs, and about 170 px of an 844 px screen is chrome (see the FAQ shot).

*Fix:* While `#stickyBar.show`, hide or fade the nav's "Vezi prețul" button (toggle a class on `#nav` in `onScroll`), so the bar is the only CTA. The bar itself works: 64 px tall, a 44 px button, the safe area respected, hidden on demo, price and closing, and `inert` when hidden.

### Important

**8. plan.html, prompt placeholders in the middle of the text.**
The marketing "today" prompt has 6 `[…]` fill-ins, 4 of them inside sentences ("pentru [Client A], [tip business: …]. Ținta: [CPA sau ROAS țintă]… pe [perioada 1] vs. [perioada 2]"). After pasting into the ChatGPT or Claude composer on a phone, placing the cursor inside brackets in a 10-line text box is the hardest step in the whole funnel. Avocat and contabil mostly keep the fill-ins at the end, which works.

*Fix:* Rewrite so that every fill-in sits in a "Completează:" block at the end ("Client: …, Tip business: …, Țintă: …, Perioadele: …"). Alternatively, for "today" only, add 2–3 small inputs above the prompt that fill the copied text (the firma builder already has this pattern).

**9. plan.html, the questions (`#intrebari`) are at y = 6,854, screen 8.**
On the fresh state (`nou=1`) almost nobody on a phone gets there, yet "Cine ar plăti cursul?" is the answer that routes to firma.html and presets the checkout.

*Fix:* Put that one question as chips inside the welcome box ("Încă o întrebare: cine ar plăti cursul? Eu / Firma / Nu știu"). Keep the other three where they are, or drop them.

**10. index.html lead sheet + iOS keyboard (`lift()` in the visualViewport handler).**
`lift` raises the sheet by the keyboard height through `margin-bottom`, but `max-height` stays `calc(100dvh - 32px)` = 812 px. When the sheet is opened from outside, the content is 891 px. With an iOS keyboard (~336 px), the sheet's top (grabber, ×, title, job chips) is pushed above the visual viewport. Internal scrolling cannot reveal it, because the box itself starts off-screen. Android, with `resizes-content`, behaves: the sheet shrinks to 476 px and scrolls.

*Fix:* Inside `lift`, also set `dlg.style.maxHeight = (vv.height - 16) + 'px'`, and reset both values when the keyboard closes. After the resize, call `document.activeElement.scrollIntoView({ block: 'nearest' })`. Then check it on a real iPhone, which I couldn't emulate.

**11. inscriere.html, terms links inside the checkbox label (`#terms`).**
Two 21 px inline links are stacked on adjacent lines inside a tappable label. A slightly missed tap toggles the box instead. Once these are real links, they will navigate away from a half-filled checkout.

*Fix:* Open both in a bottom sheet or a new tab (`target="_blank"`), and add `padding-block: var(--sp-1)` to those two links. The same applies to "Pachetul pentru firmă" in the firm block: open it in a new tab, or save the form in the store before leaving.

**12. firma.html, pro forma form (`#proforma`): Enter submits half a form.**
There is no Enter handling, so "Go" on the CUI field submits, shows three errors and jumps focus. The checkout already solves this.

*Fix:* Reuse the checkout's Enter→next handler, add `enterkeyhint="next"` (and `"send"` on `#pEmail`), make the submit `btn block` on phones, and prefill `#pName` from `lead.name`.

**13. inscriere.html, after an empty submit there is no sense of how much is left.**
Tapping Pay with everything empty jumps from y = 2,158 to the e-mail field at the top and shows 6 errors at once. That is correct, but abrupt.

*Fix:* Add a short live line above the pay button ("Mai ai 5 câmpuri de completat."), then focus the first field.

### Nits

14. **index sheet, keyboard keys.** `#leadEmail` has `enterkeyhint="send"` and `#leadPhone`, which comes after it, has `"next"`. Make the phone field `"send"` and handle Enter to submit, so whichever field is last sends.
15. **index sheet, call/WhatsApp tick.** `#phoneTick` appears while you type the phone number and pushes the consent box and the submit down with the keyboard open. Reserve its space, or show it at phone-field blur.
16. **index sheet, direct-buy link.** `.dlg-buy a` and the lab's `.lab-buy` have tap heights of 20 px and 32 px. Give them `padding-block` up to 44 px; it costs nothing.
17. **Placeholder that looks like a value.** On inscriere and firma, the CUI placeholder `12345678` is drawn in `--text-2` at full opacity and reads as a prefilled value. Use "ex. 12345678", or a lighter placeholder colour for numeric examples.
18. **inscriere, ANAF button height.** `#cuiFill` is 44 px tall next to a 52 px input, so the tops don't line up. Use `.btn` (48) or set `min-height: 52px` in `.cui-row`.
19. **inscriere, WhatsApp order.** The phone label "(opțional, dar necesar pentru WhatsApp)" comes before the WhatsApp tick that explains it. Put the tick first and reveal the phone field when it's ticked; the label then becomes just "Telefon".
20. **inscriere, e-mail hint.** `#email-hint` is 3 lines (65 px). Shorten it to "Aici vin factura și linkurile de Zoom."
21. **Ragged button stacks.** These pills wrap to rows of uneven width: plan bridge (174 / 165 / 301 px), firma hero (249 / 169), confirmare calendar (189 / 238). Under 600 px, make primary and secondary buttons `block` in these clusters, and turn the plan opt-in into a text button.
22. **firma, capitalisation.** `#fBoss` and `#fName` lack `autocapitalize="words"`. `#fName` is prefilled with the first name only ("Ana"), which looks thin as a signature to a boss. Leave it empty if only a first name is known.
23. **confirmare, focus after sending.** After "Trimite" in the wish form, the focus moves to `#wishDone` but the keyboard may stay up on Android. Call `blur()` on the textarea first.

## What would make this a 9

1. **Make calendar saving work wherever people buy.** Use a static `.ics` URL, put Google first on Android, add an in-app-browser fallback, and attach the `.ics` to the confirmation e-mail. Fix the toast.
2. **Put every primary action next to its content, not under it.** On plan.html: a copy button in the summary row and above the clamped "today" prompt, and no duplicate of task 1. On firma.html: an action row under the fields, with Web Share as the primary.
3. **Shorten plan.html on phones** from 9.5 screens to about 5. Clamp prompts, flatten the nesting, and move the "cine plătește" question into the welcome box.
4. **Restructure the "În 2 rate" card** so the explanation gets the full width.
5. **Add `pageshow` resets and real double-tap guards** on the checkout and the lead sheet.
6. **Show one floating CTA at a time** on index.html.
7. **Check the lead sheet on a real iPhone with the keyboard open** after capping `max-height` to the visual viewport.
