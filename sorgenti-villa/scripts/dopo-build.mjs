// Dopo la build: crea le pagine /privacy e 404 (stesso sito, titolo giusto) così GitHub Pages risponde bene.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const html = readFileSync("dist/index.html", "utf8");
mkdirSync("dist/privacy", { recursive: true });
const priv = html
  .replace(/<title>.*?<\/title>/, "<title>Informativa privacy | Jarvis su misura</title>")
  .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="Come Jarvis su misura tratta i dati che invii dal modulo di contatto." />')
  .replaceAll('https://jarvissumisura.com/"', 'https://jarvissumisura.com/privacy"')
  .replace('href="https://jarvissumisura.com/"', 'href="https://jarvissumisura.com/privacy"');
writeFileSync("dist/privacy/index.html", priv);
writeFileSync("dist/404.html", html);
console.log("dopo-build: privacy/index.html e 404.html creati");
