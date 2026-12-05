// @ts-nocheck
import { Link } from "@tanstack/react-router";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { EMAIL } from "../content";
import { LangCtx, LANGS, TT, useLang, trovaMestiere, rispondi, chiaveRisposta } from "../i18n";


function PianoJarvis({ onUse }) {
  const L = useContext(LangCtx), u = L.ui;
  const num = (x) => String(x).replace(".", L.dec);
  const [mestiere, setMestiere] = useState("Ristorante");
  const [quota, setQuota] = useState(50);
  const base = L.MESTIERI[mestiere];
  const [ore, setOre] = useState(() => base.map((x) => x[1]));
  useEffect(() => setOre(L.MESTIERI[mestiere].map((x) => x[1])), [mestiere]);
  const tot = ore.reduce((a, b) => a + b, 0), risp = (tot * quota) / 100;
  const rispTxt = risp.toFixed(1).replace(".", L.dec);
  return (
    <div className="piano">
      <h4>{u.piano_t}</h4>
      <p className="nota">{u.piano_nota}</p>
      <label className="campo"><span>{u.piano_mestiere}</span>
        <select value={mestiere} onChange={(e) => setMestiere(e.target.value)}>{Object.keys(L.MESTIERI).map((m) => <option key={m} value={m}>{L.mestNomi[m]}</option>)}</select></label>
      {base.map((x, i) => (
        <label key={x[0]} className="riga-ore"><span>{x[0]}</span>
          <input type="range" min="0" max="10" step="0.5" value={ore[i] ?? 0} onChange={(e) => setOre(ore.map((o, j) => (j === i ? +e.target.value : o)))} /><b>{num(ore[i] ?? 0)} {u.hsett}</b></label>
      ))}
      <label className="riga-ore"><span>{u.piano_quota}</span>
        <input type="range" min="10" max="90" step="5" value={quota} onChange={(e) => setQuota(+e.target.value)} /><b>{quota}%</b></label>
      <p className="calcolo">{u.calcolo_a(num(tot), quota)}<strong>{u.calcolo_b(rispTxt)}</strong>{u.calcolo_c((risp * 4.3).toFixed(0))}</p>
      <button type="button" className="btn ghost" onClick={() => onUse(u.pianoMsg(L.mestNomi[mestiere], base.map((x, i) => `${x[0]} ${num(ore[i] ?? 0)} ${u.hsett}`).join("; ").replace(/\.$/, ""), quota, rispTxt))}>{u.piano_usa}</button>
    </div>
  );
}

// Il modulo scrive nel Foglio Google "Jarvis su misura - Richieste" di Manuel (Apps Script, stesso collegamento del vecchio sito).
const MODULO_URL = "https://script.google.com/macros/s/AKfycby7Sak-OXZ2rYtWixW0rE0AU78hICXrhB_2EOqwahcoCjXUsJSYe7peFChgRgxAj16ClQ/exec";
const VERSIONE_INFORMATIVA = "villa-2026-12-04";

function Contatto() {
  const L = useContext(LangCtx), u = L.ui;
  const [f, setF] = useState({ nome: "", cognome: "", email: "", whatsapp: "", messaggio: "", consenso: false, sito: "" });
  const [stato, setStato] = useState("idle"), [err, setErr] = useState(""); const [t0] = useState(() => Date.now());
  const [piano, setPiano] = useState(false);
  const ok = f.nome && f.cognome && /\S+@\S+\.\S+/.test(f.email) && f.messaggio && f.consenso;
  const up = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  async function invia(e) {
    e.preventDefault(); if (!ok || stato === "invio") return; setStato("invio"); setErr("");
    try {
      const r = await fetch(MODULO_URL, { method: "POST", redirect: "follow", credentials: "omit", referrerPolicy: "no-referrer", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ nome: f.nome.trim(), cognome: f.cognome.trim(), email: f.email.trim(), whatsapp: f.whatsapp.trim(), richiesta: f.messaggio.trim(), tema: "", profilo: "", consenso: true, versioneInformativa: VERSIONE_INFORMATIVA, sito_web: f.sito || "", ms: Date.now() - t0 }) });
      const d = await r.json().catch(() => ({}));
      if (d && d.ok) setStato("ok"); else { setStato("idle"); setErr(L.code === "it" && d && d.errore ? d.errore : u.err_invio(EMAIL)); }
    } catch { setStato("idle"); setErr(u.err_invio(EMAIL)); }
  }
  if (stato === "ok") return <div className="card contatto"><h3>{u.ricevuto_t}</h3><p>{u.ricevuto(f.nome)}</p></div>;
  return (
    <div className="card contatto">
      <form onSubmit={invia} noValidate>
        <div className="due"><label className="campo"><span>{u.f_nome}</span><input value={f.nome} onChange={up("nome")} autoComplete="given-name" maxLength={80} /></label>
          <label className="campo"><span>{u.f_cognome}</span><input value={f.cognome} onChange={up("cognome")} autoComplete="family-name" maxLength={80} /></label></div>
        <label className="campo"><span>{u.f_email}</span><input type="email" value={f.email} onChange={up("email")} autoComplete="email" maxLength={160} /></label>
        <label className="campo"><span>{u.f_whatsapp}</span><input value={f.whatsapp} onChange={up("whatsapp")} autoComplete="tel" maxLength={40} /></label>
        <label className="campo"><span>{u.f_msg}</span><textarea rows={5} maxLength={2000} value={f.messaggio} onChange={up("messaggio")} /></label>
        <input className="miele" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.sito} onChange={up("sito")} />
        <label className="consenso"><input type="checkbox" checked={f.consenso} onChange={up("consenso")} /><span>{u.consenso_a}<Link to="/privacy">{u.priv_link}</Link>{u.consenso_b}</span></label>
        {err && <p className="errore" role="alert">{err}</p>}
        <div className="azioni"><button className="btn" disabled={!ok || stato === "invio"}>{stato === "invio" ? u.invio : u.manda}</button>
          <button type="button" className="btn ghost" onClick={() => setPiano(!piano)}>{piano ? u.chiudi_piano : u.apri_piano}</button></div>
        <p className="nota">{u.preferisci}<a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
      </form>
      {piano && <PianoJarvis onUse={(t) => { setF({ ...f, messaggio: (f.messaggio ? f.messaggio + "\n\n" : "") + t }); setPiano(false); }} />}
    </div>
  );
}

function FabbricaApp({ auto }: { auto?: boolean }) {
  const L = useContext(LangCtx), u = L.ui;
  const [q, setQ] = useState(""), [run, setRun] = useState<any>(null), [step, setStep] = useState(0);
  const avvia = (txt: string, cat?: string) => { const t = txt.trim(); if (!t) return; setRun({ nome: t, cat: cat || trovaMestiere(t) }); setStep(0); setQ(""); };
  const voci = run ? L.APP_TIPI[run.cat] || L.APP_TIPI["Altro"] : [];
  useEffect(() => { if (!auto) return; const C = L.appChips; let k = 0; const go = () => { const c = C[k % C.length]; avvia(c[1], c[0]); k++; }; const t0 = setTimeout(go, 600); const id = setInterval(go, 3600); return () => { clearTimeout(t0); clearInterval(id); }; }, [auto, L.code]);
  useEffect(() => { if (!run || step >= voci.length + 1) return; const id = setTimeout(() => setStep((x) => x + 1), 1000); return () => clearTimeout(id); }, [run, step]);
  return (
    <div className="demo fabbrica">
      <p className="demo-t">{u.app_t}</p>
      <form onSubmit={(e) => { e.preventDefault(); avvia(q); }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={u.app_ph} maxLength={60} aria-label={u.app_aria} />
        <button>{u.app_btn}</button>
      </form>
      <div className="chips">{L.appChips.map((c) => <button key={c[0]} onClick={() => avvia(c[1], c[0])}>{c[1]}</button>)}</div>
      {run && (
        <div className="telefono" aria-live="polite">
          <div className="tel-top"><i /><b>{run.nome.length > 22 ? run.nome.slice(0, 22) + "…" : run.nome}</b></div>
          <div className="tel-corpo">
            {voci.map((v: string, i: number) => <div key={v} className={"tel-voce" + (i < step ? " su" : "")}><span>{v}</span></div>)}
          </div>
          <p className="tel-stato">{step > voci.length - 1 ? u.app_ok : u.app_disegna(step + 1)}</p>
        </div>
      )}
      {run && step > voci.length - 1 && <p className="nota">{u.app_nota}</p>}
    </div>
  );
}

function DemoLive() {
  const L = useContext(LangCtx), u = L.ui;
  const [q, setQ] = useState(""), [run, setRun] = useState(null), [step, setStep] = useState(0);
  const avvia = (txt, cat) => { const t = txt.trim(); if (!t) return; setRun({ mestiere: t, cat: cat || trovaMestiere(t) }); setStep(0); setQ(""); };
  useEffect(() => {
    if (!run) return;
    const n = L.MESTIERI[run.cat].length; if (step >= n) return;
    const id = setTimeout(() => setStep((s) => s + 1), 1100); return () => clearTimeout(id);
  }, [run, step]);
  const lista = run ? L.MESTIERI[run.cat] : [];
  return (
    <div className="demo">
      <p className="occhiello">{u.demo_occ}</p>
      <p className="demo-t">{u.demo_t}</p>
      <form onSubmit={(e) => { e.preventDefault(); avvia(q); }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={u.demo_ph} maxLength={60} aria-label={u.demo_aria} />
        <button>{u.demo_btn}</button>
      </form>
      <div className="chips">{L.demoChips.map((c) => <button key={c[0]} onClick={() => avvia(c[1], c[0])}>{c[1]}</button>)}</div>
      {run && (
        <ul className="demo-log" aria-live="polite">
          {lista.map((m, i) => (i <= step ? <li key={i} className={i < step ? "ok" : "corso"}><span>{i < step ? u.fatto : u.lavorando}</span> {m[0]}<em>{u.circa(String(m[1]).replace(".", L.dec))}</em></li> : null))}
        </ul>
      )}
      {run && step >= lista.length && <p className="nota">{u.demo_nota}</p>}
    </div>
  );
}

function ServiziTab() {
  const L = useContext(LangCtx), u = L.ui;
  const [i, setI] = useState(0);
  const sv = L.SERVIZI[i], dt = L.DETTAGLI[i];
  return (
    <div className="tabs-sv">
      <div className="tabs" role="tablist">{L.SERVIZI.map((s, k) => <button key={k} role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}>{s[0]}</button>)}</div>
      <div className="tab-corpo" role="tabpanel">
        <p>{sv[1]}</p>
        <ul>{dt.map((x) => <li key={x}>{x}</li>)}</ul>
        <a className="btn" href="#contatto">{u.voglio(sv[0])}</a>
      </div>
    </div>
  );
}

// tempi in frazione della scena (circa 11,6 s): la voce di Jarvis dura 4 s e 2,6 s
const BT = [{ a: 0.015, da: "Manuel" }, { a: 0.165, da: "Jarvis" }, { a: 0.583, da: "Jarvis" }, { a: 0.838, da: "Manuel" }];

function Dialogo({ at, voce, suono }) {
  const L = useContext(LangCtx);
  let k = -1; BT.forEach((b, i) => { if (at >= b.a) k = i; });
  const testo = k >= 0 ? L.BATTUTE[k] : "";
  useEffect(() => {
    if (k < 0 || !voce || BT[k].da !== "Jarvis" || typeof window === "undefined") return;
    const su = suono && suono.current; let vivo = true;
    // voce registrata di Jarvis; se non parte, ripiega sulla voce del browser
    const p = su && su.parla ? su.parla("/villa/voce/" + L.code + "_" + k + ".mp3") : Promise.resolve("errore");
    p.then((r) => {
      if (r !== "errore" || !vivo || !("speechSynthesis" in window)) return;
      try { window.speechSynthesis.cancel(); const s = new SpeechSynthesisUtterance(testo); s.lang = L.loc; s.rate = 0.98; s.pitch = 0.9; s.volume = 0.8; window.speechSynthesis.speak(s); } catch {}
    });
    return () => { vivo = false; try { su && su.ferma && su.ferma(); } catch {} try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch {} };
  }, [k, voce, L.code]);
  if (k < 0) return null;
  const b = BT[k];
  return <p key={k} className={"battuta " + (b.da === "Jarvis" ? "jarvis" : "io")} aria-live="polite"><b>{b.da}</b> {testo}</p>;
}

function LavoroLive() {
  const L = useContext(LangCtx), u = L.ui;
  const [n, setN] = useState(1);
  useEffect(() => { const id = setInterval(() => setN((x) => x + 1), 1700); return () => clearInterval(id); }, []);
  const vis = Array.from({ length: Math.min(n, 5) }, (_, i) => L.LAVORI[(n - 1 - i + L.LAVORI.length * 100) % L.LAVORI.length]);
  return (
    <aside className="lavoro" aria-live="polite" aria-label={u.lavoro_aria}>
      <p className="occhiello">{u.lavoro_occ}</p>
      <ul>{vis.map((l, i) => <li key={n - i} className={i === 0 ? "nuovo" : ""}><b>{l[0]}</b><span>{l[1]}</span><em>{l[2]}</em></li>)}</ul>
      <p className="lavoro-nota">{u.lavoro_nota}</p>
    </aside>
  );
}

// ordine delle scene del film (i testi stanno nei file di lingua, per numero di scena)
const FILM = [
  { seg: 1, vid: 1 }, { seg: 2, vid: 2, cont: true }, { seg: 3, vid: 3, cont: true }, { seg: 4, vid: 4, cont: true }, { seg: 5, vid: 5, cont: true },
  { seg: 15, vid: 6, cont: true }, { seg: 16, vid: 7, cont: true }, { seg: 9, vid: 8, cont: true }, { seg: 10, vid: 9, cont: true }, { seg: 11, vid: 10, cont: true },
  { seg: 12, vid: 11, cont: true }, { seg: 6, vid: 12, cont: true, extra: "lavoro" }, { seg: 7, vid: 13, cont: true }, { seg: 13, vid: 14, cont: true, extra: "app" }, { seg: 8, vid: 15, cont: true, extra: "fine" },
];
// seg = numero del testo nei file di lingua; vid = pezzo del film (un'unica ripresa tagliata in 15 pezzi che si sovrappongono)

function faseGiorno(d) {
  const h = d.getHours() + d.getMinutes() / 60;
  if (h >= 6 && h < 10) return { nome: "Mattina", filtro: "brightness(1.05) saturate(.98) hue-rotate(-4deg) contrast(1.02)", tinta: "rgba(255,236,200,.06)" };
  if (h >= 10 && h < 17) return { nome: "Giorno", filtro: "brightness(1.1) saturate(.96) hue-rotate(-9deg) contrast(1.03)", tinta: "rgba(220,238,255,.07)" };
  if (h >= 17 && h < 20.5) return { nome: "Tramonto", filtro: "brightness(1) saturate(1.1) contrast(1.02)", tinta: "rgba(255,170,90,.06)" };
  return { nome: "Notte", filtro: "brightness(.6) saturate(.85) hue-rotate(12deg) contrast(1.12)", tinta: "rgba(8,16,48,.4)" };
}

// voce sul sito: il browser trasforma la voce in testo, Jarvis sceglie la risposta e la dice a voce
const SILENZIO = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
function Chiedi() {
  const L = useContext(LangCtx), u = L.ui;
  const [open, setOpen] = useState(false), [log, setLog] = useState([]), [q, setQ] = useState(""), [ascolto, setAscolto] = useState(false);
  const fine = useRef(null), rec = useRef(null), aud = useRef(null);
  const SR = typeof window !== "undefined" ? ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition) : null;
  const ferma = () => { try { if (aud.current) aud.current.pause(); } catch {} try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch {} };
  const leggi = (testo) => { try { if (!("speechSynthesis" in window)) return; window.speechSynthesis.cancel(); const s = new SpeechSynthesisUtterance(testo); s.lang = L.loc; s.rate = 0.98; s.pitch = 0.9; s.volume = 0.9; window.speechSynthesis.speak(s); } catch {} };
  // voce registrata di Jarvis; se non c'e' o non parte, ripiega sulla voce del browser
  const parla = (k, testo) => {
    ferma();
    try {
      const a = aud.current || new Audio(); aud.current = a;
      let gia = false; const ripiega = () => { if (gia) return; gia = true; leggi(testo); };
      a.onerror = ripiega;
      a.src = "/villa/risp/" + L.code + "_" + k + ".mp3";
      const p = a.play(); if (p && p.catch) p.catch(ripiega);
    } catch { leggi(testo); }
  };
  const dici = (t) => setLog((l) => [...l, { da: "j", t }]);
  const chiedi = (txt, voce) => {
    const t = txt.trim(); if (!t) return;
    const k = chiaveRisposta(t), r = L.risp[k];
    setLog((l) => [...l, { da: "u", t }, { da: "j", t: r, k }]); setQ("");
    if (voce) parla(k, r);
  };
  const ascolta = () => {
    if (ascolto) { try { rec.current && rec.current.stop(); } catch {} return; }
    if (!SR) return;
    ferma();
    try { window.dispatchEvent(new CustomEvent("jv-voce")); } catch {}
    // sblocca l'audio dentro il gesto dell'utente (iPhone): la risposta parte poi quando arriva
    try { const a = aud.current || new Audio(); aud.current = a; a.src = SILENZIO; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch {}
    let testo = "", errore = "";
    const r = new SR();
    r.lang = L.loc; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    r.onresult = (e) => { testo = Array.from(e.results).map((x: any) => x[0].transcript).join(" ").trim(); setQ(testo); };
    r.onerror = (e) => { errore = e && e.error ? e.error : "x"; };
    r.onend = () => {
      setAscolto(false); rec.current = null;
      if (testo) { chiedi(testo, true); return; }
      setQ(""); if (errore !== "aborted") dici(errore === "not-allowed" || errore === "service-not-allowed" ? u.mic_no : u.mic_nulla);
    };
    try { r.start(); rec.current = r; setAscolto(true); setQ(""); } catch { dici(u.mic_no); }
  };
  useEffect(() => { fine.current?.scrollIntoView({ block: "nearest" }); }, [log, open]);
  useEffect(() => { if (!open) { try { rec.current && rec.current.abort(); } catch {} ferma(); } }, [open]);
  useEffect(() => () => { try { rec.current && rec.current.abort(); } catch {} ferma(); }, []);
  return (
    <div className={"chiedi" + (open ? " aperto" : "")}>
      {open && (
        <div className="chiedi-box" role="dialog" aria-label={u.chiedi_aria}>
          <div className="chiedi-log"><p className="j">{u.chiedi_hi}</p>{log.map((m, i) => <p key={i} className={m.da}>{m.t}{m.k && <button type="button" className="ascolta" aria-label={u.ascolta_aria} title={u.ascolta_aria} onClick={() => parla(m.k, m.t)}>&#9654;</button>}</p>)}<div ref={fine} /></div>
          <div className="chips">{L.CHIPS.map((c) => <button key={c} onClick={() => chiedi(c, false)}>{c}</button>)}</div>
          <form onSubmit={(e) => { e.preventDefault(); chiedi(q, false); }}>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={ascolto ? u.mic_ascolto : u.chiedi_ph} maxLength={160} />
            {SR && <button type="button" className={"mic" + (ascolto ? " on" : "")} onClick={ascolta} aria-label={u.mic_aria} aria-pressed={ascolto} title={u.mic_aria}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V22h2v-3.08A7 7 0 0 0 19 12h-2z" /></svg></button>}
            <button>{u.chiedi_invia}</button>
          </form>
          {SR && <p className="mic-nota">{u.mic_nota}</p>}
        </div>
      )}
      <button className="chiedi-btn" onClick={() => setOpen(!open)} aria-expanded={open}><i /> {open ? u.chiedi_chiudi : u.chiedi_btn}</button>
    </div>
  );
}

function Lingua({ lang, set }) {
  const L = useContext(LangCtx);
  const [open, setOpen] = useState(false);
  const ref = useRef<any>(null);
  useEffect(() => {
    if (!open) return;
    const f = (e: any) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const k = (e: any) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", f); document.addEventListener("keydown", k);
    return () => { document.removeEventListener("pointerdown", f); document.removeEventListener("keydown", k); };
  }, [open]);
  return (
    <div className="lingua" ref={ref}>
      <button type="button" className="lingua-btn" aria-haspopup="listbox" aria-expanded={open} aria-label={L.ui.lingua_aria + ": " + L.nome} onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.6 4 5.6 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.6-4-9s1.4-6.4 4-9z" /></svg>
        <b>{lang.toUpperCase()}</b>
      </button>
      {open && (
        <ul className="lingua-menu" role="listbox" aria-label={L.ui.lingua_aria}>
          {LANGS.map((c) => <li key={c}><button type="button" role="option" aria-selected={c === lang} lang={c} className={c === lang ? "on" : ""} onClick={() => { set(c); setOpen(false); }}><b>{c.toUpperCase()}</b><span>{TT[c].nome}</span></button></li>)}
        </ul>
      )}
    </div>
  );
}

export function Home() {
  const [lang, setLang, L] = useLang(); const u = L.ui;
  const canvasRef = useRef<any>(null), orbitRef = useRef<any>(null), ctrl = useRef<any>(null), orb = useRef<any>(null);
  const [load, setLoad] = useState({ p: 0, t: "" }), [ready, setReady] = useState(false), [attesa, setAttesa] = useState(false), [noGL, setNoGL] = useState(false);
  const [blob, setBlob] = useState(0);
  const [fase2, setFase2] = useState("carico"); // carico | film | sito
  const [fi, setFi] = useState(0), [at, setAt] = useState(0), [pausa, setPausa] = useState(false);
  const faseRef = useRef("carico"), fiRef = useRef(0), ultimo = useRef(0), chiudendo = useRef(false);
  const [ap, setAp] = useState(0), [chiusura, setChiusura] = useState(0), [lampo, setLampo] = useState(0);
  const [ora, setOra] = useState<any>(null);
  const suono = useRef<any>(null); const [audio, setAudio] = useState(false);
  const attivaSuono = async () => { try { if (!suono.current) { const u = "/villa/audio.js"; const m: any = await import(/* @vite-ignore */ u); suono.current = m.creaSuono(); } suono.current.attiva(); setAudio(true); } catch {} };
  const toggleSuono = () => { if (audio) { suono.current?.spegni(); setAudio(false); } else attivaSuono(); };
  useEffect(() => { const f = (e: any) => { if (e?.target?.closest?.(".suono-btn, .lingua")) return; if (!suono.current) attivaSuono(); window.removeEventListener("pointerdown", f); window.removeEventListener("keydown", f); }; window.addEventListener("pointerdown", f); window.addEventListener("keydown", f); return () => { window.removeEventListener("pointerdown", f); window.removeEventListener("keydown", f); }; }, []);
  useEffect(() => { const t = () => setOra(new Date()); t(); const id = setInterval(t, 30000); return () => clearInterval(id); }, []);
  const fase = ora ? faseGiorno(ora) : null;
  useEffect(() => { suono.current?.notte(!!fase && fase.nome === "Notte"); }, [fase?.nome]);
  useEffect(() => { orb.current && orb.current.setEnergy(fase2 === "film" ? 0.45 : 0); }, [fase2, fi, ready]);
  const hhmm = ora ? ora.toLocaleTimeString(L.loc, { hour: "2-digit", minute: "2-digit" }) : "";

  const imposta = (f: string) => { faseRef.current = f; setFase2(f); document.body.classList.toggle("film", f !== "sito"); };
  const fineFilm = () => { const c = ctrl.current; if (c && c.hold) c.hold(7); try { suono.current?.ferma?.(); window.speechSynthesis?.cancel(); } catch {} imposta("sito"); window.scrollTo(0, 0); };
  const scena = (i: number) => {
    const c = ctrl.current; if (!c) return;
    fiRef.current = i; setFi(i); setAt(0); ultimo.current = 0; setPausa(false); chiudendo.current = false;
    const nx = FILM[i + 1];
    c.keep(nx ? [nx.vid - 1] : []);
    c.playSeg(FILM[i].vid - 1, (f: number) => {
      if (faseRef.current !== "film" || fiRef.current !== i) return;
      if (Math.abs(f - ultimo.current) > 0.02 || f >= 0.999) { ultimo.current = f; setAt(f); }
      if (f >= 0.999) { if (i < FILM.length - 1) scena(i + 1); else chiudi(); }
    }, nx ? nx.vid - 1 : -1, !!nx, nx && (nx as any).cont ? 10 / 24 : 1.0);
  };
  const chiudi = () => {
    if (chiudendo.current) return; chiudendo.current = true; setChiusura(Date.now());
    setTimeout(() => { if (faseRef.current === "film") fineFilm(); }, 2300);
  };
  const rivedi = () => { if (!ctrl.current) return; imposta("film"); window.scrollTo(0, 0); setAp(Date.now()); scena(0); };
  const salta = () => { if (fi < FILM.length - 1) scena(fi + 1); else fineFilm(); };
  const indietro = () => { scena(Math.max(0, fi - 1)); };
  const togliPausa = () => { const p = !pausa; setPausa(p); ctrl.current?.setPaused(p); try { if (p) { suono.current?.ferma?.(); window.speechSynthesis?.cancel(); } } catch {} };
  useEffect(() => {
    const f = () => { if (faseRef.current !== "film") return; setPausa(true); try { ctrl.current?.setPaused(true); suono.current?.ferma?.(); window.speechSynthesis?.cancel(); } catch {} };
    window.addEventListener("jv-voce", f); return () => window.removeEventListener("jv-voce", f);
  }, []);
  const vaiA = (id: string) => (e: any) => { e.preventDefault(); const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); if (faseRef.current !== "sito") { fineFilm(); setTimeout(go, 120); } else go(); };

  useEffect(() => {
    let alive = true, c: any = null, o: any = null;
    (async () => {
      try {
        const url = "/villa/stage2.js", ourl = "/villa/orbit.js";
        const mod = await import(/* @vite-ignore */ url);
        c = await mod.start(canvasRef.current, { onProgress: (p: number, t: string) => alive && setLoad({ p, t }), onReady: () => alive && setReady(true), onWait: (w: boolean) => alive && setAttesa(w), onBlobs: (n: number) => alive && setBlob(n), onOverlap: () => alive && faseRef.current === "film" && !(FILM[fiRef.current + 1] as any)?.cont && setLampo(Date.now()) });
        ctrl.current = c;
        const om = await import(/* @vite-ignore */ ourl);
        if (orbitRef.current) { o = om.createOrbit(orbitRef.current); orb.current = o; }
      } catch (e) { console.error(e); if (alive) { setNoGL(true); setReady(true); setBlob(99); } }
    })();
    const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("vedi"); }), { threshold: 0.12 }) : null;
    document.querySelectorAll(".card").forEach((el) => { if (io) { el.classList.add("rivela"); io.observe(el); } });
    document.body.classList.add("film");
    return () => { io && io.disconnect(); alive = false; document.body.classList.remove("film"); c && c.dispose && c.dispose(); o && o.dispose(); };
  }, []);

  // il film parte da solo appena ci sono le prime scene
  useEffect(() => {
    if (fase2 !== "carico" || !ready) return;
    if (noGL) { imposta("sito"); return; }
    if (blob >= 3 && ctrl.current) { imposta("film"); setAp(Date.now()); scena(0); }
  }, [ready, blob, fase2, noGL]);

  const S0 = FILM[fi]; const tx = L.film[S0.seg] || ["", "", "", ""]; const S = { ...S0, t: tx[0], per: tx[1], serve: tx[2], perche: tx[3] };
  const mostra = fase2 === "film" && at > 0.1 && at < 0.93;
  return (
    <LangCtx.Provider value={L}>
    <div className={"villa fase-" + fase2 + (noGL ? " senza3d" : "")}>
      <canvas ref={canvasRef} className={"scena" + (fase2 === "sito" ? " fermo" : "")} aria-hidden="true" />
      <div className="velo" aria-hidden="true" />
      <div className="cine" aria-hidden="true"><i className="grade" /><i className="grana" /><i className="banda su" /><i className="banda giu" /></div>
      {attesa && ready && fase2 !== "carico" && <div className="attesa" role="status">{u.attesa}</div>}
      {fase && <div className="tinta" aria-hidden="true" style={{ background: fase.tinta }} />}
      <canvas ref={orbitRef} className="orbita" aria-hidden="true" />
      <div className="filo" aria-hidden="true" />
      {fase2 === "carico" && (
        <div className="caricamento" role="status"><div><p className="marchio">Jarvis <em>su misura</em></p><div className="barra"><span style={{ width: Math.min(100, Math.round((blob / 3) * 100)) + "%" }} /></div><p className="stato">{u.carico}</p></div></div>
      )}

      {lampo > 0 && fase2 === "film" && <div className="lampo" key={lampo} aria-hidden="true" onAnimationEnd={() => setLampo(0)} />}
      {ap > 0 && <div className="apertura" key={ap} aria-hidden="true" onAnimationEnd={(e) => { if (e.target === e.currentTarget) setAp(0); }}><div><p className="marchio">Jarvis <em>su misura</em></p><p className="sl">{u.slogan}</p></div></div>}
      {chiusura > 0 && <div className="chiusura" key={chiusura} aria-hidden="true" onAnimationEnd={(e) => { if (e.target === e.currentTarget) setChiusura(0); }}><div><p className="marchio">Jarvis <em>su misura</em></p><p className="sl">{u.slogan}</p></div></div>}

      {fase2 === "film" && (
        <div className="film-ui">
          {S.extra === "lavoro" && at > 0.12 && <LavoroLive />}
          {S.extra === "lavoro" && at > 0.01 && <Dialogo at={at} voce={audio} suono={suono} />}
          {S.extra === "app" && at > 0.1 && at < 0.95 && <div className="film-extra"><FabbricaApp auto /></div>}
          <div className={"didascalia" + (mostra && S.extra !== "lavoro" ? " on" : "")} key={fi}>
            <p className="occhiello">{String(fi + 1).padStart(2, "0")} / {FILM.length}</p>
            <h3>{S.t}</h3>
            {S.per && (
              <dl className="perchi">
                <dt>{u.per}</dt><dd>{S.per}</dd>
                <dt>{u.serve}</dt><dd>{S.serve}</dd>
                <dt>{u.perche}</dt><dd>{S.perche}</dd>
              </dl>
            )}
            {S.extra === "fine" && <a className="btn" href="#contatto" onClick={vaiA("contatto")}>{u.btn_scrivi}</a>}
          </div>
          <div className="film-ctrl">
            <button onClick={indietro} aria-label={u.prec}>‹</button>
            <button onClick={togliPausa} aria-label={pausa ? u.riprendi : u.pausa}>{pausa ? "▶" : "❚❚"}</button>
            <button onClick={salta} aria-label={u.succ}>›</button>
            <button className="vaisito" onClick={fineFilm}>{u.vaisito}</button>
          </div>
          <div className="film-barra" aria-hidden="true">{FILM.map((_, i) => <span key={i} className={i < fi ? "fatto" : i === fi ? "corr" : ""}><i style={i === fi ? { width: Math.round(at * 100) + "%" } : undefined} /></span>)}</div>
        </div>
      )}

      <header className="alto">
        <a className="logo" href="#apertura" onClick={(e) => { if (faseRef.current !== "sito") { e.preventDefault(); } }}>Jarvis <em>su misura</em></a>
        {fase && <span className="orario" title={u.orario_t}>{hhmm} · {L.fase[fase.nome]}</span>}
        <div className="alto-dx">
          <Lingua lang={lang} set={setLang} />
          <nav aria-label={u.nav_aria}>
            <button className="suono-btn" onClick={toggleSuono} aria-pressed={audio} aria-label={audio ? u.suono_spegni : u.suono_accendi}>{audio ? u.suono_on : u.suono_off}</button>
            <a href="#squadra" onClick={vaiA("squadra")}>{u.nav_squadra}</a>
            <a href="#servizi" onClick={vaiA("servizi")}>{u.nav_servizi}</a>
            <a className="cta" href="#contatto" onClick={vaiA("contatto")}>{u.nav_scrivi}</a>
          </nav>
        </div>
      </header>

      <main className="percorso">
        <section id="apertura" className="stop sx hero">
          <div className="card grande">
            <p className="occhiello">Jarvis su misura</p>
            <h1>{u.h1a}<em>{u.h1b}</em></h1>
            <p className="slogan">{u.slogan}</p>
            <p>{u.hero_p}</p>
            <div className="azioni"><a className="btn" href="#contatto">{u.btn_scrivi}</a><a className="btn ghost" href="#squadra">{u.btn_squadra}</a><button className="btn ghost" onClick={rivedi}>{u.btn_rivedi}</button></div>
          </div>
        </section>

        <section className="stop dx">
          <div className="card"><p className="occhiello">{u.s2_occ}</p><h2>{u.s2_h2}</h2>
            <p>{u.s2_p}</p>
            <ul className="tre">{u.s2_li.map((x) => <li key={x[0]}><b>{x[0]}</b>{x[1]}</li>)}</ul>
            <DemoLive /></div>
        </section>

        <section id="giornata" className="stop sx">
          <div className="card lunga"><p className="occhiello">{u.giorno_occ}</p><h2>{u.giorno_h2}</h2>
            <ol className="giorno">{L.GIORNATA.map((g) => <li key={g[0]}><time>{g[0]}</time><div><b>{g[1]}</b><span>{g[2]}</span></div></li>)}</ol>
            <p className="nota">{u.giorno_nota}</p></div>
        </section>

        <section id="squadra" className="stop dx">
          <div className="card"><p className="occhiello">{u.sq_occ}</p><h2>{u.sq_h2}</h2>
            <p>{u.sq_pa}<b>{u.sq_pb}</b>{u.sq_pc}</p>
            <div className="duecol"><div><h4>{u.sq_senza_h}</h4><p>{u.sq_senza_p}</p></div><div className="con"><h4>{u.sq_con_h}</h4><p>{u.sq_con_p}</p></div></div>
            <div className="reparti">{L.SERVIZI.filter((x, i) => i !== 1).map((x, i) => <article key={x[0]}><small>{L.reparti[i]}</small><h4>{x[0]}</h4><p>{x[1]}</p></article>)}</div>
            <p className="nota">{u.sq_nota}</p></div>
        </section>

        <section id="cosa-sa-fare" className="stop sx">
          <div className="card"><p className="occhiello">{u.sapere_occ}</p><h2>{u.sapere_h2}</h2>
            <dl className="elenco">{L.SAPERE.map((s) => <div key={s[0]}><dt>{s[0]}</dt><dd>{s[1]}</dd></div>)}</dl></div>
        </section>

        <section id="servizi" className="stop dx">
          <div className="card"><p className="occhiello">{u.serv_occ}</p><h2>{u.serv_h2}</h2>
            <ServiziTab /></div>
        </section>

        <section id="settori" className="stop sx">
          <div className="card"><p className="occhiello">{u.sett_occ}</p><h2>{u.sett_h2}</h2>
            <div className="settori">{L.SETTORI.map((s) => <article key={s[0]}><h4>{s[0]}</h4><small>{s[1]}</small><p>{s[2]}</p></article>)}</div></div>
        </section>

        <section id="processo" className="stop dx">
          <div className="card"><p className="occhiello">{u.proc_occ}</p><h2>{u.proc_h2}</h2>
            <ol className="fasi">{L.FASI.map((f, i) => <li key={f[0]}><span>{i + 1}</span><div><b>{f[0]}</b><p>{f[1]}</p></div></li>)}</ol></div>
        </section>

        <section id="dati" className="stop sx">
          <div className="card lunga"><p className="occhiello">{u.dati_occ}</p><h2>{u.dati_h2}</h2>
            <ul className="spunte">{L.DATI.map((d) => <li key={d}>{d}</li>)}</ul>
            <h3>{u.dati_h3}</h3>
            <ol className="limiti">{L.LIMITI.map((l) => <li key={l}>{l}</li>)}</ol></div>
        </section>

        <section id="domande" className="stop dx">
          <div className="card lunga"><p className="occhiello">{u.faq_occ}</p><h2>{u.faq_h2}</h2>
            <div className="faq">{L.FAQ.map((f) => <details key={f[0]}><summary>{f[0]}</summary><p>{f[1]}</p></details>)}</div></div>
        </section>

        <section id="chi" className="stop sx">
          <div className="card"><p className="occhiello">{u.chi_occ}</p><h2>{u.chi_h2}</h2>
            <figure className="ritratto"><img src="/villa/img/titolare.webp" alt={u.chi_alt1} loading="lazy" /><img src="/villa/img/titolare2.webp" alt={u.chi_alt2} loading="lazy" /></figure>
            <div className="reparto-barca"><small>{u.chi_barca}</small><h4>{L.SERVIZI[1][0]}</h4><p>{L.SERVIZI[1][1]}</p></div>
            <p>{u.chi_p}</p>
            <p className="nota">{u.chi_nota}</p></div>
        </section>

        <section id="contatto" className="stop dx fine">
          <div className="colonna"><div className="card"><p className="occhiello">{u.cont_occ}</p><h2>{u.cont_h2}</h2><p>{u.cont_p}</p></div>
            <Contatto />
            <footer className="piede"><p>{u.piede1}<a href={`mailto:${EMAIL}`}>{EMAIL}</a></p><p>{u.piede2}<Link to="/privacy">{u.priv_link_cap}</Link></p><p>{u.piede3}</p></footer></div>
        </section>
      </main>
      <Chiedi />
    </div>
    </LangCtx.Provider>
  );
}
