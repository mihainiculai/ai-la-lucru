# Romanian native check: board.html

Verdict: 7/10 now. Most of it reads like Romanian, with correct diacritics (all comma-below) and correct "de" with numbers. What gives it away is a handful of English calques ("făcut pe munca ta reală", "ceva real", "pe fișierele tale", "până după a cincea sesiune", "pe care îl iei cu tine", "Rămâi cu:"), some stiff noun phrases, and a few grammar slips. With the changes below it would be about 9/10.

OLD: un proiect făcut pe munca ta reală
NEW: un proiect pornit din munca ta de zi cu zi
WHY: Calque of "built on your real work"; "pe munca ta reală" isn't Romanian.

OLD: Fotografie: co-fondatorul
NEW: Fotografie: cofondatorul
WHY: DOOM3 spelling has no hyphen: "cofondator".

OLD: AI-ul îți poate economisi ore întregi de muncă.
NEW: AI-ul te poate scuti de ore întregi de muncă.
WHY: "Îți economisește ore" is a calque of "saves you hours". "Te scutește de" is what people actually say.

OLD: La trei, clauzele nu sunt clare
NEW: La alte trei, clauzele nu sunt clare
WHY: Without "alte", it can read as three of the seven above. This makes it clear they are separate contracts.

OLD: setBtn(paused ? 'Pornește' : 'Pauză', paused)
NEW: setBtn(paused ? 'Continuă' : 'Pauză', paused)
WHY: This button resumes a paused demo, so the natural label is "Continuă", not "Pornește".

OLD: p ? 'Pornește' : 'Pauză'
NEW: p ? 'Continuă' : 'Pauză'
WHY: Same as above, for the testimonial strip.

OLD: Încearcă singur
NEW: Încearcă și tu
WHY: Replace all 5 occurrences (2 nav links, 3 hero buttons), all intended. "Încearcă singur" is a literal "try it yourself" and is gendered. "Încearcă și tu" is warmer, neutral and idiomatic.

OLD: Lucrezi cu documente, e-mailuri și clienți și pierzi ore întregi cu lucruri care se repetă
NEW: Lucrezi cu documente, e-mailuri și clienți, iar treburile repetitive îți mănâncă ore întregi
WHY: The double "și ... și" and the vague "lucruri care se repetă" sound clumsy. The new version is spoken Romanian.

OLD: Ai mai încercat ChatGPT, dar nu știi cum să-l folosești cu adevărat la muncă
NEW: Ai încercat deja ChatGPT, dar nu prea știi cum să-l folosești la muncă
WHY: "Cu adevărat" is a calque of "really". "Nu prea știi" is the natural Romanian hedge.

OLD: Îți poți face timp cam 4 ore pe săptămână, 10 săptămâni la rând
NEW: Poți pune deoparte cam 4 ore pe săptămână, 10 săptămâni la rând
WHY: "Îți faci timp" doesn't take a quantity directly ("îți faci timp 4 ore" is clumsy).

OLD: Cauți o rețetă de îmbogățire rapidă cu AI
NEW: Vrei să te îmbogățești peste noapte cu AI
WHY: "Rețetă de îmbogățire rapidă" is a stiff noun phrase. The idiom is shorter and sharper.

OLD: „Scrie-i clientului care vrea să știe dacă poate renunța la contractul de închiriere.”
NEW: „Răspunde-i clientului care întreabă dacă poate renunța la contractul de închiriere.”
WHY: "Care vrea să știe dacă" is clunky. A client who asks something gets "răspunde-i".

OLD: slot-client">În general, un contract de închiriere poate înceta înainte de termen în anumite condiții, în funcție de clauzele stabilite.
NEW: slot-client">În general, un contract de închiriere poate înceta înainte de termen în anumite condiții, în funcție de ce au convenit părțile.
WHY: "Clauzele stabilite" is a calque. It stays deliberately bland, but natural. Must match the JS entry below.

OLD: client: ['În general, un contract de închiriere poate înceta înainte de termen în anumite condiții, în funcție de clauzele stabilite.'
NEW: client: ['În general, un contract de închiriere poate înceta înainte de termen în anumite condiții, în funcție de ce au convenit părțile.'
WHY: Same sentence in SLOTS, which is restored when the card is switched off. Keep it identical to the HTML.

OLD: 'Pot pregăti notificarea până joi și o trimitem prin executor judecătoresc
NEW: 'Vă pot pregăti notificarea până joi și o putem trimite prin executor judecătoresc
WHY: "Pot pregăti ... și o trimitem" mixes structures. "Vă pot pregăti ... și o putem trimite" sounds like a lawyer's letter.

OLD: Termenul limită este 15 martie
NEW: Termenul-limită este 15 martie
WHY: DOOM3 spelling: "termen-limită" takes a hyphen. The wrong date stays wrong on purpose.

OLD: 'Informație expirată'
NEW: 'Informație depășită'
WHY: Information is "depășită", not "expirată" (expired, like a product). Calque of "outdated/expired".

OLD: AI-ul n-a verificat nicăieri: a scris ce i s-a părut plauzibil, cu aceeași siguranță cu care scrie și lucrurile corecte.
NEW: AI-ul n-a verificat nimic: a scris ce i s-a părut plauzibil, la fel de sigur pe el ca atunci când are dreptate.
WHY: "N-a verificat nicăieri" is awkward. The second half was a long nominal construction. The new one is spoken.

OLD: 'Rămâi cu: ' + it.o
NEW: 'Rezultat: ' + it.o
WHY: "Rămâi cu: conturile făcute" is a calque of "You leave with:". "Rezultat:" works for every lesson.

OLD: ob.textContent = 'Rămâi cu: '
NEW: ob.textContent = 'Rezultat: '
WHY: Same label in the journey-line variant.

OLD: încercat pe 3 sarcini reale
NEW: testat pe 3 sarcini reale
WHY: For a tool or system, "testat" is the natural word. "Încercat" sounds like trying on clothes.

OLD: lucrează direct pe fișierele tale
NEW: lucrează direct cu fișierele tale
WHY: "Pe fișiere" is a calque of "works on your files".

OLD: o rețetă încercată pe 5 cazuri reale
NEW: o rețetă testată pe 5 cazuri reale
WHY: Same as "testat" above.

OLD: 'o automatizare între două aplicații, care îți cere voie înainte să trimită ceva, și planul proiectului final'
NEW: 'o automatizare între două aplicații, care nu trimite nimic fără acordul tău, și planul proiectului final'
WHY: It repeated word for word the phrase from the lesson description just above.

OLD: Vezi și cât te costă fiecare folosire.
NEW: Afli și cât te costă de fiecare dată când îl folosești.
WHY: "Fiecare folosire" is a calque of "cost per use". Nobody says it.

OLD: prin platforme fără cod, ca n8n sau Make
NEW: cu ajutorul unor platforme fără cod, cum sunt n8n sau Make
WHY: The AI doesn't start "prin platforme". Using "ca" for "such as" is also loose. The new version reads cleanly.

OLD: 'O aplicație făcută doar din descriere'
NEW: 'O aplicație pe care doar o descrii'
WHY: "Făcută din descriere" is a literal "built from a description". The new title is more natural and puts the reader in it.

OLD: Cum împarți o muncă mare în pașii pe care îi face AI-ul și pașii în care decizi tu, cu mai mulți agenți care lucrează împreună.
NEW: Cum împarți un proiect mare în pași: pe unii îi fac mai mulți agenți care lucrează împreună, la alții decizi tu.
WHY: "O muncă mare" is unidiomatic. The articulated "pașii ... și pașii" plus the tacked-on "cu mai mulți agenți" was hard to follow.

OLD: 'Fie în firma în care lucrezi, cu cifre pe care le arăți echipei sau șefului. Fie în propria afacere sau cabinet, pe munca de zi cu zi ori pe un serviciu nou.'
NEW: 'Alegi unde îți duci proiectul: în firma în care lucrezi, cu cifre pe care le arăți echipei sau șefului, ori în propria afacere sau cabinet, în munca de zi cu zi sau într-un serviciu nou.'
WHY: Two verbless fragments starting with "Fie" read like translated bullets. "Pe munca de zi cu zi" and "pe un serviciu" are calques of "on".

OLD: 'un mod de lucru cu AI pe care îl iei cu tine'
NEW: 'un mod de lucru cu AI care îți rămâne și după curs'
WHY: "Pe care îl iei cu tine" is a literal "you take with you". Romanian says something "îți rămâne".

OLD: și un mod de a lucra cu AI pe care îl iei cu tine.
NEW: și un mod de lucru cu AI care îți rămâne și după curs.
WHY: Same calque in the closing section. Keep the two consistent.

OLD: A construit agentul AI intern cel mai folosit de la Adobe.
NEW: A construit cel mai folosit agent AI intern de la Adobe.
WHY: Word order. Romanian puts the superlative before the noun here. Matches lesson 8 ("celui mai folosit agent intern").

OLD: Inginer la Adobe și fondatorul [compania ta]
NEW: Inginer la Adobe, fondator [compania ta]
WHY: "Fondatorul [Nume]" without a genitive is ungrammatical. The title form matches the other variant ("Fondator [compania ta]").

OLD: Pe lângă job, a pus pe picioare o firmă în care AI-ul face mare parte din treabă. Te învață cum pui AI-ul la muncă într-o afacere mică.
NEW: Pe lângă jobul de la Adobe, a pus pe picioare o firmă în care AI-ul face o bună parte din treabă. Te învață cum îl pui la muncă într-o afacere mică.
WHY: "Face mare parte" is missing the article ("o mare/bună parte"). "Pe lângă job" is too bare. Removes the repeated "AI-ul".

OLD: Automatizezi ceva real de la serviciu
NEW: Automatizezi o sarcină reală de la serviciu
WHY: "Ceva real" is a calque of "something real".

OLD: Pui AI-ul la treabă pe ce faci zi de zi
NEW: Pui AI-ul să te ajute în munca de zi cu zi
WHY: "La treabă pe ce faci" is a calque of "put AI to work on".

OLD: Dacă renunți până după a cincea sesiune, <b>
NEW: Dacă renunți înainte de a șasea sesiune, <b>
WHY: "Până după" is a literal "until after" and isn't Romanian. "Înainte de a șasea sesiune" keeps the same refund window.

OLD: Banii înapoi, dacă renunți până după a cincea sesiune
NEW: Banii înapoi dacă renunți înainte de a șasea sesiune
WHY: Replace both occurrences (both pricing B cards). Same calque. Also drops the unneeded comma.

OLD: 'Dacă renunți până după a cincea sesiune, îți dăm
NEW: 'Dacă renunți înainte de a șasea sesiune, îți dăm
WHY: Same fix in the FAQ answer.

OLD: Ai o altă întrebare?
NEW: Ai altă întrebare?
WHY: "O altă" is a calque of "another". Spoken Romanian drops the "o".

OLD: cum oprești folosirea conversațiilor tale pentru antrenarea modelelor
NEW: cum te asiguri că conversațiile tale nu sunt folosite la antrenarea modelelor
WHY: "Oprești folosirea ... pentru antrenarea" is a bureaucratic chain of nouns.

OLD: L-am ales pentru că, în acest moment, are cele mai bune unelte pentru agenți și automatizări.
NEW: L-am ales pentru că acum are cele mai bune unelte pentru agenți și automatizări.
WHY: "În acest moment" is stiff and calques "at this moment". "Acum" is enough.

OLD: iar ce înveți poți folosi la fel de bine în ChatGPT sau Gemini.
NEW: iar tot ce înveți merge la fel de bine și în ChatGPT sau Gemini.
WHY: "Ce înveți poți folosi" lacks the resumptive clitic ("îl poți folosi") and sounds translated. "Merge și în" is natural.

OLD: <h5>Legal</h5>
NEW: <h5>Informații legale</h5>
WHY: A bare "Legal" heading is an anglicism. Romanian sites use "Informații legale".

OLD: [adresa sediului]. Nu este afiliat la Adobe Inc.
NEW: [adresa sediului]. Cursul nu este afiliat la Adobe Inc.
WHY: The subject was missing. After "[Firma SRL]" a masculine "afiliat" has nothing to agree with.
