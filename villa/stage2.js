// Motore video di Villa Jarvis: riproduce le scene vere (24 fps) in sequenza continua,
// con dissolvenza tra una scena e l'altra, scorrimento e trascinamento.
const PER = 97; // posizioni per scena: compatibili con il resto della pagina

export async function start(canvas, hooks = {}) {
  const man = await (await fetch('/villa/v/manifest.json')).json();
  const segs = man.segs, N = segs.length, total = N * PER;
  const ctx = canvas.getContext('2d', { alpha: false });
  let W = 0, H = 0, dpr = 1, disposed = false, raf = 0;
  let target = 0, cur = 0;
  let mode = 'scrub', playSi = -1, playCb = null, nextSi = -1, holdSi = 0, paused = false, done = 0;
  let OV = 1.0; let prerollSi = -1, preOk = true, ovFired = false; // passaggio fluido: ultimo secondo della scena che finisce sfuma in quella che entra
  const keepSet = new Set();
  const vids = new Map();
  // Il server non supporta i download parziali: scarico ogni scena una sola volta intera,
  // la tengo in memoria e la riproduco da lì (spostamenti istantanei, nessun nuovo download).
  const blobs = new Map();
  const getBlob = (si) => {
    if (!blobs.has(si)) {
      const pr = fetch((window.innerWidth >= 1100 && segs[si].hd) ? segs[si].hd : segs[si].src, { cache: 'force-cache' }).then((r) => r.blob()).then((b) => URL.createObjectURL(b));
      blobs.set(si, pr);
      pr.then(() => { done++; hooks.onBlobs && hooks.onBlobs(done, N); }).catch(() => { blobs.delete(si); });
    }
    return blobs.get(si);
  };

  const resize = () => {
    W = canvas.clientWidth || 1280; H = canvas.clientHeight || 720;
    dpr = Math.max(0.5, Math.min(window.devicePixelRatio || 1, 2, 2560 / W)); // risoluzione vera dello schermo (prima 1280 px al massimo: sfocato)
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  };
  resize(); addEventListener('resize', resize);

  function video(si) {
    si = Math.max(0, Math.min(N - 1, si));
    const o = vids.get(si);
    if (o) return o.v;
    const v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
    v.preload = 'auto'; v.disablePictureInPicture = true;
    vids.set(si, { v });
    getBlob(si).then((u) => { if (vids.get(si)?.v === v && !v.getAttribute('src')) { v.src = u; v.load(); } }).catch(() => {});
    return v;
  }
  function trim(keep) {
    for (const [si, o] of vids) {
      if (keep.includes(si)) continue;
      o.v.pause(); o.v.removeAttribute('src'); o.v.load(); vids.delete(si);
    }
  }
  const dur = (si) => { const d = vids.get(si)?.v.duration; return (isFinite(d) && d > 0 ? d : 8.04) - 0.05; };
  const pos = (idx) => {
    const si = Math.max(0, Math.min(N - 1, Math.floor(idx / PER)));
    const f = Math.max(0, Math.min(1, (idx - si * PER) / (PER - 1)));
    return { si, f };
  };
  const bgc = document.createElement('canvas'); bgc.width = 64; bgc.height = 36; const bgx = bgc.getContext('2d');
  function cover(v, alpha, pieno) {
    if (!v || v.readyState < 2 || !v.videoWidth) return false;
    const vw = v.videoWidth, vh = v.videoHeight, cw = canvas.width, ch = canvas.height;
    if (!pieno && cw / ch < 0.9) {
      // telefono in verticale: l'inquadratura entra intera, sfondo sfumato con gli stessi colori
      bgx.drawImage(v, 0, 0, 64, 36);
      const sb = Math.max(cw / 64, ch / 36);
      ctx.globalAlpha = alpha;
      ctx.drawImage(bgc, (cw - 64 * sb) / 2, (ch - 36 * sb) / 2, 64 * sb, 36 * sb);
      ctx.fillStyle = 'rgba(6,9,14,0.45)'; ctx.fillRect(0, 0, cw, ch);
      const s = cw / vw, dh = vh * s;
      ctx.drawImage(v, 0, Math.round(ch * 0.2), cw, dh);
      ctx.globalAlpha = 1; return true;
    }
    const s = Math.max(cw / vw, ch / vh), dw = vw * s, dh = vh * s;
    ctx.globalAlpha = alpha; ctx.drawImage(v, (cw - dw) / 2, (ch - dh) / 2, dw, dh); ctx.globalAlpha = 1;
    return true;
  }

  let first = true, waitT = 0, holdN = 0;
  function loop() {
    if (disposed) return;
    let { si, f } = pos(cur);

    if (mode === 'hold') {
      if ((holdN++ % 20) === 0) { const hv = video(holdSi); cover(hv, 1, true); trim([holdSi]); }
      raf = requestAnimationFrame(loop); return;
    }
    if (mode === 'play' && playSi >= 0) {
      si = playSi; const pv = video(si);
      if (paused) { if (!pv.paused) pv.pause(); }
      else if (pv.paused && pv.readyState >= 2 && !pv.ended) { pv.play().catch(() => {}); }
      f = Math.min(1, pv.currentTime / dur(si));
      cur = si * PER + f * (PER - 1); target = cur;
      if ((pv.ended || f >= 0.999) && !paused) {
        const cb = playCb; mode = 'scrub'; playCb = null; playSi = -1; pv.pause(); if (cb) cb(1);
        raf = requestAnimationFrame(loop); return;
      } else if (playCb) playCb(f);
    } else {
      cur += (target - cur) * 0.12; if (Math.abs(target - cur) < 0.02) cur = target;
      ({ si, f } = pos(cur));
      const sv = video(si), t = f * dur(si);
      if (sv.readyState >= 1 && !sv.seeking && Math.abs(sv.currentTime - t) > 0.025) { try { sv.currentTime = t; } catch (e) {} }
    }

    const sv = video(si);
    const ok = cover(sv, 1);
    const pronto = sv.readyState >= 2;
    if (!pronto) { if (!waitT) waitT = setTimeout(() => hooks.onWait && hooks.onWait(true), 350); } else { if (waitT) { clearTimeout(waitT); waitT = 0; hooks.onWait && hooks.onWait(false); } }
    if (mode !== 'play' && si < N - 1 && f > 0.93) {
      const nv = video(si + 1);
      if (nv.readyState >= 1 && !nv.seeking && nv.currentTime > 0.05) { try { nv.currentTime = 0; } catch (e) {} }
      cover(nv, (f - 0.93) / 0.07);
    }
    if (mode === 'play' && nextSi >= 0) {
      const ovf = 1 - OV / dur(playSi);
      if (f > ovf) {
        const nv = video(nextSi);
        if (!ovFired) { ovFired = true; hooks.onOverlap && hooks.onOverlap(); }
        if (nv.readyState >= 2) {
          if (preOk) {
            if (prerollSi !== nextSi) { prerollSi = nextSi; try { nv.currentTime = 0; } catch (e) {} }
            if (nv.paused && !paused) nv.play().catch(() => {}); else if (paused && !nv.paused) nv.pause();
          } else if (!nv.seeking && nv.currentTime > 0.05) { try { nv.currentTime = 0; } catch (e) {} }
          const a = Math.min(1, (f - ovf) / (1 - ovf)); cover(nv, a * a * (3 - 2 * a));
        }
      }
    }
    if (first && ok) { first = false; hooks.onReady && hooks.onReady(); }
    if (mode === 'play') { trim([playSi, nextSi, ...keepSet]); if (nextSi >= 0) video(nextSi); }
    else { trim([si - 1, si, si + 1, si + 2, ...keepSet]); video(si + 1); getBlob(Math.min(N - 1, si + 2)); }
    raf = requestAnimationFrame(loop);
  }

  hooks.onProgress && hooks.onProgress(0.1, "Atterro sull'isola");
  const v0 = video(0);
  await new Promise((res) => {
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    v0.addEventListener('loadeddata', fin, { once: true }); v0.addEventListener('error', fin, { once: true });
    setTimeout(fin, 45000);
  });
  if (v0.error) throw new Error('video');
  hooks.onProgress && hooks.onProgress(0.6, 'Accendo la villa');
  try { v0.currentTime = 0; } catch (e) {}
  raf = requestAnimationFrame(loop);
  (async () => { for (let i = 1; i < N && !disposed; i++) { try { await getBlob(i); } catch (e) {} } })();
  return {
    setProgress(p) { mode = 'scrub'; if (playSi >= 0) { const pv = vids.get(playSi)?.v; if (pv) pv.pause(); playSi = -1; playCb = null; } target = Math.max(0, Math.min(1, p)) * (total - 1); },
    setPaused(b) { paused = !!b; },
    keep(arr) { keepSet.clear(); (arr || []).forEach((x) => { if (x >= 0 && x < N) { keepSet.add(x); video(x); } }); },
    hold(si) { si = Math.max(0, Math.min(N - 1, si)); if (playSi >= 0 && playSi !== si) { const o = vids.get(playSi)?.v; if (o) o.pause(); } holdSi = si; holdN = 0; mode = 'hold'; playSi = -1; playCb = null; paused = false; const v = video(si); try { v.pause(); } catch (e) {} },
    playSeg(si, cb, next, pre, ov) {
      si = Math.max(0, Math.min(N - 1, si)); if (playSi >= 0 && playSi !== si) { const o = vids.get(playSi)?.v; if (o) o.pause(); }
      if (prerollSi >= 0 && prerollSi !== si) { const o = vids.get(prerollSi)?.v; if (o) o.pause(); prerollSi = -1; }
      mode = 'play'; paused = false; nextSi = typeof next === 'number' ? next : -1; preOk = pre !== false; OV = typeof ov === 'number' && ov > 0 ? ov : 1.0; ovFired = false; playSi = si; playCb = cb || null;
      const pv = video(si); if (!(prerollSi === si && !pv.paused)) { try { pv.currentTime = 0; } catch (e) {} } prerollSi = -1; cur = target = si * PER;
    },
    stopPlay() { if (playSi >= 0) { const pv = vids.get(playSi)?.v; if (pv) pv.pause(); } mode = 'scrub'; playSi = -1; playCb = null; },
    dispose() { disposed = true; cancelAnimationFrame(raf); removeEventListener('resize', resize); for (const [, o] of vids) { o.v.pause(); o.v.removeAttribute('src'); o.v.load(); } vids.clear(); },
    get loaded() { return vids.size; }, total,
  };
}
