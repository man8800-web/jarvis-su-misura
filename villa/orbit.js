// Jarvis: sfera ambra con tre orbite dorate e perle. Canvas 2D con proiezione 3D, nessuna dipendenza.
export function createOrbit(canvas, opts = {}) {
  const ctx = canvas.getContext('2d'); let W = 0, H = 0, dpr = 1, t = 0, raf = 0, energy = 0, tgt = 0;
  const rings = [
    { rx: 1.0, ry: 0.36, tilt: 0.55, rot: 0.25, sp: 0.5, beads: 2 },
    { rx: 0.92, ry: 0.30, tilt: -0.9, rot: 1.9, sp: -0.38, beads: 2 },
    { rx: 0.82, ry: 0.42, tilt: 1.35, rot: 3.5, sp: 0.3, beads: 1 },
  ];
  const resize = () => { dpr = Math.min(2, devicePixelRatio || 1); const r = canvas.getBoundingClientRect(); W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const pt = (R, a, tilt, rot, ry, rx) => {
    let x = Math.cos(a) * rx, y = Math.sin(a) * ry, z = 0;
    const c1 = Math.cos(tilt), s1 = Math.sin(tilt); const y1 = y * c1 - z * s1, z1 = y * s1 + z * c1; y = y1; z = z1;
    const c2 = Math.cos(rot + t * 0.0), s2 = Math.sin(rot); const x2 = x * c2 - y * s2, y2 = x * s2 + y * c2;
    return [x2 * R, y2 * R, z];
  };
  function frame(ms) {
    t = ms / 1000; energy += (tgt - energy) * 0.05;
    ctx.clearRect(0, 0, W, H); const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.42;
    // alone
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * (0.9 + energy * 0.3)); g.addColorStop(0, 'rgba(255,170,70,' + (0.34 + energy * 0.2) + ')'); g.addColorStop(1, 'rgba(255,150,50,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const drawRing = (r, back) => {
      ctx.beginPath(); const N = 120; let started = false;
      for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2, [x, y, z] = pt(R, a, r.tilt + Math.sin(t * 0.3 + r.rot) * 0.12, r.rot + t * 0.12 * r.sp, r.ry, r.rx); if ((z < 0) === back) { if (!started) { ctx.moveTo(cx + x, cy + y); started = true; } else ctx.lineTo(cx + x, cy + y); } else started = false; }
      ctx.lineWidth = back ? 1.1 : 1.8; ctx.strokeStyle = back ? 'rgba(190,120,40,0.45)' : 'rgba(255,196,110,0.95)';  ctx.stroke(); 
    };
    rings.forEach((r) => drawRing(r, true));
    // sfera
    // battito: la sfera pulsa e emette onde, come un cuore che lavora
    const beat = 0.5 + 0.5 * Math.sin(t * (2.4 + energy * 2.2)), bs = R * 0.2;
    for (let k = 0; k < 3; k++) { const ph = ((t * (0.55 + energy * 0.5)) + k / 3) % 1; ctx.beginPath(); ctx.arc(cx, cy, bs * (1.3 + ph * 3.2), 0, 7); ctx.strokeStyle = 'rgba(255,190,100,' + (0.32 * (1 - ph)) + ')'; ctx.lineWidth = 1.6; ctx.stroke(); }
    const sr = R * 0.2 * (1 + energy * 0.08 + beat * 0.07), sg = ctx.createRadialGradient(cx - sr * 0.3, cy - sr * 0.35, sr * 0.1, cx, cy, sr);
    sg.addColorStop(0, '#ffe2b0'); sg.addColorStop(0.45, '#f0a455'); sg.addColorStop(1, '#a8571f');
    ctx.beginPath(); ctx.arc(cx, cy, sr, 0, 7); ctx.fillStyle = sg;  ctx.fill(); 
    ctx.beginPath(); ctx.arc(cx, cy, sr * 1.28, 0, 7); ctx.strokeStyle = 'rgba(255,220,170,0.25)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx - sr * 0.25, cy - sr * 0.3, sr * 0.38, sr * 0.14, -0.5, 0, 7); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill();
    rings.forEach((r) => drawRing(r, false));
    // perle
    rings.forEach((r, ri) => { for (let b = 0; b < r.beads; b++) { const a = t * r.sp * (1 + energy) + (b / r.beads) * Math.PI * 2 + ri, [x, y, z] = pt(R, a, r.tilt + Math.sin(t * 0.3 + r.rot) * 0.12, r.rot + t * 0.12 * r.sp, r.ry, r.rx), s = 3.2 + z * 1.4; ctx.beginPath(); ctx.arc(cx + x, cy + y, s, 0, 7); ctx.fillStyle = '#ffe9c4';  ctx.fill();  ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(120,70,20,.7)'; ctx.stroke(); } });
    raf = requestAnimationFrame(frame);
  }
  resize(); addEventListener('resize', resize); raf = requestAnimationFrame(frame);
  return { setEnergy(v) { tgt = v; }, dispose() { cancelAnimationFrame(raf); removeEventListener('resize', resize); } };
}
