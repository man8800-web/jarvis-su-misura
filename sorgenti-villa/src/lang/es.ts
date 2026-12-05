// @ts-nocheck
const GIORNATA = [
  ["07:30", "El resumen de la mañana", "Citas, recordatorios, correos importantes y el tiempo, de un vistazo."],
  ["08:30", "El correo en orden", "Correos clasificados, resumidos y con borradores de respuesta. El envío sigue siendo tuyo."],
  ["10:00", "Un presupuesto en un minuto", "Un documento generado desde tu lista de precios, listo para revisar."],
  ["12:00", "Las publicaciones de la semana, listas", "Publicaciones para redes sociales programadas tras tu aprobación."],
  ["13:00", "Respuestas en WhatsApp", "Jarvis propone una respuesta a tu estilo. Tú la apruebas o no."],
  ["16:00", "Precios comparados", "Modelos y tiendas frente a frente. La compra la confirmas siempre tú."],
  ["18:30", "Documentos y facturas", "Un documento encontrado y abierto con una petición de voz."],
  ["19:30", "Compra y recordatorios", "Listas y recordatorios gestionados por voz."],
  ["21:00", "Fin de semana organizado", "Trenes y hoteles comparados. La reserva solo sale con tu sí."],
];
const SAPERE = [
  ["Voz", "Hablas en italiano: añades a la lista de la compra, recuerdas una cita."],
  ["Memoria que permanece", "Guarda decisiones, información y documentos en un archivo, así no tienes que repetir las cosas."],
  ["Manos en el ordenador", "Abre aplicaciones, prepara correos y documentos, compara precios, programa publicaciones. Siempre se detiene antes de enviar o comprar."],
  ["Teléfono", "La app para iPhone lleva a Jarvis fuera de la oficina: voz, avisos, confirmaciones y mensajes listos."],
  ["Panel de control", "Un panel en el ordenador muestra qué está haciendo, qué ha terminado y qué espera una decisión tuya."],
];
const SERVIZI = [
  ["Tu Jarvis", "Un asistente que conoce tu negocio: correo clasificado, borradores de respuesta, presupuestos desde tu lista de precios, agenda, recordatorios y comparación de precios."],
  ["Apps a medida", "Reservas y citas para tus clientes, apps internas para pedidos, turnos o almacén, en versión web o móvil."],
  ["Sitios web a medida", "Páginas de presentación, sitios animados para un producto y formularios de contacto que llegan directamente a ti."],
  ["Automatizaciones y programas", "Presupuestos y documentos generados a partir de pocos datos, correo y reservas clasificados automáticamente, herramientas de gestión ligeras."],
  ["Contenidos de vídeo y redes", "Vídeos verticales y publicaciones coherentes en el tiempo, con tu aprobación antes de cada publicación."],
];
const SETTORI = [
  ["Salud", "Consultas de osteopatía y fisioterapia", "Gestiona las solicitudes también por la noche, los recordatorios y las comunicaciones a los pacientes, con palabras claras."],
  ["Restauración", "Restaurantes y tabernas", "Gestiona las reservas por WhatsApp, propone iniciativas para los días flojos y anota las alergias para la cocina."],
  ["Profesiones", "Despachos jurídicos y profesionales", "Vigila los plazos, clasifica el correo y prepara borradores para revisar."],
];
const FASI = [
  ["La charla", "Hablamos de tu negocio y de dónde pierdes tiempo. Sin compromiso."],
  ["El proyecto a medida", "Decidimos juntos qué hará Jarvis y qué le pedirás."],
  ["La instalación", "En ordenador y teléfono, conectado a tus herramientas y probado en persona, contigo."],
  ["La asistencia", "Te acompaño en el tiempo: correcciones, mejoras y nuevas funciones."],
];
const DATI = [
  "Ninguna acción hacia el exterior sin tu confirmación explícita.",
  "Trabaja en tu ordenador, con un archivo de notas que sigue siendo tuyo.",
  "La cuenta de inteligencia artificial está a tu nombre.",
  "Contraseñas, códigos y datos de pago los introduces siempre tú.",
  "Cada trabajo se verifica antes de darlo por terminado.",
];
const LIMITI = [
  "No envía nada sin tu consentimiento.",
  "No escribe ni guarda contraseñas, códigos ni datos de tarjetas.",
  "No hace compras ni mueve dinero.",
  "No da diagnósticos, dosis ni consejos médicos.",
  "No da opiniones legales ni fiscales.",
  "No usa tus datos para publicidad y no los vende.",
  "No da un trabajo por terminado sin haberlo verificado.",
  "No promete resultados garantizados.",
  "No decide por ti sobre contrataciones, despidos o colaboradores.",
  "No se hace pasar por una persona.",
];
const FAQ = [
  ["¿Sirve también para particulares?", "Sí. Jarvis sirve tanto a quien trabaja solo como a las empresas, y a quien lo quiere para el día a día."],
  ["¿Cuánto cuesta?", "Cada proyecto es a medida, así que no hay tarifa fija. Tras una primera charla sin compromiso recibes el presupuesto en privado."],
  ["¿Necesito un ordenador concreto?", "Nace para Mac, con la app para iPhone. Para otros sistemas se habla caso por caso."],
  ["¿Necesito una cuenta de IA?", "Sí: una cuenta personal adecuada para uso profesional, a tu nombre."],
  ["¿Puede equivocarse?", "Sí, como cualquier colaborador. Por eso las acciones importantes esperan tu confirmación y cada trabajo se verifica."],
  ["¿Actúa por su cuenta?", "Prepara y escribe borradores. Todo lo que sale hacia el exterior solo sale con tu visto bueno."],
  ["¿Tengo que saber programar?", "No. Lo diseña y lo configura Manuel."],
  ["¿Puedo empezar en pequeño?", "Sí, empezando por las necesidades más urgentes."],
  ["¿Hacéis también apps y sitios sin Jarvis?", "Sí, también se pueden contratar por separado."],
];
const CHIPS = ["Tengo un restaurante", "Soy abogado", "Soy fontanero", "¿Cuánto cuesta?", "¿Y mis datos?"];
const MESTIERI = {
  "Ristorante": [["Reservas por WhatsApp", 3], ["Publicaciones de la semana", 2], ["Correo y proveedores", 2], ["Alergias y recordatorios para la cocina", 1]],
  "Studio legale o professionale": [["Clasificación del correo", 3], ["Borradores para revisar", 3], ["Plazos y recordatorios", 1], ["Presupuestos desde la lista de precios", 2]],
  "Idraulico o artigiano": [["Presupuestos en un minuto", 2], ["Respuestas en WhatsApp", 3], ["Agenda de intervenciones", 1.5], ["Documentos y facturas", 1]],
  "Studio di salute": [["Solicitudes por la noche", 2], ["Recordatorios a los pacientes", 2], ["Comunicaciones claras", 1.5], ["Correo en orden", 1.5]],
  "Altro": [["Correo en orden", 3], ["Presupuestos", 2], ["Publicaciones en redes", 2], ["Respuestas en WhatsApp", 2]],
};

const ui = {
  carico: "Preparo la película…", attesa: "Cargando la escena…", orario_t: "Hora real, como en la isla",
  suono_on: "Sonido on", suono_off: "Sonido off", suono_spegni: "Apagar el sonido", suono_accendi: "Encender el sonido",
  nav_squadra: "El equipo", nav_servizi: "Qué construimos", nav_scrivi: "Escribe a Jarvis", nav_aria: "Principal", lingua_aria: "Idioma",
  per: "Para quién es", serve: "Para qué sirve", perche: "Por qué lo necesitas",
  prec: "Escena anterior", succ: "Escena siguiente", riprendi: "Reanudar", pausa: "Pausa", vaisito: "Ir al sitio",
  h1a: "Tu trabajo tiene una forma. ", h1b: "Démosle forma a Jarvis.", slogan: "No un chatbot: un socio que trabaja.",
  hero_p: "Un asistente construido sobre tu forma de trabajar: escucha, organiza y prepara. Las decisiones importantes siguen siendo tuyas.",
  btn_scrivi: "Escribe a Jarvis", btn_squadra: "Conoce al equipo", btn_rivedi: "Ver la película otra vez",
  s2_occ: "Un socio que trabaja", s2_h2: "Escucha. Recuerda. Prepara.",
  s2_p: "Jarvis es un asistente a medida para tu actividad. Trabaja en el ordenador y en el teléfono, conoce tus herramientas y tu forma de hacer las cosas. Y no ejecuta acciones importantes sin preguntarte.",
  s2_li: [["Te escucha", "Hablas, escribes, y él entiende el contexto."], ["Recuerda", "Decisiones, información y documentos quedan en un archivo."], ["Pide tu sí", "Correo, compras, reservas: solo salen con tu confirmación."]],
  giorno_occ: "Un día con Jarvis", giorno_h2: "Del resumen de la mañana al fin de semana", giorno_nota: "Horarios, nombres y números son un ejemplo: tu jornada la diseñamos juntos.",
  sq_occ: "El equipo", sq_h2: "Tú hablas con uno solo",
  sq_pa: "Jarvis es el jefe de equipo: coordina a los especialistas y te informa a ti. Los roles y el número se deciden juntos, según tu actividad. Por ejemplo: ", sq_pb: "la secretaría", sq_pc: ".",
  sq_senza_h: "Sin Jarvis", sq_senza_p: "El teléfono que suena, los mensajes atrasados, la agenda con huecos.",
  sq_con_h: "Con Jarvis", sq_con_p: "Las respuestas están listas. Tú solo tienes que decir sí o no.",
  sq_nota: "Los departamentos de la villa. El de las apps está a bordo del barco. Ejemplos ilustrativos, no promesas.",
  sapere_occ: "Qué sabe hacer", sapere_h2: "Voz, memoria, manos en el ordenador",
  serv_occ: "Qué construimos", serv_h2: "A medida, a mano",
  sett_occ: "Ejemplos por sector", sett_h2: "Tu oficio, a bordo",
  proc_occ: "Cómo empezar", proc_h2: "Cuatro etapas",
  dati_occ: "Datos y control", dati_h2: "El timón sigue en tus manos", dati_h3: "Diez cosas que Jarvis nunca hará",
  faq_occ: "Preguntas frecuentes", faq_h2: "Intenta pillarme",
  chi_occ: "Quién hay detrás", chi_h2: "Manuel, en Roma",
  chi_alt1: "Manuel, titular de Jarvis su misura, delante de la villa", chi_alt2: "Manuel con un reloj de lujo",
  chi_barca: "A bordo del barco · Departamento de Aplicaciones",
  chi_p: "Construyo cada Jarvis a mano, a partir de la jornada del cliente. Lo instalo, lo pruebo contigo y te acompaño después.",
  chi_nota: "No publico historias de clientes inventadas. Por ahora aquí no hay ninguna: la primera puede ser la tuya.",
  cont_occ: "Contacto", cont_h2: "Charlemos un rato",
  cont_p: "Sin compromiso. Cuéntame a qué te dedicas y dónde pierdes tiempo: el presupuesto, si hace falta, llega en privado.",
  piede1: "Jarvis su misura es un proyecto de Manuel. ", piede2: "Sin cookies, sin rastreo. ", priv_link_cap: "Política de privacidad",
  piede3: "El sitio y el asistente están construidos con el apoyo de la inteligencia artificial.",
  chiedi_hi: "Soy Jarvis. Pregúntame lo que quieras: qué hago, cuánto cuesta, qué pasa con tus datos.",
  chiedi_aria: "Pregunta a Jarvis", chiedi_btn: "Pregunta a Jarvis", chiedi_chiudi: "Cerrar", chiedi_ph: "Escribe a Jarvis…", chiedi_invia: "Enviar",
  mic_aria: "Habla con Jarvis", mic_ascolto: "Te escucho…", mic_no: "No puedo usar el micrófono. Revisa el permiso del navegador o escríbeme abajo.", mic_nulla: "No he oído nada. Inténtalo de nuevo o escríbeme.", mic_nota: "Tu navegador reconoce la voz: este sitio no la graba ni la guarda.", ascolta_aria: "Escuchar la respuesta",
  piano_t: "Tu Plan Jarvis", piano_nota: "Valores de ejemplo: cámbialos por los tuyos. El cálculo está aquí abajo, todo en tu navegador.",
  piano_mestiere: "Tu oficio", hsett: "h/sem.", piano_quota: "Qué parte podemos delegar",
  calcolo_a: (tot, q) => `${tot} horas a la semana × ${q}% = `, calcolo_b: (r) => `${r} horas a la semana`, calcolo_c: (m) => `, unas ${m} horas al mes.`,
  piano_usa: "Poner este plan en el mensaje",
  pianoMsg: (m, voci, q, r) => `Plan Jarvis (${m}): ${voci}. Parte delegable ${q}%: unas ${r} horas a la semana.`,
  f_nome: "Nombre", f_cognome: "Apellidos", f_email: "Correo electrónico", f_whatsapp: "WhatsApp (opcional)", f_msg: "Cuéntame tu trabajo, dónde pierdes tiempo",
  consenso_a: "Acepto que se me contacte por esta solicitud, como se explica en la ", priv_link: "política de privacidad", consenso_b: ".",
  invio: "Enviando…", manda: "Escribe a Jarvis", chiudi_piano: "Cerrar el plan", apri_piano: "Calcula tu Plan Jarvis", preferisci: "¿Prefieres el correo? ",
  err_invio: (e) => "No se ha enviado. Inténtalo de nuevo o escribe a " + e,
  ricevuto_t: "Recibido.", ricevuto: (n) => `Gracias, ${n}. Manuel te responde por correo, normalmente en un día laborable. Sin compromiso.`,
  app_t: "Una app distinta para cada negocio. Escribe el tuyo y míralo nacer.", app_ph: "Ej. tengo una tienda, soy peluquera…", app_aria: "Tu negocio", app_btn: "Constrúyela",
  app_ok: "App lista para probar contigo.", app_disegna: (n) => `Jarvis dibuja la pantalla ${n}…`,
  app_nota: "Ejemplo ilustrativo: la app de verdad la construyo contigo, a medida de tu negocio.",
  demo_occ: "Míralo trabajar", demo_t: "Escribe tu oficio: tú te relajas, Jarvis se pone a trabajar.", demo_ph: "Ej. tengo un restaurante, soy fontanero…", demo_aria: "Tu oficio", demo_btn: "Muéstrame",
  fatto: "Hecho", lavorando: "Trabajando…", circa: (h) => `unas ${h} h a la semana`,
  demo_nota: "Ejemplo ilustrativo: los tiempos reales dependen de tu negocio. Las decisiones importantes siguen siendo siempre tuyas.",
  voglio: (s) => "Quiero " + s.toLowerCase(),
  lavoro_aria: "Jarvis trabajando", lavoro_occ: "Jarvis trabajando, ahora mismo", lavoro_nota: "Ejemplo ilustrativo. Las decisiones importantes son tuyas: tú apruebas, Jarvis prepara.",
};

const film = {
  1: ["Tu Jarvis", "Titulares, profesionales, artesanos, comerciantes.", "Un asistente construido sobre tu jornada: escucha, recuerda, prepara.", "Tu tiempo vale más que todo lo que se puede delegar."],
  2: ["Sitios web a medida", "Quien quiere que lo encuentren y recibir solicitudes.", "Un sitio cuidado con formularios, reservas y respuestas ya preparadas.", "El sitio trabaja también cuando tú no estás."],
  3: ["Automatizaciones y programas", "Quien repite cada día los mismos pasos.", "Conecto correo, hojas de cálculo, calendario y programas de gestión: los pasos se hacen solos.", "Menos copiar y pegar, menos errores, más horas libres."],
  4: ["Manuel, el titular", "Quien quiere una persona real detrás de la tecnología.", "Construyo cada Jarvis a mano, parto de tu jornada y lo pruebo contigo.", "Te acompaño también después: no te quedas solo con una herramienta."],
  14: ["El tiempo que te devuelvo", "Cualquiera que trabaje demasiadas horas.", "Correo, presupuestos, agenda y mensajes pasan a Jarvis.", "Cada semana recuperas horas para lo que importa."],
  5: ["Voz y memoria", "Quien habla más que escribe y olvida dónde ha puesto las cosas.", "Le hablas y entiende; recuerda decisiones, documentos y promesas hechas.", "No tienes que repetir nada dos veces."],
  9: ["Reservas por WhatsApp", "Restaurantes, bares, pizzerías y quien vive de las reservas.", "Jarvis responde por WhatsApp, controla las mesas y confirma.", "Quien cocina no puede mirar el teléfono: cada mensaje perdido es un cliente perdido."],
  10: ["Correo y presupuestos en un minuto", "Despachos, agencias y artesanos con mucho correo y presupuestos.", "Clasifica el correo por importancia y prepara el presupuesto desde tu lista de precios.", "El tiempo que se quita al papeleo va a los clientes."],
  11: ["Agenda y recordatorios", "Cualquiera con la agenda llena.", "Lleva citas, plazos y recordatorios, y prepara la jornada de mañana.", "Menos cosas que recordar: por la noche desconectas de verdad."],
  12: ["Plazos y borradores para revisar", "Despachos profesionales, consultores, pequeñas empresas.", "Recuerda los plazos y prepara los borradores de los documentos.", "Un plazo olvidado cuesta más que cualquier herramienta."],
  15: ["Manuel y Jarvis trabajando", "Quien trabaja con el ordenador y quiere una ayuda de verdad.", "Mientras escribes, Jarvis prepara documentos, borradores y presupuestos en tu pantalla.", "Se trabaja en pareja: tú guías, él hace el trabajo repetitivo."],
  16: ["Proyectando juntos", "Quien tiene ideas y proyectos pero poco tiempo para ordenarlos.", "Manuel dibuja en la tableta mientras Jarvis ordena notas, planes y presupuestos.", "Menos tiempo en papeleo, más tiempo para las ideas."],
  6: ["Jarvis trabaja, tú te relajas", "", "", ""],
  7: ["Contenidos de vídeo y redes", "Quien quiere dejarse ver sin pasar las tardes en las redes.", "Prepara publicaciones, textos y vídeos y los programa: tú los apruebas.", "Presencia constante, sin esfuerzo."],
  13: ["La fábrica de apps a medida", "Todo tipo de negocio, sin exclusiones: restaurante, tienda, despacho, obra, consulta.", "Construyo una app distinta para cada petición, partiendo de tu trabajo.", "Una app hecha a tu medida vale más que una genérica."],
  8: ["Jarvis no duerme", "Quien quiere empezar.", "Me cuentas tu negocio, sin compromiso.", "El presupuesto, si hace falta, llega en privado."],
};

const mestNomi = { "Ristorante": "Restaurante", "Studio legale o professionale": "Despacho jurídico o profesional", "Idraulico o artigiano": "Fontanero o artesano", "Studio di salute": "Consulta de salud", "Altro": "Otro" };
const APP_TIPI = {
  "Ristorante": ["Menú y platos del día", "Reserva una mesa", "Pide para llevar", "Ofertas para los clientes"],
  "Studio legale o professionale": ["Solicita una cita", "Área de documentos privada", "Plazos y recordatorios", "Habla con el despacho"],
  "Idraulico o artigiano": ["Pide un presupuesto", "Reserva una intervención", "Foto del problema", "Historial de trabajos"],
  "Studio di salute": ["Reserva una visita", "Recordatorios de citas", "Información clara", "Escribe a la consulta"],
  "Altro": ["Catálogo o servicios", "Reservas", "Mensajes con los clientes", "Novedades y ofertas"],
};
const DETTAGLI = [
  ["Correo clasificado y borradores de respuesta", "Presupuestos desde tu lista de precios en un minuto", "Agenda, recordatorios y comparación de precios", "Voz y teléfono: trabaja también fuera de la oficina"],
  ["Reservas y citas para tus clientes", "Apps internas para pedidos, turnos o almacén", "Versión web o móvil", "Construida sobre tu forma de trabajar"],
  ["Páginas de presentación elegantes", "Sitios animados para un producto", "Formularios de contacto que llegan a ti", "Como esta villa: un sitio que se recuerda"],
  ["Documentos generados a partir de pocos datos", "Correo y reservas clasificados", "Herramientas de gestión ligeras", "Menos repetición, más tiempo"],
  ["Vídeos verticales y publicaciones coherentes", "Calendario de contenidos", "Tú apruebas antes de cada publicación"],
];
const BATTUTE = ["Jarvis, ¿cómo vamos con el trabajo?", "Facturas listas, agenda ordenada, tres citas confirmadas.", "El trabajo está terminado. Puedes relajarte.", "Perfecto. Lo demás lo haces tú."];
const LAVORI = [
  ["Facturas", "Factura n.º 128 preparada para un cliente", "lista para enviar"],
  ["Agenda", "3 citas reordenadas sin solapamientos", "hecho"],
  ["Citas", "Reserva del jueves a las 15:00 confirmada", "confirmada"],
  ["Tienda online", "4 pedidos preparados, existencias actualizadas", "actualizado"],
  ["Redes sociales", "Publicación de la semana escrita, a la espera de tu visto bueno", "por aprobar"],
  ["Correo", "12 correos clasificados, 2 respuestas en borrador", "en orden"],
  ["Presupuestos", "Presupuesto desde la lista de precios listo en un minuto", "listo"],
  ["WhatsApp", "5 clientes han recibido respuesta", "respondido"],
];
const risp = {
  costo: FAQ[1][1],
  dati: "Tus datos siguen siendo tuyos: Jarvis trabaja en tu ordenador, la cuenta de IA está a tu nombre, y las contraseñas y los datos de pago los introduces siempre tú. " + DATI[0],
  ristor: SETTORI[1][2] + " Todo lo importante solo sale con tu sí.",
  legale: SETTORI[2][2] + " Opiniones legales o fiscales no: esas siguen siendo tuyas.",
  artig: "Para quien trabaja sobre el terreno: presupuestos desde tu lista de precios en un minuto, respuestas listas en WhatsApp a tu estilo, agenda de intervenciones, documentos y facturas encontrados por voz. Tú apruebas, Jarvis prepara.",
  salute: SETTORI[0][2] + " Diagnósticos y consejos médicos nunca los da.",
  mac: FAQ[2][1], account: FAQ[3][1], sbagl: FAQ[4][1], solo: FAQ[5][1], prog: FAQ[6][1], piccolo: FAQ[7][1],
  sito: FAQ[8][1] + " Echa un vistazo a «Qué construimos».",
  chi: "Soy Jarvis: un asistente construido sobre la forma de trabajar de quien lo usa. Escucho, organizo y preparo. Las decisiones importantes son tuyas.",
  def: "Sobre esto es mejor hablar con Manuel, que construye cada Jarvis a mano. Escríbele desde el formulario de abajo: sin compromiso.",
};
const priv = {
  title: "Política de privacidad | Jarvis su misura", desc: "Cómo trata Jarvis su misura los datos que envías desde el formulario de contacto.",
  h1: "Política de privacidad",
  s: [
    ["Responsable", "Manuel, titular del proyecto Jarvis su misura. Contacto: "],
    ["Qué datos", "Solo los que introduces en el formulario de contacto: nombre, apellidos, correo electrónico, el texto de tu solicitud y, si quieres, el número de WhatsApp."],
    ["Para qué", "Para responder a tu solicitud. Sin publicidad, sin boletines, sin cesión a terceros."],
    ["Base jurídica", "Tu consentimiento y la solicitud precontractual (art. 6, apdo. 1, letras a y b, RGPD)."],
    ["Dónde y por cuánto tiempo", "Los datos se guardan en una base de datos protegida del sitio, alojada en infraestructura en la nube. Los conservo el tiempo necesario para responderte y como máximo 12 meses desde el último contacto. Para limitar los abusos del formulario conservo, durante una hora, una sigla anónima e irreversible de la conexión."],
    ["Cookies y rastreo", "El sitio no usa cookies ni herramientas de rastreo."],
    ["Voz y micrófono", "Si usas el micrófono en «Pregunta a Jarvis», tu navegador convierte la voz en texto y puede enviar el audio a su proveedor (por ejemplo Google o Apple) según sus propias normas. Este sitio no recibe, no graba ni guarda tu voz: usa el texto reconocido, en tu dispositivo, solo para elegir una respuesta."],
    ["Tus derechos", "Puedes solicitar acceso, rectificación, supresión, limitación y portabilidad, oponerte al tratamiento y retirar el consentimiento escribiendo a "],
  ],
  diritti_fine: ". Tienes derecho a presentar una reclamación ante la autoridad italiana de protección de datos (Garante per la protezione dei dati personali).",
  back: "← Volver a la villa",
};

export default {
  code: "es", loc: "es-ES", dec: ",", nome: "Español",
  ui, film, mestNomi, APP_TIPI, DETTAGLI, BATTUTE, LAVORI, risp, priv,
  appChips: [["Ristorante", "Restaurante"], ["Studio legale o professionale", "Despacho profesional"], ["Idraulico o artigiano", "Artesano"], ["Studio di salute", "Consulta de salud"]],
  demoChips: [["Ristorante", "Restaurante"], ["Studio legale o professionale", "Despacho"], ["Idraulico o artigiano", "Fontanero"]],
  reparti: ["Secretaría", "Sitio y páginas", "Automatizaciones", "Contenidos"],
  fase: { Mattina: "Mañana", Giorno: "Día", Tramonto: "Atardecer", Notte: "Noche" },
  GIORNATA, SAPERE, SERVIZI, SETTORI, FASI, DATI, LIMITI, FAQ, CHIPS, MESTIERI,
};
