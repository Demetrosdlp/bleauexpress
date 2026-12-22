#!/usr/bin/env node
/*
 * Prépare les images du site (à lancer en local, ffmpeg requis) :
 *   node scripts/images.mjs
 * - photos-source/ -> assets/img/<slug>-<largeur>.webp (désaturées légèrement, recadrées 4:5 si portrait)
 * - logo, favicons, image Open Graph 1200x630
 * - assets/img/manifest.json (dimensions, lu par scripts/build.mjs)
 * photos-source/ n'est jamais publié (voir .gitignore).
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "photos-source");
const OUT = path.join(ROOT, "assets", "img");
fs.mkdirSync(OUT, { recursive: true });

const ff = (args) => execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...args], { stdio: "inherit" });
const probe = (f) => {
  const o = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:stream_side_data=rotation", "-of", "json", f]).toString();
  const s = JSON.parse(o).streams[0];
  const rot = Math.abs(Number(s.side_data_list?.[0]?.rotation || 0));
  return rot === 90 || rot === 270 ? { w: s.height, h: s.width } : { w: s.width, h: s.height };
};

const { photos } = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts", "images.json"), "utf8"));
const manifest = {};
for (const p of photos) {
  const file = path.join(SRC, p.src);
  if (!fs.existsSync(file)) { console.warn("absente :", p.src); continue; }
  const { w, h } = probe(file);
  // Portrait -> 4:5 ; paysage -> 3:2
  const ratio = h > w ? 5 / 4 : 2 / 3;
  let cw = w, ch = Math.round(w * ratio);
  if (ch > h) { ch = h; cw = Math.round(h / ratio); }
  const crop = `crop=${cw}:${ch}:(iw-${cw})/2:(ih-${ch})*0.55`;
  for (const width of p.widths) {
    const out = path.join(OUT, `${p.slug}-${width}.webp`);
    ff(["-i", file, "-vf", `${crop},scale=${width}:-2:flags=lanczos,gblur=sigma=${width > 480 ? 0.85 : 0.5},eq=saturation=0.82:contrast=1.03`, "-c:v", "libwebp", "-quality", "45", "-compression_level", "6", out]);
  }
  manifest[p.slug] = { ratio: ratio, widths: p.widths, ...(p.credit ? { credit: p.credit } : {}) };
  console.log("ok", p.slug);
}
fs.writeFileSync(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2));

/* Logo (voiture + coffre de toit, sans texte) + favicons */
const logo = path.join(SRC, "BLEAU_EXPRESS__2_-removebg-preview.png");
ff(["-i", logo, "-vf", "crop=480:260:10:110,scale=120:-2", "-c:v", "libwebp", "-quality", "85", path.join(OUT, "logo-bleauexpress.webp")]);
ff(["-i", logo, "-vf", "crop=480:260:10:110,scale=512:-2", path.join(OUT, "logo-bleauexpress.png")]);
/* Signature mail : 160x160, fond vert sauge */
ff(["-f", "lavfi", "-i", "color=0xB9C7A9:s=640x640", "-i", logo, "-filter_complex", "[1]crop=430:276:38:112,scale=564:-2:flags=lanczos[l];[0][l]overlay=(W-w)/2:(H-h)/2,scale=160:160:flags=lanczos,format=rgb24", "-frames:v", "1", path.join(OUT, "logo-signature.png")]);
ff(["-i", path.join(SRC, "BLEAU EXPRESS.png"), "-vf", "scale=180:180", path.join(ROOT, "assets", "apple-touch-icon.png")]);
ff(["-i", path.join(SRC, "BLEAU EXPRESS.png"), "-vf", "scale=48:48", path.join(ROOT, "assets", "favicon-48.png")]);

/* Image Open Graph 1200x630 : photo hero + logo texte en bas à gauche */
const hero = path.join(SRC, "Sessions_Grimpe", "IMG-20250720-WA0019.jpg");
ff(["-i", hero, "-i", path.join(SRC, "BLEAU_EXPRESS__1_-removebg-preview.png"), "-filter_complex",
  "[0]scale=1200:-2,crop=1200:630:0:(ih-630)*0.62,eq=saturation=0.82[bg];[1]scale=300:-2[lg];[bg][lg]overlay=24:H-h+30",
  "-q:v", "4", path.join(OUT, "og-bleauexpress.jpg")]);
console.log("Images prêtes.");
