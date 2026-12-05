// @ts-nocheck
import { GIORNATA, SAPERE, SERVIZI, SETTORI, FASI, DATI, LIMITI, FAQ, CHIPS, MESTIERI } from "../content";

const ui = {
  carico: "Preparo il film…", attesa: "Carico la scena…", orario_t: "Ora reale, come sull'isola",
  suono_on: "Suono on", suono_off: "Suono off", suono_spegni: "Spegni il suono", suono_accendi: "Accendi il suono",
  nav_squadra: "La squadra", nav_servizi: "Cosa costruiamo", nav_scrivi: "Scrivi a Jarvis", nav_aria: "Principale", lingua_aria: "Lingua",
  per: "Per chi è", serve: "A cosa serve", perche: "Perché ti serve",
  prec: "Scena precedente", succ: "Scena successiva", riprendi: "Riprendi", pausa: "Pausa", vaisito: "Vai al sito",
  h1a: "Il tuo lavoro ha una forma. ", h1b: "Diamo forma a Jarvis.", slogan: "Non un chatbot: un socio che lavora.",
  hero_p: "Un assistente costruito sul tuo modo di lavorare: ascolta, organizza e prepara. Le decisioni importanti restano tue.",
  btn_scrivi: "Scrivi a Jarvis", btn_squadra: "Conosci la squadra", btn_rivedi: "Rivedi il film",
  s2_occ: "Un socio che lavora", s2_h2: "Ascolta. Ricorda. Prepara.",
  s2_p: "Jarvis è un assistente su misura per la tua attività. Lavora sul computer e sul telefono, conosce i tuoi strumenti e il tuo modo di fare. E non esegue azioni importanti senza chiedere a te.",
  s2_li: [["Ti ascolta", "Parli, scrivi, e lui capisce il contesto."], ["Ricorda", "Decisioni, informazioni e documenti restano in un archivio."], ["Chiede il sì", "Posta, acquisti, prenotazioni: partono solo con la tua conferma."]],
  giorno_occ: "Una giornata con Jarvis", giorno_h2: "Dal punto del mattino al weekend", giorno_nota: "Orari, nomi e numeri sono un esempio: la tua giornata la disegniamo insieme.",
  sq_occ: "La squadra", sq_h2: "Tu parli con uno solo",
  sq_pa: "Jarvis è il capo squadra: coordina gli specialisti e a te riferisce. Ruoli e numero si decidono insieme, in base alla tua attività. Per esempio: ", sq_pb: "la segreteria", sq_pc: ".",
  sq_senza_h: "Senza Jarvis", sq_senza_p: "Il telefono che squilla, i messaggi arretrati, l'agenda con i buchi.",
  sq_con_h: "Con Jarvis", sq_con_p: "Le risposte sono pronte. Tu devi solo dire sì o no.",
  sq_nota: "I reparti della villa. Quello delle app sta a bordo della barca. Esempi illustrativi, non promesse.",
  sapere_occ: "Cosa sa fare", sapere_h2: "Voce, memoria, mani sul computer",
  serv_occ: "Cosa costruiamo", serv_h2: "Su misura, a mano",
  sett_occ: "Esempi di settore", sett_h2: "Il tuo mestiere, a bordo",
  proc_occ: "Come si parte", proc_h2: "Quattro tappe",
  dati_occ: "Dati e controllo", dati_h2: "Il timone resta in mano tua", dati_h3: "Dieci cose che Jarvis non farà mai",
  faq_occ: "Domande frequenti", faq_h2: "Prova a fregarmi",
  chi_occ: "Chi c'è dietro", chi_h2: "Manuel, a Roma",
  chi_alt1: "Manuel, titolare di Jarvis su misura, davanti alla villa", chi_alt2: "Manuel con un orologio di lusso",
  chi_barca: "A bordo della barca · Reparto Applicazioni",
  chi_p: "Costruisco ogni Jarvis a mano, a partire dalla giornata del cliente. Lo installo, lo provo insieme a te e ti seguo dopo.",
  chi_nota: "Non pubblico storie di clienti inventate. Per ora qui non c'è nessuna storia: la prima può essere la tua.",
  cont_occ: "Contatto", cont_h2: "Facciamo due chiacchiere",
  cont_p: "Nessun impegno. Mi racconti cosa fai e dove perdi tempo: il preventivo, se serve, arriva in privato.",
  piede1: "Jarvis su misura è un progetto di Manuel. ", piede2: "Nessun cookie, nessun tracciamento. ", priv_link_cap: "Informativa privacy",
  piede3: "Sito e assistente sono costruiti con il supporto dell'intelligenza artificiale.",
  chiedi_hi: "Sono Jarvis. Chiedimi pure: cosa faccio, quanto costa, che fine fanno i tuoi dati.",
  chiedi_aria: "Chiedi a Jarvis", chiedi_btn: "Chiedi a Jarvis", chiedi_chiudi: "Chiudi", chiedi_ph: "Scrivi a Jarvis…", chiedi_invia: "Invia",
  mic_aria: "Parla con Jarvis", mic_ascolto: "Ti ascolto…", mic_no: "Non riesco a usare il microfono. Controlla il permesso del browser, oppure scrivimi qui sotto.", mic_nulla: "Non ho sentito niente. Riprova, oppure scrivimi.", mic_nota: "La voce viene riconosciuta dal tuo browser: il sito non la registra né la salva.", ascolta_aria: "Ascolta la risposta",
  // calcolatore
  piano_t: "Il tuo Piano Jarvis", piano_nota: "Valori d'esempio: cambiali con i tuoi. Il calcolo è qui sotto, tutto nel tuo browser.",
  piano_mestiere: "Il tuo mestiere", hsett: "h/sett.", piano_quota: "Quanta parte possiamo delegare",
  calcolo_a: (tot, q) => `${tot} ore a settimana × ${q}% = `, calcolo_b: (r) => `${r} ore a settimana`, calcolo_c: (m) => `, circa ${m} ore al mese.`,
  piano_usa: "Metti questo piano nel messaggio",
  pianoMsg: (m, voci, q, r) => `Piano Jarvis (${m}): ${voci}. Quota delegabile ${q}%: circa ${r} ore a settimana.`,
  // modulo
  f_nome: "Nome", f_cognome: "Cognome", f_email: "Email", f_whatsapp: "WhatsApp (facoltativo)", f_msg: "Raccontami il tuo lavoro, dove perdi tempo",
  consenso_a: "Acconsento a essere ricontattato per questa richiesta, come spiegato nell'", priv_link: "informativa privacy", consenso_b: ".",
  invio: "Invio…", manda: "Scrivi a Jarvis", chiudi_piano: "Chiudi il piano", apri_piano: "Calcola il tuo Piano Jarvis", preferisci: "Preferisci l'email? ",
  err_invio: (e) => "Non è partito. Riprova o scrivi a " + e,
  ricevuto_t: "Ricevuto.", ricevuto: (n) => `Grazie, ${n}. Manuel ti risponde via email, di solito entro un giorno lavorativo. Nessun impegno.`,
  // fabbrica app
  app_t: "Un'app diversa per ogni attività. Scrivi la tua e guardala nascere.", app_ph: "Es. ho un negozio, sono parrucchiere…", app_aria: "La tua attività", app_btn: "Costruiscila",
  app_ok: "App pronta da provare con te.", app_disegna: (n) => `Jarvis disegna la schermata ${n}…`,
  app_nota: "Esempio illustrativo: l'app vera la costruisco insieme a te, su misura per la tua attività.",
  // demo live
  demo_occ: "Guardalo lavorare", demo_t: "Scrivi il tuo mestiere: tu ti rilassi, Jarvis si mette al lavoro.", demo_ph: "Es. ho un ristorante, sono idraulico…", demo_aria: "Il tuo mestiere", demo_btn: "Mostrami",
  fatto: "Fatto", lavorando: "Sto lavorando…", circa: (h) => `circa ${h} h a settimana`,
  demo_nota: "Esempio illustrativo: i tempi reali dipendono dalla tua attività. Le decisioni importanti restano sempre tue.",
  voglio: (s) => "Voglio " + s.toLowerCase(),
  lavoro_aria: "Jarvis al lavoro", lavoro_occ: "Jarvis al lavoro, adesso", lavoro_nota: "Esempio illustrativo. Le decisioni importanti restano a te: tu approvi, Jarvis prepara.",
};

const film = {
  1: ["Il tuo Jarvis", "Titolari, professionisti, artigiani, negozianti.", "Un assistente costruito sulla tua giornata: ascolta, ricorda, prepara.", "Il tuo tempo vale più di tutto quello che si può delegare."],
  2: ["Siti web su misura", "Chi vuole farsi trovare e ricevere richieste.", "Un sito curato con form, prenotazioni e risposte già pronte.", "Il sito lavora anche quando tu non ci sei."],
  3: ["Automazioni e programmi", "Chi ripete ogni giorno gli stessi passaggi.", "Collego posta, fogli, calendario e gestionali: i passaggi si fanno da soli.", "Meno copia e incolla, meno errori, più ore libere."],
  4: ["Manuel, il titolare", "Chi vuole una persona vera dietro la tecnologia.", "Costruisco ogni Jarvis a mano, parto dalla tua giornata e lo provo con te.", "Ti seguo anche dopo: non resti solo con uno strumento."],
  14: ["Il tempo che ti restituisco", "Chiunque lavori troppe ore.", "Posta, preventivi, agenda e messaggi passano a Jarvis.", "Ogni settimana ritrovi ore da dedicare a ciò che conta."],
  5: ["Voce e memoria", "Chi parla più che scrivere e dimentica dove ha messo le cose.", "Gli parli e capisce; ricorda decisioni, documenti e promesse fatte.", "Non devi ripetere niente due volte."],
  9: ["Prenotazioni su WhatsApp", "Ristoranti, bar, pizzerie e chi vive di prenotazioni.", "Jarvis risponde su WhatsApp, controlla i tavoli e conferma.", "Chi cucina non può guardare il telefono: ogni messaggio perso è un cliente perso."],
  10: ["Posta e preventivi in un minuto", "Studi, agenzie, artigiani con tanta posta e preventivi.", "Smista la posta per importanza e prepara il preventivo dal tuo listino.", "Il tempo tolto alle carte va ai clienti."],
  11: ["Agenda e promemoria", "Chiunque abbia l'agenda piena.", "Tiene appuntamenti, scadenze e promemoria, e prepara la giornata di domani.", "Meno cose da ricordare: la sera stacchi davvero."],
  12: ["Scadenze e bozze da rivedere", "Studi professionali, consulenti, piccole aziende.", "Ricorda le scadenze e prepara le bozze dei documenti.", "Una scadenza dimenticata costa più di qualsiasi strumento."],
  15: ["Manuel e Jarvis al lavoro", "Chi lavora al computer e vorrebbe un aiuto vero.", "Mentre scrivi, Jarvis prepara documenti, bozze e preventivi sul tuo schermo.", "Si lavora in due: tu guidi, lui fa il lavoro ripetitivo."],
  16: ["Progettano insieme", "Chi ha idee e progetti ma poco tempo per metterli in ordine.", "Manuel disegna sul tablet, Jarvis mette in ordine appunti, piani e preventivi.", "Meno tempo sulle carte, più tempo per le idee."],
  6: ["Jarvis lavora, tu ti rilassi", "", "", ""],
  7: ["Contenuti video e social", "Chi vuole farsi vedere senza passare le serate sui social.", "Prepara post, testi e video e li programma: li approvi tu.", "Presenza costante, senza fatica."],
  13: ["La fabbrica delle app su misura", "Ogni attività, senza esclusioni: ristorante, negozio, studio, cantiere, ambulatorio.", "Costruisco un'app diversa per ogni richiesta, partendo dal tuo lavoro.", "Un'app fatta su di te vale più di una generica."],
  8: ["Jarvis non dorme", "Chi vuole cominciare.", "Mi racconti la tua attività, senza impegno.", "Il preventivo, se serve, arriva in privato."],
};

const mestNomi = { "Ristorante": "Ristorante", "Studio legale o professionale": "Studio legale o professionale", "Idraulico o artigiano": "Idraulico o artigiano", "Studio di salute": "Studio di salute", "Altro": "Altro" };

const APP_TIPI = {
  "Ristorante": ["Menu e piatti del giorno", "Prenota un tavolo", "Ordina da asporto", "Offerte per i clienti"],
  "Studio legale o professionale": ["Richiedi un appuntamento", "Area documenti riservata", "Scadenze e promemoria", "Parla con lo studio"],
  "Idraulico o artigiano": ["Chiedi un preventivo", "Prenota un intervento", "Foto del problema", "Storico dei lavori"],
  "Studio di salute": ["Prenota una visita", "Promemoria appuntamenti", "Informazioni chiare", "Scrivi allo studio"],
  "Altro": ["Catalogo o servizi", "Prenotazioni", "Messaggi con i clienti", "Novità e offerte"],
};

const DETTAGLI = [
  ["Posta smistata e bozze di risposta", "Preventivi dal tuo listino in un minuto", "Agenda, promemoria e confronto prezzi", "Voce e telefono: lavora anche fuori dall'ufficio"],
  ["Prenotazioni e appuntamenti per i tuoi clienti", "App interne per ordini, turni o magazzino", "Versione web o mobile", "Costruita sul tuo modo di lavorare"],
  ["Pagine di presentazione eleganti", "Siti animati per un prodotto", "Moduli di contatto che arrivano a te", "Come questa villa: un sito che si ricorda"],
  ["Documenti generati da pochi dati", "Posta e prenotazioni smistate", "Gestionali leggeri", "Meno ripetizioni, più tempo"],
  ["Video verticali e post coerenti", "Calendario dei contenuti", "Tu approvi prima di ogni pubblicazione"],
];

const BATTUTE = ["Jarvis, come siamo messi con il lavoro?", "Fatture pronte, agenda riordinata, tre appuntamenti confermati.", "Il lavoro è finito. Puoi rilassarti.", "Perfetto. Il resto lo fai tu."];

const LAVORI = [
  ["Fatture", "Fattura n. 128 preparata per un cliente", "pronta da inviare"],
  ["Agenda", "3 appuntamenti riordinati senza sovrapposizioni", "fatto"],
  ["Appuntamenti", "Prenotazione di giovedì alle 15:00 confermata", "confermata"],
  ["Negozio online", "4 ordini preparati, scorte aggiornate", "aggiornato"],
  ["Social", "Post della settimana scritto, in attesa del tuo ok", "da approvare"],
  ["Posta", "12 email smistate, 2 risposte in bozza", "in ordine"],
  ["Preventivi", "Preventivo dal listino pronto in un minuto", "pronto"],
  ["WhatsApp", "5 clienti hanno ricevuto risposta", "risposto"],
];

const risp = {
  costo: FAQ[1][1],
  dati: "I tuoi dati restano tuoi: Jarvis lavora sul tuo computer, l'account di IA è intestato a te, password e dati di pagamento li inserisci sempre tu. " + DATI[0],
  ristor: SETTORI[1][2] + " Ogni cosa importante parte solo con il tuo sì.",
  legale: SETTORI[2][2] + " Pareri legali o fiscali no: quelli restano tuoi.",
  artig: "Per chi lavora sul campo: preventivi dal tuo listino in un minuto, risposte pronte su WhatsApp nel tuo stile, agenda degli interventi, documenti e bollette ritrovati a voce. Tu approvi, Jarvis prepara.",
  salute: SETTORI[0][2] + " Diagnosi e consigli medici non li fa mai.",
  mac: FAQ[2][1], account: FAQ[3][1], sbagl: FAQ[4][1], solo: FAQ[5][1], prog: FAQ[6][1], piccolo: FAQ[7][1],
  sito: FAQ[8][1] + " Dai un'occhiata a «Cosa costruiamo».",
  chi: "Sono Jarvis: un assistente costruito sul modo di lavorare di chi lo usa. Ascolto, organizzo e preparo. Le decisioni importanti restano a te.",
  def: "Su questo è meglio parlare con Manuel, che costruisce ogni Jarvis a mano. Scrivigli dal modulo qui sotto: senza impegno.",
};

const priv = {
  title: "Informativa privacy | Jarvis su misura", desc: "Come Jarvis su misura tratta i dati che invii dal modulo di contatto.",
  h1: "Informativa privacy",
  s: [
    ["Titolare", "Manuel, titolare del progetto Jarvis su misura. Contatto: "],
    ["Quali dati", "Solo quelli che inserisci nel modulo di contatto: nome, cognome, email, il testo della tua richiesta e, se vuoi, il numero WhatsApp."],
    ["Perché", "Per rispondere alla tua richiesta. Nessuna pubblicità, nessuna newsletter, nessuna cessione a terzi."],
    ["Base giuridica", "Il tuo consenso e la richiesta precontrattuale (art. 6, par. 1, lett. a e b, GDPR)."],
    ["Dove e per quanto", "I dati vengono salvati in un database protetto del sito, ospitato su infrastruttura cloud. Li conservo per il tempo necessario a risponderti e al massimo 12 mesi dall'ultimo contatto. Per limitare gli abusi del modulo conservo, per un'ora, una sigla anonima e non reversibile della connessione."],
    ["Cookie e tracciamento", "Il sito non usa cookie né strumenti di tracciamento."],
    ["Voce e microfono", "Se usi il microfono in «Chiedi a Jarvis», la voce viene trasformata in testo dal tuo browser, che può inviare l'audio al proprio fornitore (per esempio Google o Apple) secondo le sue regole. Questo sito non riceve, non registra e non salva la tua voce: usa il testo riconosciuto, sul tuo dispositivo, solo per scegliere una risposta."],
    ["I tuoi diritti", "Puoi chiedere accesso, rettifica, cancellazione, limitazione, portabilità, opporti al trattamento e revocare il consenso scrivendo a "],
  ],
  diritti_fine: ". Hai diritto di fare reclamo al Garante per la protezione dei dati personali.",
  back: "← Torna alla villa",
};

export default {
  code: "it", loc: "it-IT", dec: ",", nome: "Italiano",
  ui, film, mestNomi, APP_TIPI, DETTAGLI, BATTUTE, LAVORI, risp, priv,
  appChips: [["Ristorante", "Ristorante"], ["Studio legale o professionale", "Studio professionale"], ["Idraulico o artigiano", "Artigiano"], ["Studio di salute", "Studio di salute"]],
  demoChips: [["Ristorante", "Ristorante"], ["Studio legale o professionale", "Studio"], ["Idraulico o artigiano", "Idraulico"]],
  reparti: ["Segreteria", "Sito e pagine", "Automazioni", "Contenuti"],
  fase: { Mattina: "Mattina", Giorno: "Giorno", Tramonto: "Tramonto", Notte: "Notte" },
  GIORNATA, SAPERE, SERVIZI, SETTORI, FASI, DATI, LIMITI, FAQ, CHIPS, MESTIERI,
};
