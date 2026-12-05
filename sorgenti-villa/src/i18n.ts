// @ts-nocheck
import { createContext, useEffect, useState } from "react";
import it from "./lang/it";
import en from "./lang/en";
import es from "./lang/es";
import fr from "./lang/fr";

export const TT: any = { it, en, es, fr };
export const LANGS = ["it", "en", "es", "fr"];
export const LangCtx = createContext<any>(it);

const subs = new Set<any>();
let corrente = "it";

function iniziale() {
  try {
    const s = localStorage.getItem("jv_lang");
    if (s && TT[s]) return s;
  } catch {}
  try {
    const n = (navigator.language || "it").slice(0, 2).toLowerCase();
    if (TT[n]) return n;
  } catch {}
  return "it";
}

export function useLang(): [string, (l: string) => void, any] {
  const [l, setL] = useState("it");
  useEffect(() => {
    const f = (x: string) => setL(x);
    subs.add(f);
    const i = iniziale();
    corrente = i; setL(i);
    try { document.documentElement.lang = i; } catch {}
    return () => { subs.delete(f); };
  }, []);
  const set = (x: string) => {
    if (!TT[x]) return;
    corrente = x;
    try { localStorage.setItem("jv_lang", x); } catch {}
    try { document.documentElement.lang = x; } catch {}
    subs.forEach((f) => f(x));
  };
  return [l, set, TT[l]];
}

// mestieri: parole chiave in tutte le lingue, così si può scrivere in qualunque lingua
const MK: any = {
  "Ristorante": ["ristor", "trattor", "pizzer", "hotel", "locale", "cuoc", "restaurant", "chef", "cook", "café", "cafe", "bistro", "cocin", "hôtel", "cuisin", "taberna"],
  "Studio legale o professionale": ["avvoc", "legal", "commerc", "notai", "studio", "consul", "architett", "lawyer", "attorney", "accountant", "firm", "architect", "abogad", "contable", "despacho", "asesor", "arquitect", "avocat", "comptable", "cabinet", "architecte", "notaire", "conseil"],
  "Idraulico o artigiano": ["idraul", "elettric", "artigian", "imbian", "operai", "falegn", "muratore", "edil", "plumb", "electric", "craft", "carpent", "painter", "builder", "construct", "fontaner", "artesan", "albañil", "pintor", "carpinter", "plomb", "artisan", "menuis", "maçon", "macon", "peintre"],
  "Studio di salute": ["fisio", "osteo", "salute", "medic", "dentist", "psicolog", "health", "physio", "doctor", "clinic", "therap", "psycholog", "salud", "médic", "terap", "santé", "sante", "médecin", "kiné", "kine", "psychol"],
};
export function trovaMestiere(t: string) {
  const x = (t || "").toLowerCase();
  if (/\bbar\b/.test(x)) return "Ristorante";
  for (const k of Object.keys(MK)) if (MK[k].some((w: string) => x.includes(w))) return k;
  return "Altro";
}

// Chiedi a Jarvis: parole chiave in tutte le lingue, risposte nella lingua scelta
const KW: any = {
  costo: ["costa", "prezzo", "prezzi", "quanto", "euro", "preventiv", "costs", "it cost", "the cost", "price", "pricing", "how much", "quote", "cuesta", "precio", "cuánto", "cuanto", "presupuesto", "combien", "prix", "coûte", "coute", "devis", "tarif"],
  dati: ["dati", "privacy", "riserv", "sicur", "data", "secur", "safe", "datos", "seguridad", "données", "donnees", "sécurité", "securite", "confidenti"],
  ristor: ["ristor", "trattoria", "pizzeria", "bar", "restaurant", "restaurante", "bistro", "café", "cafe"],
  legale: ["avvocat", "legale", "studio", "commercialista", "notaio", "lawyer", "attorney", "legal", "law firm", "accountant", "abogado", "despacho", "contable", "avocat", "cabinet", "comptable", "notaire"],
  artig: ["idraul", "elettric", "artigian", "imbianc", "operaio", "plumber", "electrician", "craft", "painter", "builder", "fontaner", "electricista", "artesan", "pintor", "plombier", "électricien", "electricien", "artisan", "peintre"],
  salute: ["fisio", "osteo", "salute", "medic", "paziente", "health", "physio", "doctor", "patient", "dentist", "salud", "médico", "paciente", "santé", "sante", "médecin", "medecin"],
  mac: ["mac", "windows", "computer", "iphone", "android", "ordenador", "ordinateur"],
  account: ["account", "abbonament", "subscription", "suscripci", "abonnement", "cuenta", "compte"],
  sbagl: ["sbagl", "errore", "affid", "mistake", "wrong", "error", "reliable", "trust", "fiable", "fiabilidad", "equivoc", "erreur", "confian"],
  solo: ["solo", "agisce", "automatic", "invia", "alone", "on its own", "by itself", "envía", "envia", "seul", "tout seul", "envoie"],
  prog: ["programm", "tecnic", "informatic", "technical", "coding", "code", "técnic", "programar", "technique", "informatique", "coder"],
  piccolo: ["piccolo", "iniziare", "partire", "comincia", "small", "start", "begin", "pequeño", "pequeno", "empezar", "comenzar", "petit", "commencer", "démarrer"],
  sito: ["sito", "app ", "siti", "website", "site", "web", "sitio", "aplicaci", "application"],
  chi: ["chi sei", "chi è", "cos'è", "cosa fai", "cosa sei", "who are you", "what are you", "what do you do", "quién eres", "qué eres", "qué haces", "qui es-tu", "qui êtes", "que fais", "qu'est-ce"],
};
export function chiaveRisposta(q: string) {
  const t = (q || "").toLowerCase();
  for (const k of Object.keys(KW)) {
    if (KW[k].some((w: string) => (k === "ristor" && w === "bar") ? /\bbar\b/.test(t) : t.includes(w))) return k;
  }
  return "def";
}
export function rispondi(q: string, L: any) {
  return L.risp[chiaveRisposta(q)];
}
