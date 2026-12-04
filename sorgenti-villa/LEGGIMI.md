# Villa Jarvis — sorgenti del sito

Sito statico (React + Vite). Nessun servizio esterno: il modulo scrive nel Foglio Google di Manuel tramite Apps Script
(indirizzo in `src/routes/Home.tsx`, costante `MODULO_URL`).

Ricostruire: `npm install` poi `npm run build`. Prima della build copia la cartella `villa/` (film, voce, musica)
della radice del repo in `public/villa/`:  `cp -r ../villa public/villa`.
La cartella `dist/` che esce va copiata nella radice del repo (GitHub Pages pubblica la radice di `main`).
