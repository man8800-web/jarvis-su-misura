// @ts-nocheck
const GIORNATA = [
  ["07:30", "Le point du matin", "Rendez-vous, rappels, e-mails importants et météo, d'un coup d'œil."],
  ["08:30", "Le courrier en ordre", "E-mails triés, résumés et accompagnés de brouillons de réponse. L'envoi reste à vous."],
  ["10:00", "Un devis en une minute", "Un document généré à partir de votre tarif, prêt à être vérifié."],
  ["12:00", "Les publications de la semaine, prêtes", "Publications pour les réseaux sociales programmées après votre accord."],
  ["13:00", "Réponses sur WhatsApp", "Jarvis propose une réponse dans votre style. Vous l'approuvez ou non."],
  ["16:00", "Prix comparés", "Modèles et boutiques mis côte à côte. L'achat, c'est toujours vous qui le confirmez."],
  ["18:30", "Documents et factures", "Un document retrouvé et ouvert sur simple demande vocale."],
  ["19:30", "Courses et rappels", "Listes et rappels gérés à la voix."],
  ["21:00", "Week-end organisé", "Trains et hôtels comparés. La réservation ne part qu'avec votre oui."],
];
const SAPERE = [
  ["Voix", "Vous parlez en italien : vous ajoutez à la liste de courses, vous notez un rendez-vous."],
  ["Une mémoire qui reste", "Il conserve décisions, informations et documents dans des archives : inutile de vous répéter."],
  ["Les mains sur l'ordinateur", "Il ouvre les applications, prépare e-mails et documents, compare les prix, programme les publications. Il s'arrête toujours avant d'envoyer ou d'acheter."],
  ["Téléphone", "L'application pour iPhone emmène Jarvis hors du bureau : voix, alertes, confirmations et messages prêts à partir."],
  ["Tableau de bord", "Un tableau sur l'ordinateur montre ce qu'il fait, ce qu'il a terminé et ce qui attend une décision de votre part."],
];
const SERVIZI = [
  ["Votre Jarvis", "Un assistant qui connaît votre activité : courrier trié, brouillons de réponse, devis à partir de votre tarif, agenda, rappels et comparaison de prix."],
  ["Applications sur mesure", "Réservations et rendez-vous pour vos clients, applications internes pour commandes, plannings ou stocks, en version web ou mobile."],
  ["Sites web sur mesure", "Pages de présentation, sites animés pour un produit et formulaires de contact qui arrivent directement chez vous."],
  ["Automatisations et programmes", "Devis et documents générés à partir de quelques données, courrier et réservations triés automatiquement, outils de gestion légers."],
  ["Contenus vidéo et réseaux", "Vidéos verticales et publications cohérentes dans le temps, avec votre accord avant chaque publication."],
];
const SETTORI = [
  ["Santé", "Cabinets d'ostéopathie et de kinésithérapie", "Gère les demandes aussi le soir, les rappels et les messages aux patients, avec des mots clairs."],
  ["Restauration", "Restaurants et auberges", "Gère les réservations sur WhatsApp, propose des idées pour les jours creux et note les allergies pour la cuisine."],
  ["Professions", "Cabinets juridiques et professionnels", "Surveille les échéances, trie le courrier et prépare des brouillons à relire."],
];
const FASI = [
  ["La discussion", "Nous parlons de votre activité et des endroits où vous perdez du temps. Sans engagement."],
  ["Le projet sur mesure", "Nous décidons ensemble de ce que fera Jarvis et de ce que vous lui demanderez."],
  ["L'installation", "Sur ordinateur et téléphone, relié à vos outils et testé en personne, avec vous."],
  ["Le suivi", "Je vous accompagne dans la durée : corrections, améliorations et nouvelles fonctions."],
];
const DATI = [
  "Aucune action vers l'extérieur sans votre confirmation explicite.",
  "Il travaille sur votre ordinateur, avec des archives de notes qui restent à vous.",
  "Le compte d'intelligence artificielle est à votre nom.",
  "Mots de passe, codes et données de paiement, c'est toujours vous qui les saisissez.",
  "Chaque travail est vérifié avant d'être déclaré terminé.",
];
const LIMITI = [
  "Il n'envoie rien sans votre accord.",
  "Il n'écrit ni ne conserve mots de passe, codes ou données de carte.",
  "Il ne fait aucun achat et ne déplace pas d'argent.",
  "Il ne fournit ni diagnostic, ni posologie, ni conseil médical.",
  "Il ne donne pas d'avis juridiques ou fiscaux.",
  "Il n'utilise pas vos données pour la publicité et ne les vend pas.",
  "Il ne déclare jamais un travail terminé sans l'avoir vérifié.",
  "Il ne promet pas de résultats garantis.",
  "Il ne décide pas à votre place en matière d'embauche, de licenciement ou de collaborateurs.",
  "Il ne se fait pas passer pour une personne.",
];
const FAQ = [
  ["Est-ce aussi adapté aux particuliers ?", "Oui. Jarvis sert aussi bien à ceux qui travaillent seuls qu'aux entreprises, et à ceux qui le veulent pour la vie de tous les jours."],
  ["Combien ça coûte ?", "Chaque projet est sur mesure, il n'y a donc pas de tarif fixe. Après une première discussion sans engagement, vous recevez le devis en privé."],
  ["Faut-il un ordinateur particulier ?", "Il est conçu pour Mac, avec l'application pour iPhone. Pour d'autres systèmes, on en parle au cas par cas."],
  ["Ai-je besoin d'un compte d'IA ?", "Oui : un compte personnel adapté à un usage professionnel, à votre nom."],
  ["Peut-il se tromper ?", "Oui, comme n'importe quel collaborateur. C'est pourquoi les actions importantes attendent votre confirmation et chaque travail est vérifié."],
  ["Agit-il tout seul ?", "Il prépare et rédige des brouillons. Tout ce qui sort vers l'extérieur ne part qu'avec votre accord."],
  ["Dois-je savoir programmer ?", "Non. C'est Manuel qui le conçoit et le configure."],
  ["Puis-je commencer petit ?", "Oui, en partant des besoins les plus urgents."],
  ["Faites-vous aussi des applications et des sites sans Jarvis ?", "Oui, on peut aussi les avoir séparément."],
];
const CHIPS = ["J'ai un restaurant", "Je suis avocat", "Je suis plombier", "Combien ça coûte ?", "Et mes données ?"];
const MESTIERI = {
  "Ristorante": [["Réservations sur WhatsApp", 3], ["Publications de la semaine", 2], ["Courrier et fournisseurs", 2], ["Allergies et rappels pour la cuisine", 1]],
  "Studio legale o professionale": [["Tri du courrier", 3], ["Brouillons à relire", 3], ["Échéances et rappels", 1], ["Devis à partir du tarif", 2]],
  "Idraulico o artigiano": [["Devis en une minute", 2], ["Réponses sur WhatsApp", 3], ["Agenda des interventions", 1.5], ["Documents et factures", 1]],
  "Studio di salute": [["Demandes du soir", 2], ["Rappels aux patients", 2], ["Communications claires", 1.5], ["Courrier en ordre", 1.5]],
  "Altro": [["Courrier en ordre", 3], ["Devis", 2], ["Publications sur les réseaux", 2], ["Réponses sur WhatsApp", 2]],
};

const ui = {
  carico: "Je prépare le film…", attesa: "Chargement de la scène…", orario_t: "Heure réelle, comme sur l'île",
  suono_on: "Son on", suono_off: "Son off", suono_spegni: "Couper le son", suono_accendi: "Activer le son",
  nav_squadra: "L'équipe", nav_servizi: "Ce que nous construisons", nav_scrivi: "Écrire à Jarvis", nav_aria: "Principal", lingua_aria: "Langue",
  per: "Pour qui", serve: "À quoi ça sert", perche: "Pourquoi vous en avez besoin",
  prec: "Scène précédente", succ: "Scène suivante", riprendi: "Reprendre", pausa: "Pause", vaisito: "Aller au site",
  h1a: "Votre travail a une forme. ", h1b: "Donnons forme à Jarvis.", slogan: "Pas un chatbot : un associé qui travaille.",
  hero_p: "Un assistant construit sur votre façon de travailler : il écoute, organise et prépare. Les décisions importantes restent les vôtres.",
  btn_scrivi: "Écrire à Jarvis", btn_squadra: "Découvrir l'équipe", btn_rivedi: "Revoir le film",
  s2_occ: "Un associé qui travaille", s2_h2: "Il écoute. Il se souvient. Il prépare.",
  s2_p: "Jarvis est un assistant sur mesure pour votre activité. Il travaille sur l'ordinateur et sur le téléphone, connaît vos outils et votre façon de faire. Et il n'exécute aucune action importante sans vous demander.",
  s2_li: [["Il vous écoute", "Vous parlez, vous écrivez, et il comprend le contexte."], ["Il se souvient", "Décisions, informations et documents restent dans des archives."], ["Il demande votre oui", "Courrier, achats, réservations : ils ne partent qu'avec votre confirmation."]],
  giorno_occ: "Une journée avec Jarvis", giorno_h2: "Du point du matin au week-end", giorno_nota: "Horaires, noms et chiffres sont un exemple : votre journée, nous la dessinons ensemble.",
  sq_occ: "L'équipe", sq_h2: "Vous ne parlez qu'à un seul",
  sq_pa: "Jarvis est le chef d'équipe : il coordonne les spécialistes et vous rend compte. Les rôles et leur nombre se décident ensemble, selon votre activité. Par exemple : ", sq_pb: "le secrétariat", sq_pc: ".",
  sq_senza_h: "Sans Jarvis", sq_senza_p: "Le téléphone qui sonne, les messages en retard, l'agenda plein de trous.",
  sq_con_h: "Avec Jarvis", sq_con_p: "Les réponses sont prêtes. Vous n'avez qu'à dire oui ou non.",
  sq_nota: "Les départements de la villa. Celui des applications est à bord du bateau. Exemples illustratifs, pas des promesses.",
  sapere_occ: "Ce qu'il sait faire", sapere_h2: "Voix, mémoire, mains sur l'ordinateur",
  serv_occ: "Ce que nous construisons", serv_h2: "Sur mesure, à la main",
  sett_occ: "Exemples par secteur", sett_h2: "Votre métier, à bord",
  proc_occ: "Comment démarrer", proc_h2: "Quatre étapes",
  dati_occ: "Données et contrôle", dati_h2: "La barre reste entre vos mains", dati_h3: "Dix choses que Jarvis ne fera jamais",
  faq_occ: "Questions fréquentes", faq_h2: "Essayez de me piéger",
  chi_occ: "Qui est derrière", chi_h2: "Manuel, à Rome",
  chi_alt1: "Manuel, fondateur de Jarvis su misura, devant la villa", chi_alt2: "Manuel avec une montre de luxe",
  chi_barca: "À bord du bateau · Département Applications",
  chi_p: "Je construis chaque Jarvis à la main, à partir de la journée du client. Je l'installe, je le teste avec vous et je vous accompagne ensuite.",
  chi_nota: "Je ne publie pas de témoignages clients inventés. Pour l'instant il n'y en a aucun : le premier peut être le vôtre.",
  cont_occ: "Contact", cont_h2: "Prenons le temps d'en parler",
  cont_p: "Sans engagement. Racontez-moi ce que vous faites et où vous perdez du temps : le devis, si besoin, arrive en privé.",
  piede1: "Jarvis su misura est un projet de Manuel. ", piede2: "Aucun cookie, aucun traçage. ", priv_link_cap: "Politique de confidentialité",
  piede3: "Le site et l'assistant sont construits avec l'aide de l'intelligence artificielle.",
  chiedi_hi: "Je suis Jarvis. Posez-moi vos questions : ce que je fais, combien ça coûte, ce que deviennent vos données.",
  chiedi_aria: "Demander à Jarvis", chiedi_btn: "Demander à Jarvis", chiedi_chiudi: "Fermer", chiedi_ph: "Écrire à Jarvis…", chiedi_invia: "Envoyer",
  mic_aria: "Parler à Jarvis", mic_ascolto: "Je vous écoute…", mic_no: "Je ne peux pas utiliser le micro. Vérifiez l'autorisation du navigateur ou écrivez-moi ci-dessous.", mic_nulla: "Je n'ai rien entendu. Réessayez ou écrivez-moi.", mic_nota: "Votre navigateur reconnaît la voix : ce site ne l'enregistre ni ne la conserve.", ascolta_aria: "Écouter la réponse",
  piano_t: "Votre Plan Jarvis", piano_nota: "Valeurs d'exemple : remplacez-les par les vôtres. Le calcul est ci-dessous, tout se passe dans votre navigateur.",
  piano_mestiere: "Votre métier", hsett: "h/sem.", piano_quota: "Quelle part nous pouvons déléguer",
  calcolo_a: (tot, q) => `${tot} heures par semaine × ${q} % = `, calcolo_b: (r) => `${r} heures par semaine`, calcolo_c: (m) => `, soit environ ${m} heures par mois.`,
  piano_usa: "Mettre ce plan dans le message",
  pianoMsg: (m, voci, q, r) => `Plan Jarvis (${m}) : ${voci}. Part déléguable ${q} % : environ ${r} heures par semaine.`,
  f_nome: "Prénom", f_cognome: "Nom", f_email: "E-mail", f_whatsapp: "WhatsApp (facultatif)", f_msg: "Racontez-moi votre travail, où vous perdez du temps",
  consenso_a: "J'accepte d'être recontacté pour cette demande, comme expliqué dans la ", priv_link: "politique de confidentialité", consenso_b: ".",
  invio: "Envoi…", manda: "Écrire à Jarvis", chiudi_piano: "Fermer le plan", apri_piano: "Calculer votre Plan Jarvis", preferisci: "Vous préférez l'e-mail ? ",
  err_invio: (e) => "Le message n'est pas parti. Réessayez ou écrivez à " + e,
  ricevuto_t: "Bien reçu.", ricevuto: (n) => `Merci, ${n}. Manuel vous répond par e-mail, en général sous un jour ouvré. Sans engagement.`,
  app_t: "Une application différente pour chaque activité. Écrivez la vôtre et regardez-la naître.", app_ph: "Ex. j'ai une boutique, je suis coiffeuse…", app_aria: "Votre activité", app_btn: "Construisez-la",
  app_ok: "Application prête à être essayée avec vous.", app_disegna: (n) => `Jarvis dessine l'écran ${n}…`,
  app_nota: "Exemple illustratif : la vraie application, je la construis avec vous, sur mesure pour votre activité.",
  demo_occ: "Regardez-le travailler", demo_t: "Écrivez votre métier : vous vous détendez, Jarvis se met au travail.", demo_ph: "Ex. j'ai un restaurant, je suis plombier…", demo_aria: "Votre métier", demo_btn: "Montrez-moi",
  fatto: "Fait", lavorando: "Je travaille dessus…", circa: (h) => `environ ${h} h par semaine`,
  demo_nota: "Exemple illustratif : les temps réels dépendent de votre activité. Les décisions importantes restent toujours les vôtres.",
  voglio: (s) => "Je veux " + s.toLowerCase(),
  lavoro_aria: "Jarvis au travail", lavoro_occ: "Jarvis au travail, en ce moment", lavoro_nota: "Exemple illustratif. Les décisions importantes restent à vous : vous approuvez, Jarvis prépare.",
};

const film = {
  1: ["Votre Jarvis", "Dirigeants, professionnels, artisans, commerçants.", "Un assistant construit sur votre journée : il écoute, se souvient, prépare.", "Votre temps vaut plus que tout ce qu'on peut déléguer."],
  2: ["Sites web sur mesure", "Ceux qui veulent être trouvés et recevoir des demandes.", "Un site soigné avec formulaires, réservations et réponses déjà prêtes.", "Le site travaille même quand vous n'êtes pas là."],
  3: ["Automatisations et programmes", "Ceux qui répètent chaque jour les mêmes gestes.", "Je relie courrier, tableurs, agenda et outils de gestion : les étapes s'enchaînent toutes seules.", "Moins de copier-coller, moins d'erreurs, plus d'heures libres."],
  4: ["Manuel, le fondateur", "Ceux qui veulent une vraie personne derrière la technologie.", "Je construis chaque Jarvis à la main, je pars de votre journée et je le teste avec vous.", "Je vous suis ensuite : vous ne restez pas seul avec un outil."],
  14: ["Le temps que je vous rends", "Quiconque travaille trop d'heures.", "Courrier, devis, agenda et messages passent à Jarvis.", "Chaque semaine, vous retrouvez des heures pour ce qui compte."],
  5: ["Voix et mémoire", "Ceux qui parlent plus qu'ils n'écrivent et oublient où ils ont rangé les choses.", "Vous lui parlez et il comprend ; il se souvient des décisions, des documents et des promesses faites.", "Vous n'avez rien à répéter deux fois."],
  9: ["Réservations sur WhatsApp", "Restaurants, bars, pizzerias et tous ceux qui vivent des réservations.", "Jarvis répond sur WhatsApp, vérifie les tables et confirme.", "Celui qui cuisine ne peut pas surveiller le téléphone : chaque message perdu est un client perdu."],
  10: ["Courrier et devis en une minute", "Cabinets, agences, artisans avec beaucoup de courrier et de devis.", "Il trie le courrier par importance et prépare le devis à partir de votre tarif.", "Le temps retiré à la paperasse va à vos clients."],
  11: ["Agenda et rappels", "Quiconque a l'agenda plein.", "Il tient rendez-vous, échéances et rappels, et prépare la journée de demain.", "Moins de choses à retenir : le soir, vous décrochez vraiment."],
  12: ["Échéances et brouillons à relire", "Cabinets professionnels, consultants, petites entreprises.", "Il retient les échéances et prépare les brouillons de documents.", "Une échéance oubliée coûte plus cher que n'importe quel outil."],
  15: ["Manuel et Jarvis au travail", "Ceux qui travaillent sur ordinateur et veulent une vraie aide.", "Pendant que vous écrivez, Jarvis prépare documents, brouillons et devis sur votre écran.", "On travaille à deux : vous guidez, il fait le travail répétitif."],
  16: ["On conçoit ensemble", "Ceux qui ont des idées et des projets mais peu de temps pour les mettre en ordre.", "Manuel dessine sur la tablette pendant que Jarvis met en ordre notes, plans et devis.", "Moins de temps sur la paperasse, plus de temps pour les idées."],
  6: ["Jarvis travaille, vous vous détendez", "", "", ""],
  7: ["Contenus vidéo et réseaux", "Ceux qui veulent être vus sans passer leurs soirées sur les réseaux.", "Il prépare publications, textes et vidéos et les programme : c'est vous qui approuvez.", "Une présence régulière, sans effort."],
  13: ["La fabrique d'applications sur mesure", "Toute activité, sans exception : restaurant, boutique, cabinet, chantier, clinique.", "Je construis une application différente pour chaque demande, à partir de votre travail.", "Une application faite pour vous vaut plus qu'une application générique."],
  8: ["Jarvis ne dort jamais", "Ceux qui veulent se lancer.", "Racontez-moi votre activité, sans engagement.", "Le devis, si besoin, arrive en privé."],
};

const mestNomi = { "Ristorante": "Restaurant", "Studio legale o professionale": "Cabinet juridique ou professionnel", "Idraulico o artigiano": "Plombier ou artisan", "Studio di salute": "Cabinet de santé", "Altro": "Autre" };
const APP_TIPI = {
  "Ristorante": ["Menu et plats du jour", "Réserver une table", "Commander à emporter", "Offres pour les clients"],
  "Studio legale o professionale": ["Demander un rendez-vous", "Espace documents privé", "Échéances et rappels", "Parler au cabinet"],
  "Idraulico o artigiano": ["Demander un devis", "Réserver une intervention", "Photo du problème", "Historique des travaux"],
  "Studio di salute": ["Prendre rendez-vous", "Rappels de rendez-vous", "Informations claires", "Écrire au cabinet"],
  "Altro": ["Catalogue ou services", "Réservations", "Messages avec les clients", "Nouveautés et offres"],
};
const DETTAGLI = [
  ["Courrier trié et brouillons de réponse", "Devis à partir de votre tarif en une minute", "Agenda, rappels et comparaison de prix", "Voix et téléphone : il travaille aussi hors du bureau"],
  ["Réservations et rendez-vous pour vos clients", "Applications internes pour commandes, plannings ou stocks", "Version web ou mobile", "Construite sur votre façon de travailler"],
  ["Pages de présentation élégantes", "Sites animés pour un produit", "Formulaires de contact qui arrivent chez vous", "Comme cette villa : un site dont on se souvient"],
  ["Documents générés à partir de quelques données", "Courrier et réservations triés", "Outils de gestion légers", "Moins de répétitions, plus de temps"],
  ["Vidéos verticales et publications cohérentes", "Calendrier des contenus", "Vous approuvez avant chaque publication"],
];
const BATTUTE = ["Jarvis, où en est-on avec le travail ?", "Factures prêtes, agenda remis en ordre, trois rendez-vous confirmés.", "Le travail est terminé. Vous pouvez vous détendre.", "Parfait. Le reste, c'est vous."];
const LAVORI = [
  ["Factures", "Facture n° 128 préparée pour un client", "prête à envoyer"],
  ["Agenda", "3 rendez-vous réorganisés sans chevauchement", "fait"],
  ["Rendez-vous", "Réservation de jeudi à 15 h confirmée", "confirmée"],
  ["Boutique en ligne", "4 commandes préparées, stocks mis à jour", "mis à jour"],
  ["Réseaux sociaux", "Publication de la semaine rédigée, en attente de votre accord", "à approuver"],
  ["Courrier", "12 e-mails triés, 2 réponses en brouillon", "en ordre"],
  ["Devis", "Devis à partir du tarif prêt en une minute", "prêt"],
  ["WhatsApp", "5 clients ont reçu une réponse", "répondu"],
];
const risp = {
  costo: FAQ[1][1],
  dati: "Vos données restent à vous : Jarvis travaille sur votre ordinateur, le compte d'IA est à votre nom, mots de passe et données de paiement, c'est toujours vous qui les saisissez. " + DATI[0],
  ristor: SETTORI[1][2] + " Tout ce qui est important ne part qu'avec votre oui.",
  legale: SETTORI[2][2] + " Les avis juridiques ou fiscaux, non : ils restent les vôtres.",
  artig: "Pour ceux qui travaillent sur le terrain : devis à partir de votre tarif en une minute, réponses WhatsApp prêtes dans votre style, agenda des interventions, documents et factures retrouvés à la voix. Vous approuvez, Jarvis prépare.",
  salute: SETTORI[0][2] + " Il ne donne jamais de diagnostic ni de conseil médical.",
  mac: FAQ[2][1], account: FAQ[3][1], sbagl: FAQ[4][1], solo: FAQ[5][1], prog: FAQ[6][1], piccolo: FAQ[7][1],
  sito: FAQ[8][1] + " Jetez un œil à « Ce que nous construisons ».",
  chi: "Je suis Jarvis : un assistant construit sur la façon de travailler de celui qui l'utilise. J'écoute, j'organise et je prépare. Les décisions importantes restent à vous.",
  def: "Pour cela, mieux vaut parler à Manuel, qui construit chaque Jarvis à la main. Écrivez-lui via le formulaire ci-dessous : sans engagement.",
};
const priv = {
  title: "Politique de confidentialité | Jarvis su misura", desc: "Comment Jarvis su misura traite les données que vous envoyez par le formulaire de contact.",
  h1: "Politique de confidentialité",
  s: [
    ["Responsable", "Manuel, titulaire du projet Jarvis su misura. Contact : "],
    ["Quelles données", "Uniquement celles que vous saisissez dans le formulaire de contact : prénom, nom, e-mail, le texte de votre demande et, si vous le souhaitez, votre numéro WhatsApp."],
    ["Pourquoi", "Pour répondre à votre demande. Aucune publicité, aucune newsletter, aucune cession à des tiers."],
    ["Base juridique", "Votre consentement et la demande précontractuelle (art. 6, par. 1, points a et b, RGPD)."],
    ["Où et combien de temps", "Les données sont enregistrées dans une base de données protégée du site, hébergée sur une infrastructure cloud. Je les conserve le temps nécessaire pour vous répondre et au maximum 12 mois après le dernier contact. Pour limiter les abus du formulaire, je conserve pendant une heure un identifiant anonyme et irréversible de la connexion."],
    ["Cookies et traçage", "Le site n'utilise ni cookies ni outils de traçage."],
    ["Voix et micro", "Si vous utilisez le micro dans « Demander à Jarvis », votre navigateur transforme la voix en texte et peut envoyer l'audio à son fournisseur (par exemple Google ou Apple) selon ses propres règles. Ce site ne reçoit, n'enregistre ni ne conserve votre voix : il utilise le texte reconnu, sur votre appareil, uniquement pour choisir une réponse."],
    ["Vos droits", "Vous pouvez demander l'accès, la rectification, l'effacement, la limitation et la portabilité, vous opposer au traitement et retirer votre consentement en écrivant à "],
  ],
  diritti_fine: ". Vous avez le droit d'introduire une réclamation auprès de l'autorité italienne de protection des données (Garante per la protezione dei dati personali).",
  back: "← Retour à la villa",
};

export default {
  code: "fr", loc: "fr-FR", dec: ",", nome: "Français",
  ui, film, mestNomi, APP_TIPI, DETTAGLI, BATTUTE, LAVORI, risp, priv,
  appChips: [["Ristorante", "Restaurant"], ["Studio legale o professionale", "Cabinet professionnel"], ["Idraulico o artigiano", "Artisan"], ["Studio di salute", "Cabinet de santé"]],
  demoChips: [["Ristorante", "Restaurant"], ["Studio legale o professionale", "Cabinet"], ["Idraulico o artigiano", "Plombier"]],
  reparti: ["Secrétariat", "Site et pages", "Automatisations", "Contenus"],
  fase: { Mattina: "Matin", Giorno: "Jour", Tramonto: "Coucher du soleil", Notte: "Nuit" },
  GIORNATA, SAPERE, SERVIZI, SETTORI, FASI, DATI, LIMITI, FAQ, CHIPS, MESTIERI,
};
