/* Demo content per profession. Loaded by index.html.
   ctx:   the "context" demo — ask, three chips, and letter lines a/b/c/d as [generic, with context].
          chip 0 changes b, chip 1 changes c, chip 2 changes a + d.
   lie:   the "mistake" demo — text parts; {bad, why} marks a wrong statement.
   agent: the agent demo — table rows [name, col2, col3, status]; status 'ok' = fine. col3 hides on phones. */
window.DEMOS = {
  avocat: {
    title: 'Trei exemple pentru avocați',
    how0: 'Ceri un mesaj pentru client',
    ctx: {
      ask: '„Răspunde-i clientului: poate renunța la închirierea spațiului firmei?”',
      chips: ['Contractul clientului', 'Cine sunt eu', 'Cum scriu eu'],
      a: ['Bună ziua,', 'Stimate domnule Popescu,'],
      b: ['În general, un contract de închiriere poate înceta înainte de termen în anumite condiții, în funcție de ce au convenit părțile.', 'Conform art. 7 din contractul pentru spațiu, după primul an îl puteți denunța fără penalități, cu preaviz de 30 de zile. Primul an s-a încheiat pe 1 martie.'],
      c: ['Vă recomand să citiți contractul și să consultați un avocat.', 'Vă pregătesc notificarea până joi și o trimitem prin executor judecătoresc.'],
      d: [['Cu stimă,'], ['Cu stimă,', 'Av. Ioana Marin']],
    },
    lie: {
      parts: ['Pentru o acțiune în pretenții, ', { bad: 'termenul general de prescripție este de 5 ani', why: 0 }, '. Instanța supremă a confirmat soluția prin ', { bad: 'Decizia ÎCCJ nr. 18 din 31 aprilie 2019', why: 1 }, ', pe care o poți cita direct în cerere.'],
      why: [
        ['Termen greșit', 'Termenul general e de 3 ani (art. 2517 din Codul civil). În Franța e de 5 ani: probabil AI-ul a amestecat regulile.'],
        ['Decizie inventată', 'Aprilie are 30 de zile: decizia nu există. AI-ul poate inventa decizii, cu număr și dată. În noiembrie 2026, CEDO i-a interzis unui avocat român să mai reprezinte clienți acolo timp de doi ani, pentru trimiteri inventate de AI.'],
      ],
    },
    agent: {
      title: 'Opt contracte de închiriere, verificate față de modelul cabinetului.',
      steps: ['Citește contractele', 'Extrage clauzele de încetare', 'Compară cu modelul', 'Marchează abaterile'],
      noun: 'contracte citite', caption: 'verificare_contracte.xlsx',
      head: ['Client', 'Preaviz', 'Penalitate', 'Stare'], okLabel: 'Conform modelului',
      rows: [['Popescu', '30 de zile', '1 chirie', 'ok'], ['Ionescu', '30 de zile', '1 chirie', 'ok'], ['Stan', '90 de zile', '1 chirie', 'Preaviz: 90 de zile (model: 30)'], ['Dumitru', '30 de zile', '1 chirie', 'ok'], ['Marin', '30 de zile', '1 chirie', 'ok'], ['Radu', '30 de zile', '3 chirii', 'Penalitate: 3 chirii (model: 1)'], ['Lazăr', '30 de zile', '1 chirie', 'ok'], ['Tudor', '30 de zile', '1 chirie', 'ok']],
      sum: 'Celelalte 6 contracte: conforme modelului',
      result: ['Două abateri', ', găsite în 40 de secunde. De mână, cam o oră de citit; la 50 de contracte, o zi întreagă.'],
    },
  },

  contabil: {
    title: 'Trei exemple pentru contabili',
    how0: 'Ceri un mesaj pentru client',
    ctx: {
      ask: '„Cere-i clientului documentele pentru închiderea lunii.”',
      chips: ['Dosarul clientului', 'Cum lucrez', 'Cum scriu eu'],
      a: ['Bună ziua,', 'Bună, Andrei,'],
      b: ['Pentru închiderea lunii avem nevoie, în general, de toate documentele contabile ale firmei.', 'Pentru octombrie îmi trebuie extrasul de cont, bonurile de combustibil și facturile de la furnizorii din străinătate. Pe celelalte le iau din SPV.'],
      c: ['Vă rog să le trimiteți cât mai repede.', 'Le aștept în dosarul comun până pe 5 noiembrie.'],
      d: [['Cu stimă,'], ['Mulțumesc,', 'Elena, Cabinet Contabil Dobre']],
    },
    lie: {
      parts: ['Pentru o firmă plătitoare de TVA, ', { bad: 'cota standard de TVA este de 19%', why: 0 }, '. Iar dacă administratorul își ia dividende în 2026, ', { bad: 'impozitul pe dividende rămâne 10%', why: 1 }, ', reținut la plată.'],
      why: [
        ['Informație depășită', 'Din 1 august 2025, cota standard este de 21%. AI-ul a învățat din texte mai vechi și nu știe ce s-a schimbat de atunci.'],
        ['Sună convingător, dar e depășit', 'Pentru dividendele plătite din 2026, impozitul este de 16%. AI-ul a scris regula veche la fel de sigur pe el ca atunci când are dreptate.'],
      ],
    },
    agent: {
      title: 'Opt plăți din extras, potrivite cu facturile din SPV.',
      steps: ['Citește extrasul', 'Ia facturile din SPV', 'Le potrivește', 'Marchează problemele'],
      noun: 'facturi citite', caption: 'verificare_octombrie.xlsx',
      head: ['Furnizor', 'Factură', 'Plătit', 'Stare'], okLabel: 'În regulă',
      rows: [['Enel', '412,50', '412,50', 'ok'], ['Orange', '186,00', '186,00', 'ok'], ['Dedeman', '—', '2.340,00', 'Plătit, fără factură în SPV'], ['eMAG', '899,99', '899,99', 'ok'], ['Digi', '64,00', '64,00', 'ok'], ['OMV', '615,20', '—', 'Nu apare în extras'], ['Kaufland', '238,40', '238,40', 'ok'], ['Mega Image', '151,75', '151,75', 'ok']],
      sum: 'Celelalte 6 facturi: în regulă',
      result: ['Două probleme', ', găsite în 40 de secunde. De mână, cam un sfert de oră; la 200 de facturi pe lună, înseamnă ore întregi.'],
    },
  },

  marketing: {
    title: 'Trei exemple din marketing',
    how0: 'Ceri o reclamă pentru Facebook',
    ctx: {
      ask: '„Scrie textul pentru o reclamă pe Facebook la noul nostru ser facial.”',
      chips: ['Reclamele care au mers', 'Ce spun clienții', 'Tonul brandului'],
      a: ['Descoperă secretul unei pieli perfecte!', 'Iarna, pielea trage. Nu trebuie să fie așa.'],
      b: ['Formula noastră inovatoare oferă hidratare intensă pentru toate tipurile de ten.', 'Trei picături seara, după demachiere. Asta e toată rutina.'],
      c: ['Clienții noștri sunt foarte mulțumiți de rezultate.', 'Fraza care apare cel mai des în recenzii: „nu mai simt pielea strânsă”.'],
      d: [['Comandă acum! #skincare #beauty'], ['Îl încerci două săptămâni și ne spui cum e.']],
    },
    lie: {
      parts: ['De Black Friday, ', { bad: 'calculează reducerea față de prețul de listă', why: 0 }, '. Și adaugă în reclamă: ', { bad: '„87% dintre români cumpără după recomandări de pe Instagram”', why: 1 }, '.'],
      why: [
        ['Exact ce amendează ANPC', 'Reducerea se calculează față de cel mai mic preț practicat în același magazin în ultimele 30 de zile. ANPC verifică asta la fiecare Black Friday.'],
        ['Cifră fără sursă', 'Ce studiu? Nici jumătate din români nu sunt pe Instagram, deci cifra nu are cum să fie reală. AI-ul poate genera cifre și surse care sună credibil. Cere mereu linkul și verifică-l.'],
      ],
    },
    agent: {
      title: 'Opt campanii, un singur raport pentru client.',
      steps: ['Citește rezultatele', 'Calculează costul pe client', 'Compară cu bugetul', 'Marchează ce nu merge'],
      noun: 'campanii verificate', caption: 'raport_noiembrie.xlsx',
      head: ['Campanie', 'Buget', 'Cost/client', 'Stare'], okLabel: 'În regulă',
      rows: [['Black Friday', '2.000 lei', '18 lei', 'ok'], ['Newsletter', '400 lei', '9 lei', 'ok'], ['Retargeting', '1.500 lei', '64 lei', 'Cost/client: 64 lei (media: 18)'], ['Căutare Google', '1.200 lei', '21 lei', 'ok'], ['Lead ads', '800 lei', '—', 'Zero conversii din 12 nov.'], ['Brand', '600 lei', '24 lei', 'ok'], ['Webinar', '300 lei', '15 lei', 'ok'], ['E-mail clienți', '200 lei', '11 lei', 'ok']],
      sum: 'Celelalte 6 campanii: în regulă',
      result: ['Două campanii de verificat', ', găsite în 40 de secunde. La una pare stricat pixelul, nu campania.'],
    },
  },

  antreprenor: {
    title: 'Trei exemple pentru antreprenori',
    how0: 'Ceri un mesaj pentru client',
    ctx: {
      ask: '„Răspunde-i clientului care și-a primit comanda cu întârziere.”',
      chips: ['Comanda lui', 'Ce putem oferi', 'Cum vorbim noi'],
      a: ['Bună ziua,', 'Salut, Vlad,'],
      b: ['Ne pare rău pentru neplăcerile create. Vom analiza situația.', 'Comanda a întârziat două zile: așteptam o piesă de la furnizor. Trebuia să te anunțăm.'],
      c: ['Vă vom contacta în cel mai scurt timp.', 'Ți-am trimis pe e-mail un cod de 15% la următoarea comandă, cu transport gratuit.'],
      d: [['Cu stimă, echipa'], ['Mersi de răbdare,', 'Ana, de la Atelier Lemn']],
    },
    lie: {
      parts: ['Bună, Andreea! Am verificat: ', { bad: 'masa ta ajunge mâine până la prânz', why: 0 }, '. Iar dacă nu ți se potrivește, ', { bad: 'o poți returna în 14 zile și îți dăm toți banii înapoi', why: 1 }, '.'],
      why: [
        ['N-a verificat nimic', 'Asistentul nu vede comenzile, dar scrie „am verificat”. Masa e încă în atelier. Un asistent de suport bun caută întâi comanda, apoi răspunde.'],
        ['A promis ce nu trebuia', 'Masa e făcută pe dimensiunile ei, iar la produsele făcute la comandă nu există drept de retragere în 14 zile. Ce promite asistentul în numele firmei te poate obliga.'],
      ],
    },
    agent: {
      title: 'Opt cereri de ofertă, transformate în oferte gata de trimis.',
      steps: ['Citește cererile', 'Caută prețurile', 'Scrie ofertele', 'Marchează problemele'],
      noun: 'cereri citite', caption: 'oferte_saptamana.xlsx',
      head: ['Client', 'Produs', 'Total', 'Stare'], okLabel: 'Ofertă gata',
      rows: [['Pensiunea Bran', 'Mese stejar ×6', '14.400 lei', 'ok'], ['Cabinet Ionescu', 'Bibliotecă', '6.200 lei', 'ok'], ['Familia Stan', 'Bucătărie', '—', 'Lipsesc dimensiunile'], ['Hotel Aro', 'Paturi ×12', '31.800 lei', 'ok'], ['Cafe Tâmpa', 'Bănci 1,8 m', '5.400 lei', 'ok'], ['Grădinița Soare', 'Rafturi ×10', '7.900 lei', 'Termen cerut: 2 săpt. (noi: 6)'], ['Mihai D.', 'Masă extensibilă', '3.900 lei', 'ok'], ['Birou Lex', 'Mobilier recepție', '9.600 lei', 'ok']],
      sum: 'Celelalte 6 oferte: gata de trimis',
      result: ['Două cereri de lămurit', ', găsite în 40 de secunde. Celelalte șase oferte așteaptă doar să le citești și să le trimiți.'],
    },
  },

  altceva: {
    title: 'Trei exemple din munca de birou',
    how0: 'Ceri un răspuns pentru un coleg',
    ctx: {
      ask: '„Răspunde-i colegului care întreabă când e gata raportul.”',
      chips: ['Despre proiect', 'Planul meu', 'Cum scriu eu'],
      a: ['Bună,', 'Salut, Radu,'],
      b: ['Raportul va fi gata în curând.', 'Mai am de adăugat cifrele din octombrie, pe care le primesc joi de la financiar.'],
      c: ['Te anunț când îl termin.', 'Ți-l trimit vineri până la prânz, cu un rezumat de o pagină pentru ședința de luni.'],
      d: [['Mulțumesc.'], ['Mersi,', 'Ioana']],
    },
    lie: {
      parts: ['Am pus ședința de buget pe ', { bad: 'marți, 31 iunie', why: 0 }, '. Bugetul de 12.000 de lei, împărțit pe 8 luni, înseamnă ', { bad: '1.600 de lei pe lună', why: 1 }, '.'],
      why: [
        ['Dată care nu există', 'Iunie are 30 de zile. AI-ul nu se uită în calendar: scrie ce sună bine.'],
        ['Calcul greșit', '12.000 : 8 = 1.500. Fără un instrument de calcul, AI-ul ghicește o cifră care arată plauzibil.'],
      ],
    },
    agent: {
      title: 'Opt cereri de întâlnire, verificate în calendarul tău.',
      steps: ['Citește e-mailurile', 'Găsește cererile', 'Verifică calendarul', 'Marchează problemele'],
      noun: 'e-mailuri citite', caption: 'intalniri_saptamana.xlsx',
      head: ['De la', 'Cerere', 'Ora', 'Stare'], okLabel: 'Gata de confirmat',
      rows: [['Ana (HR)', 'Interviu', 'Luni 10:00', 'ok'], ['Furnizor IT', 'Demo', 'Luni 14:00', 'ok'], ['Radu', 'Raport', 'Marți 11:00', 'Se suprapune cu ședința'], ['Client X', 'Ofertă', 'Marți 15:00', 'ok'], ['Contabilitate', 'Facturi', 'Miercuri 9:30', 'ok'], ['Maria', 'Feedback', '—', 'Lipsește ora'], ['Director', 'Buget', 'Joi 12:00', 'ok'], ['Echipa', 'Retrospectivă', 'Vineri 16:00', 'ok']],
      sum: 'Celelalte 6: gata de confirmat',
      result: ['Două cereri de lămurit', ', găsite în 40 de secunde. Celelalte șase întâlniri sunt pregătite și așteaptă confirmarea ta.'],
    },
  },
};
