// @ts-nocheck
const GIORNATA = [
  ["07:30", "The morning briefing", "Appointments, reminders, important emails and the weather, at a glance."],
  ["08:30", "Email in order", "Mail sorted, summarised and answered with drafts. Sending stays with you."],
  ["10:00", "A quote in one minute", "A document built from your price list, ready for you to check."],
  ["12:00", "The week's posts, ready", "Social posts scheduled after your approval."],
  ["13:00", "Replies on WhatsApp", "Jarvis suggests a reply in your style. You approve it or you don't."],
  ["16:00", "Prices compared", "Models and shops side by side. You always confirm the purchase."],
  ["18:30", "Documents and bills", "A document found and opened with a spoken request."],
  ["19:30", "Shopping and reminders", "Lists and reminders handled by voice."],
  ["21:00", "Weekend sorted", "Trains and hotels compared. The booking only goes ahead with your yes."],
];
const SAPERE = [
  ["Voice", "You speak in Italian: add to the shopping list, remember an appointment."],
  ["Memory that lasts", "It keeps decisions, information and documents in an archive, so you never repeat yourself."],
  ["Hands on the computer", "It opens apps, prepares emails and documents, compares prices, schedules posts. It always stops before sending or buying."],
  ["Phone", "The iPhone app takes Jarvis out of the office: voice, alerts, confirmations and ready-made messages."],
  ["Dashboard", "A panel on your computer shows what it is doing, what it has finished and what is waiting for your decision."],
];
const SERVIZI = [
  ["Your Jarvis", "An assistant that knows your business: sorted mail, draft replies, quotes from your price list, calendar, reminders and price comparisons."],
  ["Custom apps", "Bookings and appointments for your customers, internal apps for orders, shifts or stock, as web or mobile versions."],
  ["Custom websites", "Presentation pages, animated sites for a product and contact forms that land straight with you."],
  ["Automations and programs", "Quotes and documents generated from a few data points, mail and bookings sorted automatically, lightweight management tools."],
  ["Video and social content", "Vertical videos and posts that stay consistent over time, with your approval before anything is published."],
];
const SETTORI = [
  ["Health", "Osteopathy and physiotherapy practices", "Handles requests in the evening too, plus reminders and messages to patients, in clear words."],
  ["Hospitality", "Restaurants and trattorias", "Handles WhatsApp bookings, suggests promotions for quiet days and flags allergies for the kitchen."],
  ["Professions", "Law and professional firms", "Keeps an eye on deadlines, sorts the mail and prepares drafts for you to review."],
];
const FASI = [
  ["The conversation", "We talk about your business and where you lose time. No commitment."],
  ["The tailor-made project", "We decide together what Jarvis will do and what you will ask of him."],
  ["The installation", "On computer and phone, connected to your tools and tried out in person, together with you."],
  ["The support", "I follow you over time: fixes, improvements and new features."],
];
const DATI = [
  "No action towards the outside world without your explicit confirmation.",
  "It works on your computer, with a notes archive that stays yours.",
  "The AI account is in your name.",
  "Passwords, codes and payment details are always entered by you.",
  "Every job is checked before it is declared finished.",
];
const LIMITI = [
  "It never sends anything without your consent.",
  "It never writes or stores passwords, codes or card details.",
  "It makes no purchases and moves no money.",
  "It gives no diagnoses, doses or medical advice.",
  "It gives no legal or tax opinions.",
  "It does not use your data for advertising and does not sell it.",
  "It never declares a job finished without checking it.",
  "It does not promise guaranteed results.",
  "It does not decide for you on hiring, firing or collaborators.",
  "It never pretends to be a person.",
];
const FAQ = [
  ["Is it fine for private individuals too?", "Yes. Jarvis is for people who work alone, for companies, and for anyone who wants it for everyday life."],
  ["How much does it cost?", "Every project is tailor-made, so there is no price list. After a first no-commitment chat you receive the quote privately."],
  ["Do I need a particular computer?", "It was born for Mac, with the iPhone app. For other systems we can talk case by case."],
  ["Do I need an AI account?", "Yes: a personal account suited to professional use, in your name."],
  ["Can it make mistakes?", "Yes, like any colleague. That is why important actions wait for your confirmation and every job is checked."],
  ["Does it act on its own?", "It prepares and writes drafts. Anything that goes out to the world only leaves with your OK."],
  ["Do I need to know how to code?", "No. Manuel designs and configures it."],
  ["Can I start small?", "Yes, starting from the most urgent needs."],
  ["Do you also build apps and sites without Jarvis?", "Yes, they can also be had separately."],
];
const CHIPS = ["I run a restaurant", "I'm a lawyer", "I'm a plumber", "How much does it cost?", "What about my data?"];
const MESTIERI = {
  "Ristorante": [["WhatsApp bookings", 3], ["The week's social posts", 2], ["Mail and suppliers", 2], ["Allergies and reminders for the kitchen", 1]],
  "Studio legale o professionale": [["Sorting the mail", 3], ["Drafts to review", 3], ["Deadlines and reminders", 1], ["Quotes from the price list", 2]],
  "Idraulico o artigiano": [["Quotes in a minute", 2], ["Replies on WhatsApp", 3], ["Job calendar", 1.5], ["Documents and bills", 1]],
  "Studio di salute": [["Evening requests", 2], ["Patient reminders", 2], ["Clear communication", 1.5], ["Mail in order", 1.5]],
  "Altro": [["Mail in order", 3], ["Quotes", 2], ["Social posts", 2], ["Replies on WhatsApp", 2]],
};

const ui = {
  carico: "Getting the film ready…", attesa: "Loading the scene…", orario_t: "Real time, as on the island",
  suono_on: "Sound on", suono_off: "Sound off", suono_spegni: "Turn the sound off", suono_accendi: "Turn the sound on",
  nav_squadra: "The team", nav_servizi: "What we build", nav_scrivi: "Write to Jarvis", nav_aria: "Main", lingua_aria: "Language",
  per: "Who it's for", serve: "What it does", perche: "Why you need it",
  prec: "Previous scene", succ: "Next scene", riprendi: "Resume", pausa: "Pause", vaisito: "Go to the site",
  h1a: "Your work has a shape. ", h1b: "Let's shape Jarvis.", slogan: "Not a chatbot: a partner that works.",
  hero_p: "An assistant built around the way you work: it listens, organises and prepares. The important decisions stay yours.",
  btn_scrivi: "Write to Jarvis", btn_squadra: "Meet the team", btn_rivedi: "Watch the film again",
  s2_occ: "A partner that works", s2_h2: "It listens. It remembers. It prepares.",
  s2_p: "Jarvis is an assistant tailored to your business. It works on your computer and your phone, and it knows your tools and your way of doing things. And it never takes important actions without asking you.",
  s2_li: [["It listens", "You speak or write, and it understands the context."], ["It remembers", "Decisions, information and documents are kept in an archive."], ["It asks for your yes", "Mail, purchases, bookings: they only go ahead with your confirmation."]],
  giorno_occ: "A day with Jarvis", giorno_h2: "From the morning briefing to the weekend", giorno_nota: "Times, names and numbers are an example: we design your day together.",
  sq_occ: "The team", sq_h2: "You talk to just one",
  sq_pa: "Jarvis is the team leader: he coordinates the specialists and reports to you. Roles and numbers are decided together, based on your business. For example: ", sq_pb: "the front office", sq_pc: ".",
  sq_senza_h: "Without Jarvis", sq_senza_p: "The phone ringing, the backlog of messages, a calendar full of gaps.",
  sq_con_h: "With Jarvis", sq_con_p: "The answers are ready. You just say yes or no.",
  sq_nota: "The departments of the villa. The apps department is on board the boat. Illustrative examples, not promises.",
  sapere_occ: "What it can do", sapere_h2: "Voice, memory, hands on the computer",
  serv_occ: "What we build", serv_h2: "Tailor-made, by hand",
  sett_occ: "Examples by sector", sett_h2: "Your trade, on board",
  proc_occ: "How to start", proc_h2: "Four stages",
  dati_occ: "Data and control", dati_h2: "The helm stays in your hands", dati_h3: "Ten things Jarvis will never do",
  faq_occ: "Frequently asked questions", faq_h2: "Try to catch me out",
  chi_occ: "Who is behind it", chi_h2: "Manuel, in Rome",
  chi_alt1: "Manuel, owner of Jarvis su misura, in front of the villa", chi_alt2: "Manuel with a luxury watch",
  chi_barca: "On board the boat · Applications department",
  chi_p: "I build every Jarvis by hand, starting from the client's day. I install it, test it together with you and follow you afterwards.",
  chi_nota: "I don't publish invented client stories. For now there are none here: the first could be yours.",
  cont_occ: "Contact", cont_h2: "Let's have a chat",
  cont_p: "No commitment. Tell me what you do and where you lose time: the quote, if you need one, arrives privately.",
  piede1: "Jarvis su misura is a project by Manuel. ", piede2: "No cookies, no tracking. ", priv_link_cap: "Privacy notice",
  piede3: "This site and the assistant are built with the support of artificial intelligence.",
  chiedi_hi: "I'm Jarvis. Ask me anything: what I do, how much it costs, what happens to your data.",
  chiedi_aria: "Ask Jarvis", chiedi_btn: "Ask Jarvis", chiedi_chiudi: "Close", chiedi_ph: "Write to Jarvis…", chiedi_invia: "Send",
  mic_aria: "Talk to Jarvis", mic_ascolto: "Listening…", mic_no: "I can't use the microphone. Check the browser permission, or type below.", mic_nulla: "I didn't hear anything. Try again, or type.", mic_nota: "Speech is recognised by your browser: this site does not record or store your voice.", ascolta_aria: "Listen to the answer",
  piano_t: "Your Jarvis Plan", piano_nota: "Example values: change them to yours. The calculation is below, all in your browser.",
  piano_mestiere: "Your trade", hsett: "h/week", piano_quota: "How much we can delegate",
  calcolo_a: (tot, q) => `${tot} hours a week × ${q}% = `, calcolo_b: (r) => `${r} hours a week`, calcolo_c: (m) => `, about ${m} hours a month.`,
  piano_usa: "Put this plan in the message",
  pianoMsg: (m, voci, q, r) => `Jarvis Plan (${m}): ${voci}. Delegable share ${q}%: about ${r} hours a week.`,
  f_nome: "First name", f_cognome: "Last name", f_email: "Email", f_whatsapp: "WhatsApp (optional)", f_msg: "Tell me about your work, where you lose time",
  consenso_a: "I agree to be contacted about this request, as explained in the ", priv_link: "privacy notice", consenso_b: ".",
  invio: "Sending…", manda: "Write to Jarvis", chiudi_piano: "Close the plan", apri_piano: "Work out your Jarvis Plan", preferisci: "Prefer email? ",
  err_invio: (e) => "It didn't go through. Try again or write to " + e,
  ricevuto_t: "Received.", ricevuto: (n) => `Thank you, ${n}. Manuel will reply by email, usually within one working day. No commitment.`,
  app_t: "A different app for every business. Type yours and watch it come to life.", app_ph: "E.g. I have a shop, I'm a hairdresser…", app_aria: "Your business", app_btn: "Build it",
  app_ok: "App ready to try out with you.", app_disegna: (n) => `Jarvis is drawing screen ${n}…`,
  app_nota: "Illustrative example: the real app is built together with you, tailored to your business.",
  demo_occ: "Watch it work", demo_t: "Type your trade: you relax, Jarvis gets to work.", demo_ph: "E.g. I have a restaurant, I'm a plumber…", demo_aria: "Your trade", demo_btn: "Show me",
  fatto: "Done", lavorando: "Working on it…", circa: (h) => `about ${h} h a week`,
  demo_nota: "Illustrative example: real times depend on your business. The important decisions always stay yours.",
  voglio: (s) => "I want " + s.toLowerCase(),
  lavoro_aria: "Jarvis at work", lavoro_occ: "Jarvis at work, right now", lavoro_nota: "Illustrative example. Important decisions stay with you: you approve, Jarvis prepares.",
};

const film = {
  1: ["Your Jarvis", "Owners, professionals, tradespeople, shopkeepers.", "An assistant built around your day: it listens, remembers, prepares.", "Your time is worth more than anything that can be delegated."],
  2: ["Custom websites", "Anyone who wants to be found and receive enquiries.", "A polished site with forms, bookings and replies already in place.", "The site works even when you are not there."],
  3: ["Automations and programs", "Anyone who repeats the same steps every day.", "I connect mail, spreadsheets, calendar and management tools: the steps run by themselves.", "Less copy and paste, fewer mistakes, more free hours."],
  4: ["Manuel, the owner", "Anyone who wants a real person behind the technology.", "I build every Jarvis by hand, starting from your day, and test it with you.", "I stay with you afterwards: you are not left alone with a tool."],
  14: ["The time I give back to you", "Anyone who works too many hours.", "Mail, quotes, calendar and messages move over to Jarvis.", "Every week you win back hours for what matters."],
  5: ["Voice and memory", "People who talk more than they write and forget where they put things.", "You speak and it understands; it remembers decisions, documents and promises made.", "You never have to repeat anything twice."],
  9: ["Bookings on WhatsApp", "Restaurants, bars, pizzerias and anyone who lives on bookings.", "Jarvis answers on WhatsApp, checks the tables and confirms.", "Whoever is cooking can't watch the phone: every lost message is a lost customer."],
  10: ["Mail and quotes in a minute", "Firms, agencies and tradespeople with lots of mail and quotes.", "It sorts the mail by importance and prepares the quote from your price list.", "The time taken from paperwork goes to your customers."],
  11: ["Calendar and reminders", "Anyone with a full diary.", "It keeps appointments, deadlines and reminders, and prepares tomorrow's day.", "Fewer things to remember: in the evening you really switch off."],
  12: ["Deadlines and drafts to review", "Professional firms, consultants, small companies.", "It remembers the deadlines and prepares the drafts of your documents.", "A forgotten deadline costs more than any tool."],
  15: ["Manuel and Jarvis at work", "Anyone who works at a computer and wants real help.", "While you write, Jarvis prepares documents, drafts and quotes on your screen.", "You work as a pair: you lead, he does the repetitive work."],
  16: ["Designing together", "Anyone with ideas and projects but little time to organise them.", "Manuel sketches on the tablet while Jarvis organises notes, plans and quotes.", "Less time on paperwork, more time for ideas."],
  6: ["Jarvis works, you relax", "", "", ""],
  7: ["Video and social content", "Anyone who wants to be seen without spending evenings on social media.", "It prepares posts, texts and videos and schedules them: you approve them.", "A steady presence, without the effort."],
  13: ["The custom app factory", "Every business, no exceptions: restaurant, shop, office, building site, clinic.", "I build a different app for every request, starting from your work.", "An app made around you is worth more than a generic one."],
  8: ["Jarvis never sleeps", "Anyone who wants to get started.", "Tell me about your business, no commitment.", "The quote, if you need one, arrives privately."],
};

const mestNomi = { "Ristorante": "Restaurant", "Studio legale o professionale": "Law or professional firm", "Idraulico o artigiano": "Plumber or tradesperson", "Studio di salute": "Health practice", "Altro": "Other" };
const APP_TIPI = {
  "Ristorante": ["Menu and dishes of the day", "Book a table", "Order takeaway", "Offers for customers"],
  "Studio legale o professionale": ["Request an appointment", "Private documents area", "Deadlines and reminders", "Talk to the firm"],
  "Idraulico o artigiano": ["Ask for a quote", "Book a call-out", "Photo of the problem", "Job history"],
  "Studio di salute": ["Book a visit", "Appointment reminders", "Clear information", "Write to the practice"],
  "Altro": ["Catalogue or services", "Bookings", "Messages with customers", "News and offers"],
};
const DETTAGLI = [
  ["Sorted mail and draft replies", "Quotes from your price list in a minute", "Calendar, reminders and price comparison", "Voice and phone: it works outside the office too"],
  ["Bookings and appointments for your customers", "Internal apps for orders, shifts or stock", "Web or mobile version", "Built around the way you work"],
  ["Elegant presentation pages", "Animated sites for a product", "Contact forms that land with you", "Like this villa: a site people remember"],
  ["Documents generated from a few data points", "Mail and bookings sorted", "Lightweight management tools", "Less repetition, more time"],
  ["Vertical videos and consistent posts", "Content calendar", "You approve before every publication"],
];
const BATTUTE = ["Jarvis, how are we doing with the work?", "Invoices ready, calendar tidied, three appointments confirmed.", "The work is done. You can relax.", "Perfect. You'll handle the rest."];
const LAVORI = [
  ["Invoices", "Invoice no. 128 prepared for a customer", "ready to send"],
  ["Calendar", "3 appointments reorganised with no overlaps", "done"],
  ["Appointments", "Thursday 3:00 pm booking confirmed", "confirmed"],
  ["Online shop", "4 orders prepared, stock updated", "updated"],
  ["Social", "The week's post written, waiting for your OK", "to approve"],
  ["Mail", "12 emails sorted, 2 replies drafted", "in order"],
  ["Quotes", "Quote from the price list ready in a minute", "ready"],
  ["WhatsApp", "5 customers have received a reply", "answered"],
];
const risp = {
  costo: FAQ[1][1],
  dati: "Your data stays yours: Jarvis works on your computer, the AI account is in your name, and you always enter passwords and payment details yourself. " + DATI[0],
  ristor: SETTORI[1][2] + " Anything important only goes ahead with your yes.",
  legale: SETTORI[2][2] + " No legal or tax opinions: those stay with you.",
  artig: "For people who work in the field: quotes from your price list in a minute, WhatsApp replies ready in your style, a job calendar, documents and bills found by voice. You approve, Jarvis prepares.",
  salute: SETTORI[0][2] + " It never gives diagnoses or medical advice.",
  mac: FAQ[2][1], account: FAQ[3][1], sbagl: FAQ[4][1], solo: FAQ[5][1], prog: FAQ[6][1], piccolo: FAQ[7][1],
  sito: FAQ[8][1] + " Have a look at “What we build”.",
  chi: "I'm Jarvis: an assistant built around the way its user works. I listen, organise and prepare. The important decisions stay with you.",
  def: "It's best to talk to Manuel about this: he builds every Jarvis by hand. Write to him with the form below: no commitment.",
};
const priv = {
  title: "Privacy notice | Jarvis su misura", desc: "How Jarvis su misura handles the data you send through the contact form.",
  h1: "Privacy notice",
  s: [
    ["Data controller", "Manuel, owner of the Jarvis su misura project. Contact: "],
    ["What data", "Only what you enter in the contact form: first name, last name, email, the text of your request and, if you wish, your WhatsApp number."],
    ["Why", "To reply to your request. No advertising, no newsletter, no sharing with third parties."],
    ["Legal basis", "Your consent and the pre-contractual request (art. 6(1)(a) and (b), GDPR)."],
    ["Where and for how long", "The data is stored in a protected database of the site, hosted on cloud infrastructure. I keep it for as long as needed to reply to you and for 12 months at most after the last contact. To limit abuse of the form I keep, for one hour, an anonymous and irreversible code of the connection."],
    ["Cookies and tracking", "The site uses no cookies and no tracking tools."],
    ["Voice and microphone", "If you use the microphone in \"Ask Jarvis\", your browser turns your voice into text and may send the audio to its provider (for example Google or Apple) under its own rules. This site does not receive, record or store your voice: it uses the recognised text, on your device, only to choose an answer."],
    ["Your rights", "You can ask for access, rectification, erasure, restriction and portability, object to the processing and withdraw your consent by writing to "],
  ],
  diritti_fine: ". You have the right to lodge a complaint with the Italian data protection authority (Garante per la protezione dei dati personali).",
  back: "← Back to the villa",
};

export default {
  code: "en", loc: "en-GB", dec: ".", nome: "English",
  ui, film, mestNomi, APP_TIPI, DETTAGLI, BATTUTE, LAVORI, risp, priv,
  appChips: [["Ristorante", "Restaurant"], ["Studio legale o professionale", "Professional firm"], ["Idraulico o artigiano", "Tradesperson"], ["Studio di salute", "Health practice"]],
  demoChips: [["Ristorante", "Restaurant"], ["Studio legale o professionale", "Firm"], ["Idraulico o artigiano", "Plumber"]],
  reparti: ["Front office", "Site and pages", "Automations", "Content"],
  fase: { Mattina: "Morning", Giorno: "Day", Tramonto: "Sunset", Notte: "Night" },
  GIORNATA, SAPERE, SERVIZI, SETTORI, FASI, DATI, LIMITI, FAQ, CHIPS, MESTIERI,
};
