// Musica di sottofondo (brano composto per il sito) e voce di Jarvis. Nessun rumore generato.
export function creaSuono() {
  let ctx = null, musGain = null, el = null, on = false, notte = false, giu = false, voce = null, tk = 0;
  const cache = new Map();
  const livello = () => (notte ? 0.55 : 0.8) * (giu ? 0.3 : 1);
  const aggiorna = () => { if (ctx && musGain) musGain.gain.setTargetAtTime(on ? livello() : 0, ctx.currentTime, 0.45); };
  const avvia = () => {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC();
    musGain = ctx.createGain(); musGain.gain.value = 0; musGain.connect(ctx.destination);
    el = new Audio("/villa/musica.mp3"); el.loop = true; el.preload = "auto";
    try { ctx.createMediaElementSource(el).connect(musGain); } catch {}
  };
  const carica = async (url) => {
    if (cache.has(url)) return cache.get(url);
    const r = await fetch(url); if (!r.ok) throw new Error("voce");
    const ab = await r.arrayBuffer();
    const buf = await new Promise((ok, ko) => { const p = ctx.decodeAudioData(ab, ok, ko); if (p && p.catch) p.catch(ko); });
    cache.set(url, buf); return buf;
  };
  const ferma = () => {
    tk++;
    if (voce) { const v = voce; voce = null; try { v.s.onended = null; v.s.stop(); } catch {} v.ok("stop"); }
    giu = false; aggiorna();
  };
  return {
    attiva() { avvia(); if (!ctx) return; ctx.resume(); on = true; try { el.play().catch(() => {}); } catch {} aggiorna(); },
    spegni() { ferma(); on = false; aggiorna(); setTimeout(() => { if (!on && el) { try { el.pause(); } catch {} } }, 1600); },
    acceso: () => on,
    notte(v) { notte = v; aggiorna(); },
    tocco() {},
    ferma,
    // riproduce la voce di Jarvis; risolve "fine", "stop" (interrotta) oppure "errore"
    parla(url) {
      return new Promise(async (ok) => {
        try {
          if (!on || !ctx) { ok("errore"); return; }
          const mio = ++tk;
          const b = await carica(url);
          if (mio !== tk || !on) { ok("stop"); return; }
          if (voce) { const v = voce; voce = null; try { v.s.onended = null; v.s.stop(); } catch {} v.ok("stop"); }
          const s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination);
          voce = { s, ok }; giu = true; aggiorna();
          s.onended = () => { if (voce && voce.s === s) { voce = null; giu = false; aggiorna(); ok("fine"); } };
          s.start();
        } catch { ok("errore"); }
      });
    },
  };
}
