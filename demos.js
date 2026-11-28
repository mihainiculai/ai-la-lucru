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
      rows: [['Black Friday', '2.000 lei', '18 lei', 'ok'], ['Newsletter', '400 lei', '9 lei', 'ok'], ['Retargeting', '1.500 lei', '64 lei', 'Cost/client: 64 lei (media celorlalte: 16)'], ['Căutare Google', '1.200 lei', '21 lei', 'ok'], ['Lead ads', '800 lei', '—', 'Zero conversii din 12 nov.'], ['Brand', '600 lei', '24 lei', 'ok'], ['Webinar', '300 lei', '15 lei', 'ok'], ['E-mail clienți', '200 lei', '11 lei', 'ok']],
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

  hr: {
    title: 'Trei exemple pentru oameni de HR',
    how0: 'Ceri un mesaj pentru un candidat',
    ctx: {
      ask: '„Scrie-i candidatului că nu a trecut mai departe.”',
      chips: ['Interviul lui', 'Politica firmei', 'Cum scriu eu'],
      a: ['Bună ziua,', 'Bună, Daniel,'],
      b: ['Vă mulțumim pentru interesul acordat și pentru timpul dedicat procesului de selecție.', 'Ai fost la al doilea interviu, pe 12 noiembrie, pentru postul de contabil. Am ales un candidat cu experiență în Saga.'],
      c: ['Vă dorim mult succes în continuare.', 'Îți păstrăm CV-ul șase luni, dacă ești de acord. Îți scriu și două puncte din interviu: ce a mers bine și ce am fi vrut mai mult.'],
      d: [['Cu stimă,'], ['Toate cele bune,', 'Carmen, HR']],
    },
    lie: {
      parts: ['Am programat interviurile pe ', { bad: 'luni, 31 noiembrie', why: 0 }, '. Din cele 40 de CV-uri, au trecut de triere 25%, adică ', { bad: '12 candidați', why: 1 }, '.'],
      why: [
        ['Dată care nu există', 'Noiembrie are 30 de zile. AI-ul nu se uită în calendar: scrie ce sună bine, iar candidații primesc invitații pentru o zi inexistentă.'],
        ['Calcul greșit', '25% din 40 înseamnă 10, nu 12. Fără un instrument de calcul, AI-ul ghicește o cifră care arată plauzibil.'],
      ],
    },
    agent: {
      title: 'Opt CV-uri, verificate față de cerințele postului.',
      steps: ['Citește CV-urile', 'Extrage cerințele', 'Compară cu fișa postului', 'Marchează ce lipsește'],
      noun: 'CV-uri citite', caption: 'triere_candidati.xlsx',
      head: ['Candidat', 'Experiență', 'Engleză', 'Stare'], okLabel: 'Îndeplinește cerințele',
      rows: [['Candidat A', '4 ani', 'B2', 'ok'], ['Candidat B', '6 ani', 'C1', 'ok'], ['Candidat C', '1 an', 'B2', 'Experiență: 1 an (cerut: minimum 3)'], ['Candidat D', '5 ani', 'B2', 'ok'], ['Candidat E', '3 ani', 'B2', 'ok'], ['Candidat F', '4 ani', '—', 'Nivelul de engleză nu apare'], ['Candidat G', '7 ani', 'C1', 'ok'], ['Candidat H', '3 ani', 'B2', 'ok']],
      sum: 'Ceilalți 6 candidați: cerințele sunt îndeplinite',
      result: ['Două CV-uri de lămurit', ', găsite în 40 de secunde. De mână, cam o oră de citit; la 100 de CV-uri la un anunț, o zi întreagă.'],
    },
  },

  vanzari: {
    title: 'Trei exemple pentru oameni de vânzări',
    how0: 'Ceri un mesaj pentru client',
    ctx: {
      ask: '„Scrie-i clientului care nu a răspuns la oferta trimisă.”',
      chips: ['Oferta lui', 'Ce putem oferi', 'Cum scriu eu'],
      a: ['Bună ziua,', 'Salut, Mihaela,'],
      b: ['Revin în legătură cu oferta trimisă. Ați apucat să o analizați?', 'Oferta pentru 40 de licențe e valabilă până vineri. Ai întrebat de integrarea cu programul de facturare; ți-am atașat un ghid de două pagini.'],
      c: ['Rămân la dispoziția dvs. pentru orice clarificări.', 'Putem ține prețul până luni, dacă hotărâți cu echipa. Ne sunăm joi, zece minute?'],
      d: [['Cu respect,'], ['Mulțumesc,', 'Radu, vânzări']],
    },
    lie: {
      parts: ['În oferta pentru Client A: ', { bad: '8.000 de lei cu o reducere de 15% înseamnă 7.000 de lei', why: 0 }, '. Iar la 10.000 de lei fără TVA, ', { bad: 'TVA de 21% este 2.500 de lei', why: 1 }, ', deci totalul e 12.500.'],
      why: [
        ['Calcul greșit', '15% din 8.000 înseamnă 1.200, deci prețul e 6.800 de lei. Cu 7.000 ai cere 200 de lei în plus față de reducerea promisă. AI-ul ghicește cifre care par plauzibile.'],
        ['TVA greșit', '21% din 10.000 înseamnă 2.100, deci totalul e 12.100. Cu 2.500 de lei, factura diferă de ofertă și te sună contabilitatea. Refă calculele cu un instrument de calcul.'],
      ],
    },
    agent: {
      title: 'Opt oferte deschise, verificate în CRM.',
      steps: ['Citește ofertele', 'Verifică ultimul contact', 'Compară cu termenele', 'Marchează ce s-a oprit'],
      noun: 'oferte citite', caption: 'pipeline_noiembrie.xlsx',
      head: ['Client', 'Valoare', 'Ultimul contact', 'Stare'], okLabel: 'Urmărire la zi',
      rows: [['Client A', '14.400 lei', 'acum 3 zile', 'ok'], ['Client B', '6.200 lei', 'acum 6 zile', 'ok'], ['Client C', '38.000 lei', 'acum 47 de zile', 'Fără contact de 47 de zile'], ['Client D', '9.800 lei', 'acum 2 zile', 'ok'], ['Client E', '21.500 lei', 'acum 8 zile', 'ok'], ['Client F', '12.500 lei', 'acum 5 zile', 'Oferta a expirat pe 15 nov.'], ['Client G', '7.900 lei', 'acum 4 zile', 'ok'], ['Client H', '16.300 lei', 'acum 9 zile', 'ok']],
      sum: 'Celelalte 6 oferte: urmărire la zi',
      result: ['Două oferte de reluat', ', găsite în 40 de secunde. Pe cea de 38.000 de lei ai fi aflat-o abia la ședința de luni.'],
    },
  },

  manager: {
    title: 'Trei exemple pentru manageri',
    how0: 'Ceri un mesaj de feedback pentru un coleg',
    ctx: {
      ask: '„Scrie-i colegului care a întârziat din nou livrarea.”',
      chips: ['Ce s-a întâmplat', 'Ce vreau să schimb', 'Cum vorbesc eu'],
      a: ['Bună,', 'Salut, Dan,'],
      b: ['Am observat că ai probleme cu respectarea termenelor.', 'Modulul de raportare a ajuns la test pe 14, nu pe 7 cum stabilisem, a doua oară în două luni.'],
      c: ['Te rog să fii mai atent pe viitor.', 'Pentru livrarea următoare, hai să punem o verificare la jumătatea drumului, miercuri.'],
      d: [['Cu stimă,'], ['Spune-mi cum vezi tu,', 'Mihaela']],
    },
    lie: {
      parts: ['Lansarea e planificată joi, ', { bad: '30 februarie', why: 0 }, '. Din cele 24 de sarcini, 18 sunt închise, adică ', { bad: '65% din proiect', why: 1 }, '.'],
      why: [
        ['Dată care nu există', 'Februarie are cel mult 29 de zile. AI-ul nu se uită în calendar: scrie ce sună bine.'],
        ['Calcul greșit', '18 : 24 = 0,75, adică 75%. Fără un instrument de calcul, AI-ul ghicește un procent care arată plauzibil.'],
      ],
    },
    agent: {
      title: 'Opt sarcini de proiect, verificate față de planul tău.',
      steps: ['Citește actualizările', 'Extrage termenele', 'Compară cu planul', 'Marchează riscurile'],
      noun: 'actualizări citite', caption: 'status_proiect.xlsx',
      head: ['Sarcină', 'Responsabil', 'Termen', 'Stare'], okLabel: 'Pe plan',
      rows: [['Cerințe', 'Ana', '2 dec.', 'ok'], ['Design', 'Radu', '4 dec.', 'ok'], ['Dezvoltare', 'Ioan', '11 dec.', 'ok'], ['Licențe', 'Corina', '9 dec.', 'ok'], ['Testare', 'Dan', '18 dec.', 'După lansare (15 dec.)'], ['Documentație', 'Elena', '14 dec.', 'ok'], ['Instruire', 'Maria', '—', 'Lipsește termenul'], ['Anunț clienți', 'Paul', '15 dec.', 'ok']],
      sum: 'Celelalte 6 sarcini: pe plan',
      result: ['Două sarcini de lămurit', ', găsite în 40 de secunde. Celelalte șase sunt pe plan și nu cer nimic de la tine.'],
    },
  },

  consultant: {
    title: 'Trei exemple pentru consultanți',
    how0: 'Ceri un mesaj pentru un client',
    ctx: {
      ask: '„Scrie-i directorului care așteaptă propunerea noastră.”',
      chips: ['Brief-ul lui', 'Ce putem face', 'Cum scriu eu'],
      a: ['Bună ziua,', 'Salut, Andrei,'],
      b: ['Vă trimitem propunerea noastră pentru proiectul discutat. Sperăm că răspunde nevoilor dumneavoastră.', 'Ai spus că retururile din depozit sunt cea mai mare problemă și vrei să scazi de la 14% la sub 8% din comenzi până în septembrie.'],
      c: ['Rămânem la dispoziția dumneavoastră pentru orice clarificări.', 'Propunerea are trei etape, în opt săptămâni. Ne vedem joi, treizeci de minute, să o parcurgem și să ajustăm ce nu se potrivește?'],
      d: [['Cu stimă,'], ['Toate cele bune,', 'Irina, consultant']],
    },
    lie: {
      parts: ['Prezentarea finală e programată ', { bad: 'joi, 31 septembrie', why: 0 }, '. Iar o economie de 10% din costurile de 240.000 de lei înseamnă ', { bad: '28.000 de lei', why: 1 }, ' pe an.'],
      why: [
        ['Dată care nu există', 'Septembrie are 30 de zile. AI-ul nu se uită în calendar: scrie ce sună bine, iar clientul primește o invitație pentru o zi inexistentă.'],
        ['Calcul greșit', '10% din 240.000 înseamnă 24.000, nu 28.000. Fără un instrument de calcul, AI-ul ghicește o cifră care arată plauzibil, iar clientul ți-o cere înapoi.'],
      ],
    },
    agent: {
      title: 'Opt interviuri cu clienți, verificate față de ghidul tău.',
      steps: ['Citește transcrierile', 'Extrage temele', 'Compară cu ghidul', 'Marchează ce lipsește'],
      noun: 'interviuri citite', caption: 'sinteza_interviuri.xlsx',
      head: ['Interviu', 'Durată', 'Teme', 'Stare'], okLabel: 'Toate temele acoperite',
      rows: [['Interviu A', '48 min', '6 din 6', 'ok'], ['Interviu B', '52 min', '6 din 6', 'ok'], ['Interviu C', '20 min', '3 din 6', 'Doar 3 din 6 teme acoperite'], ['Interviu D', '45 min', '6 din 6', 'ok'], ['Interviu E', '55 min', '6 din 6', 'ok'], ['Interviu F', '40 min', '—', 'Transcrierea lipsește'], ['Interviu G', '50 min', '6 din 6', 'ok'], ['Interviu H', '47 min', '6 din 6', 'ok']],
      sum: 'Celelalte 6 interviuri: toate temele acoperite',
      result: ['Două interviuri de completat', ', găsite în 40 de secunde. De mână, ai fi aflat abia când scriai sinteza, după trei ore de citit.'],
    },
  },
  achizitii: {
    title: 'Trei exemple pentru oameni de achiziții',
    how0: 'Ceri un mesaj pentru un furnizor',
    ctx: {
      ask: '„Scrie-i furnizorului că livrarea a întârziat.”',
      chips: ['Comanda lui', 'Termenul confirmat', 'Cum scriu eu'],
      a: ['Bună ziua,', 'Bună, Radu,'],
      b: ['Vă informăm că livrarea comenzii a întârziat și vă rugăm să luați măsurile necesare.', 'Comanda pentru 400 de saci de adeziv trebuia să ajungă pe 10 noiembrie, iar în confirmarea ta scria același termen. Nu a ajuns.'],
      c: ['Așteptăm un răspuns cât mai curând.', 'Linia noastră rămâne fără material de luni. Ne spui azi data exactă? Dacă nu ajunge toată cantitatea, preferăm să primim mâine măcar jumătate.'],
      d: [['Cu stimă,'], ['Mulțumesc,', 'Ioana, Achiziții']],
    },
    lie: {
      parts: ['Am comparat oferta: 120 de baxuri la 18 lei bucata fac ', { bad: '2.060 de lei', why: 0 }, ', fără TVA. Livrarea ajunge pe ', { bad: '29 februarie 2027', why: 1 }, '.'],
      why: [
        ['Calcul greșit', '120 × 18 = 2.160 de lei, nu 2.060. Fără un instrument de calcul, AI-ul ghicește o cifră care arată plauzibil, iar diferența de 100 de lei trece neobservată.'],
        ['Dată care nu există', 'Februarie 2027 are 28 de zile. AI-ul nu se uită în calendar: scrie ce sună bine, iar furnizorul primește un termen pentru o zi inexistentă.'],
      ],
    },
    agent: {
      title: 'Opt confirmări de comandă, verificate față de comenzile trimise.',
      steps: ['Citește confirmările', 'Extrage comenzile', 'Compară cu comanda', 'Marchează diferențele'],
      noun: 'confirmări citite', caption: 'verificare_comenzi.xlsx',
      head: ['Furnizor', 'Cantitate', 'Preț/buc', 'Stare'], okLabel: 'Confirmare conformă',
      rows: [['Furnizor A', '200', '12,50 lei', 'ok'], ['Furnizor B', '50', '84,00 lei', 'ok'], ['Furnizor C', '300', '9,80 lei', 'Preț: 9,80 lei (comandat: 8,90)'], ['Furnizor D', '120', '15,00 lei', 'ok'], ['Furnizor E', '80', '22,40 lei', 'ok'], ['Furnizor F', '60', '3,10 lei', 'Cantitate: 60 (comandat: 100)'], ['Furnizor G', '500', '1,25 lei', 'ok'], ['Furnizor H', '40', '47,00 lei', 'ok']],
      sum: 'Ceilalți 6 furnizori: confirmarea corespunde comenzii',
      result: ['Două confirmări de lămurit', ', găsite în 40 de secunde. De mână, cam o oră de comparat; la zeci de comenzi pe săptămână, mult mai mult.'],
    },
  },
  financiar: {
    title: 'Trei exemple pentru oameni din financiar',
    how0: 'Ceri comentariul la abaterile lunii',
    ctx: {
      ask: '„Scrie-i directorului general comentariul la abaterile din raportul lunii.”',
      chips: ['Cifrele lunii', 'Ce s-a întâmplat', 'Cum scriu eu'],
      a: ['Bună ziua,', 'Salut, Andrei,'],
      b: ['Vă prezentăm situația financiară a lunii, care evidențiază abateri față de buget.', 'Transportul a ajuns la 58.400 de lei, cu 18.400 peste buget: două livrări urgente pentru un client mare.'],
      c: ['Rămânem la dispoziție pentru orice clarificări.', 'Pe celelalte linii mari suntem în buget. Îți trimit mâine două variante pentru noiembrie, ca să alegi vineri.'],
      d: [['Cu considerație,'], ['Mulțumesc,', 'Elena, financiar']],
    },
    lie: {
      parts: ['Venitul a crescut de la 400.000 la 450.000 de lei, adică ', { bad: 'cu 15%', why: 0 }, '. Costurile lunare au fost 120.000, 135.000 și 148.000 de lei, ', { bad: 'în total 393.000 de lei', why: 1 }, '.'],
      why: [
        ['Procent greșit', 'Creșterea e de 50.000 de lei: 50.000 : 400.000 = 0,125, adică 12,5%, nu 15%. Fără un instrument de calcul, AI-ul ghicește un procent care arată plauzibil.'],
        ['Sumă greșită', '120.000 + 135.000 + 148.000 = 403.000, nu 393.000. Cu 10.000 de lei în minus, raportul de costuri ajunge la conducere greșit. Refă adunările cu un instrument de calcul.'],
      ],
    },
    agent: {
      title: 'Opt linii din raportul lunii, verificate față de buget.',
      steps: ['Citește raportul', 'Extrage bugetul', 'Compară linie cu linie', 'Marchează abaterile'],
      noun: 'linii citite', caption: 'abateri_octombrie.xlsx',
      head: ['Linie', 'Realizat', 'Buget', 'Stare'], okLabel: 'În buget',
      rows: [['Personal', '212.000 lei', '215.000 lei', 'ok'], ['Chirii', '38.000 lei', '38.000 lei', 'ok'], ['Transport', '58.400 lei', '40.000 lei', 'Peste buget cu 18.400 lei'], ['Marketing', '24.500 lei', '25.000 lei', 'ok'], ['Utilități', '9.200 lei', '10.000 lei', 'ok'], ['Mentenanță', '—', '12.000 lei', 'Valoarea realizată lipsește'], ['Servicii externe', '27.800 lei', '30.000 lei', 'ok'], ['Asigurări', '6.400 lei', '6.500 lei', 'ok']],
      sum: 'Celelalte 6 linii: în buget',
      result: ['Două linii de lămurit', ', găsite în 40 de secunde. Abaterea de 18.400 de lei ai fi aflat-o abia în ședința cu conducerea.'],
    },
  },
  imobiliare: {
    title: 'Trei exemple pentru agenți imobiliari',
    how0: 'Ceri un mesaj pentru client',
    ctx: {
      ask: '„Scrie-i clientului care a fost la vizionare și nu a mai dat niciun semn.”',
      chips: ['Notele de la vizionare', 'Ce acceptă proprietarul', 'Cum scriu eu'],
      a: ['Bună ziua,', 'Bună, Andrei,'],
      b: ['Vă mulțumesc pentru timpul acordat vizionării. Ce părere aveți despre apartament?', 'Ai văzut apartamentul cu 3 camere sâmbătă și ai întrebat de zgomotul dinspre stradă și de locul de parcare.'],
      c: ['Rămân la dispoziția dumneavoastră pentru orice întrebări.', 'Proprietarul acceptă să includă un loc de parcare în preț. Vii joi la 18:00, cu soția, să-l vedeți și seara?'],
      d: [['Cu stimă,'], ['Toate cele bune,', 'Ioana, agent imobiliar']],
    },
    lie: {
      parts: ['În anunțul pentru Proprietar A: ', { bad: '97.200 de euro pentru 54 de mp înseamnă 1.900 de euro pe metru pătrat', why: 0 }, '. Iar la un preț de vânzare de 85.000 de euro, ', { bad: 'un comision de 2% înseamnă 2.100 de euro', why: 1 }, '.'],
      why: [
        ['Calcul greșit', '97.200 împărțit la 54 înseamnă 1.800 de euro pe mp, nu 1.900. Un cumpărător reface împărțirea pe telefon, iar anunțul tău pare nepregătit. AI-ul ghicește cifre care par plauzibile.'],
        ['Calcul greșit', '2% din 85.000 înseamnă 1.700 de euro, nu 2.100. Cu cifra greșită, proprietarul îți cere explicații la prima factură. Refă calculele cu un instrument de calcul.'],
      ],
    },
    agent: {
      title: 'Opt proprietăți, comparate cu cerințele clientului.',
      steps: ['Citește portofoliul', 'Extrage cerințele', 'Compară cu fiecare proprietate', 'Marchează ce nu se potrivește'],
      noun: 'proprietăți citite', caption: 'potrivire_client_B.xlsx',
      head: ['Proprietate', 'Preț', 'Camere', 'Stare'], okLabel: 'Se potrivește cu cerințele',
      rows: [['Proprietatea A', '98.000 euro', '3', 'ok'], ['Proprietatea B', '104.500 euro', '3', 'ok'], ['Proprietatea C', '129.000 euro', '3', 'Peste buget: 129.000 (maximum 110.000)'], ['Proprietatea D', '89.900 euro', '3', 'ok'], ['Proprietatea E', '107.000 euro', '4', 'ok'], ['Proprietatea F', '95.000 euro', '2', 'Are 2 camere (cerut: minimum 3)'], ['Proprietatea G', '109.000 euro', '3', 'ok'], ['Proprietatea H', '101.000 euro', '3', 'ok']],
      sum: 'Celelalte 6 proprietăți: se potrivesc cu cerințele',
      result: ['Două proprietăți de scos din listă', ', găsite în 40 de secunde. De mână, cam o oră de comparat; cu tot portofoliul, o după-amiază.'],
    },
  },
  profesor: {
    title: 'Trei exemple pentru profesori',
    how0: 'Ceri un mesaj pentru un părinte',
    ctx: {
      ask: '„Scrie-i părintelui despre notele de la matematică.”',
      chips: ['Notele lui', 'Ce vezi la oră', 'Cum scriu eu'],
      a: ['Bună ziua,', 'Bună seara, doamna Popescu,'],
      b: ['Vă informăm că elevul întâmpină dificultăți la matematică și vă recomandăm să acordați mai multă atenție temelor.', 'Fiul dumneavoastră are la matematică notele 5, 6 și 4 din ultimele trei săptămâni, toate la fracții. La teste greșește mai ales transformările, iar temele le face doar pe jumătate.'],
      c: ['Vă mulțumim pentru înțelegere și colaborare.', 'Propun să vorbim zece minute joi, după ora 14:00, și să stabilim împreună două exerciții pentru acasă. Vă scriu și ce a mers bine la ultimul test.'],
      d: [['Cu stimă,'], ['Toate cele bune,', 'Mihaela, prof. de matematică']],
    },
    lie: {
      parts: ['Am programat lucrarea scrisă pe ', { bad: 'joi, 31 aprilie', why: 0 }, '. Cele cinci note, 6, 8, 9, 7 și 10, dau media ', { bad: '8,4', why: 1 }, '.'],
      why: [
        ['Dată care nu există', 'Aprilie are 30 de zile. AI-ul nu se uită în calendar: scrie ce sună bine, iar elevii primesc anunțul pentru o zi inexistentă.'],
        ['Calcul greșit', '6 + 8 + 9 + 7 + 10 = 40, iar 40 : 5 = 8, nu 8,4. Fără un instrument de calcul, AI-ul ghicește o cifră care arată plauzibil.'],
      ],
    },
    agent: {
      title: 'Opt lucrări, cu punctajele verificate.',
      steps: ['Citește lucrările', 'Extrage punctajele', 'Adună subiectele', 'Marchează diferențele'],
      noun: 'lucrări citite', caption: 'verificare_punctaje.xlsx',
      head: ['Elev', 'Total trecut', 'Suma pe subiecte', 'Stare'], okLabel: 'Punctaj corect',
      rows: [['Elev A', '72', '72', 'ok'], ['Elev B', '85', '85', 'ok'], ['Elev C', '64', '69', 'Totalul 64, subiectele dau 69'], ['Elev D', '90', '90', 'ok'], ['Elev E', '58', '58', 'ok'], ['Elev F', '81', '—', 'Subiectul II nu are punctaj'], ['Elev G', '69', '69', 'ok'], ['Elev H', '95', '95', 'ok']],
      sum: 'Ceilalți 6 elevi: punctajul se potrivește',
      result: ['Două lucrări de reverificat', ', găsite în 40 de secunde. De mână, cam 45 de minute de adunat; la 100 de lucrări, o după-amiază întreagă. Notele rămân ale tale.'],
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
