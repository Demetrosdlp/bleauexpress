#!/usr/bin/env node
/*
 * Prévisualisation locale de _site/ (sans dépendance), comme GitHub Pages :
 *   node scripts/serve.mjs [port]   ->  http://localhost:8080
 * - /dossier -> redirection 301 vers /dossier/ ; /dossier/ -> index.html
 * - URL encodées (accents) décodées ; 404.html sinon.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "_site");
const PORT = Number(process.argv[2]) || 8080;
const CFG = JSON.parse(fs.readFileSync(path.join(ROOT, "..", "data", "site.json"), "utf8"));
const BASE = CFG.modeTest ? CFG.cheminTest.replace(/\/$/, "") : "";
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".woff2": "font/woff2" };

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(req.url.split("?")[0]); } catch { p = "/"; }
  if (BASE) {
    if (p === "/" ) { res.writeHead(302, { Location: BASE + "/" }); return res.end(); }
    if (p === BASE || p.startsWith(BASE + "/")) p = p.slice(BASE.length) || "/";
    else { res.writeHead(404, { "Content-Type": TYPES[".html"] }); return fs.createReadStream(path.join(ROOT, "404.html")).pipe(res); }
  }
  const f = path.normalize(path.join(ROOT, p));
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) {
    if (!p.endsWith("/")) { res.writeHead(301, { Location: encodeURI(BASE + p + "/") }); return res.end(); }
    const idx = path.join(f, "index.html");
    if (fs.existsSync(idx)) { res.writeHead(200, { "Content-Type": TYPES[".html"] }); return fs.createReadStream(idx).pipe(res); }
  } else if (fs.existsSync(f)) {
    res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-cache" });
    return fs.createReadStream(f).pipe(res);
  }
  res.writeHead(404, { "Content-Type": TYPES[".html"] });
  fs.createReadStream(path.join(ROOT, "404.html")).pipe(res);
}).listen(PORT, () => console.log(`BleauExpress -> http://localhost:${PORT}${BASE}/`));
