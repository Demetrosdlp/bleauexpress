#!/usr/bin/env node
/*
 * Build statique BleauExpress (Node >= 18, sans dépendance).
 *   node scripts/build.mjs            -> génère _site/
 *
 * Sources :
 *   data/tarifs.json        source UNIQUE des prix, horaires, stock, coordonnées
 *   data/desk.json          promos en cours, fermetures, bandeau, compteur (écrit par BleauExpress Desk)
 *   data/foret.json         date et état des accès en forêt (page Fermetures et risque incendie)
 *   content/{fr,en,de}/*.mjs contenu de chaque page (fonctions qui reçoivent les tarifs) ; de = 2 pages + commun.json
 *   src/css, src/js         styles et scripts (copiés tels quels)
 *   assets/                 polices, images (générées par scripts/images.mjs)
 *
 * Contrôles bloquants : <title> <= 60 car. et unique, meta description <= 155 car. et unique,
 * un seul <h1>, alt sur toutes les images, JSON-LD valide, liens internes existants.
 * Liste des [À COMPLÉTER] -> A-COMPLETER.md (généré).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "_site");
const SITE = "https://www.bleauexpress.fr";
const BUILD_DATE = new Date().toISOString().slice(0, 10);
const YEAR = new Date().getFullYear();

const T = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "tarifs.json"), "utf8"));
/* Réglage unique de lancement : data/site.json → modeTest */
const SITE_CFG = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "site.json"), "utf8"));
const TEST = SITE_CFG.modeTest === true;
const BASE = TEST ? SITE_CFG.cheminTest.replace(/\/$/, "") : "";
/* relais Google des demandes (Apps Script) : vide = pas de copie, et les mentions légales restent celles d'avant */
const COPIE = SITE_CFG.copieDemandes || "";
if (COPIE && !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(COPIE)) throw new Error("site.json : copieDemandes doit finir par /exec");
const IMGS = JSON.parse(fs.readFileSync(path.join(ROOT, "assets", "img", "manifest.json"), "utf8"));
const G = T.location.gares;
const C = T.contact;
/* ---------- data/desk.json : contrôlé ici, une valeur bizarre arrête le build (l'ancien site reste en ligne) ---------- */
const DESK = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "desk.json"), "utf8"));
{
  const iso = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s), txt = (s) => typeof s === "string" && s.length <= 160 && !/[\n\r]/.test(s), ko = (m) => { throw new Error("desk.json : " + m); };
  for (const p of DESK.promos) {
    if (!txt(p.nom) || !p.nom || /[*_~`]/.test(p.nom)) ko("nom de promo");
    if (!["%", "€"].includes(p.unite) || !(p.valeur > 0) || (p.unite === "%" && p.valeur > 90)) ko("réduction de « " + p.nom + " »");
    if (!["pads", "navette", "tout"].includes(p.cible) || !iso(p.debut) || !iso(p.fin) || p.fin < p.debut) ko("cible ou dates de « " + p.nom + " »");
    if (!Array.isArray(p.jours) || !p.jours.length || p.jours.some((j) => !(Number.isInteger(j) && j >= 0 && j <= 6)) || !(p.sejourMin >= 1)) ko("jours de « " + p.nom + " »");
    if (!txt(p.bandeau.fr) || !txt(p.bandeau.en)) ko("bandeau de « " + p.nom + " »");
  }
  DESK.promos = DESK.promos.filter((p) => p.fin >= BUILD_DATE); // déjà finie : ignorée
  if (!DESK.fermetures.every(iso)) ko("fermetures");
  if (!txt(DESK.bandeau.fr) || !txt(DESK.bandeau.en)) ko("bandeau");
  if (!/^[a-z0-9-]*$/.test(DESK.goatcounter)) ko("goatcounter");
}
/* Meilleure promo pour un prix unitaire (pads ou navette) : { promo, prix } ou null */
function promoPour(cible, prix) {
  let best = null;
  for (const p of DESK.promos) if (p.cible === "tout" || p.cible === cible) {
    const v = Math.round((p.unite === "%" ? prix * (1 - p.valeur / 100) : Math.max(0, prix - p.valeur)) * 100) / 100;
    if (v < prix && (!best || v < best.prix)) best = { promo: p, prix: v };
  }
  return best;
}
/* « du lundi au vendredi, séjours dès 2 jours, du 5 janvier au 28 février » */
function promoConditions(p, lang) {
  const fr = lang === "fr", de = lang === "de", J = fr ? ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"] : de ? ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"] : ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const js = [...new Set(p.jours)].sort(), suite = js.length > 2 && js.at(-1) - js[0] === js.length - 1, out = [];
  if (js.length < 7) out.push(suite ? (fr ? `du ${J[js[0]]} au ${J[js.at(-1)]}` : `${J[js[0]]} ${de ? "bis" : "to"} ${J[js.at(-1)]}`) : js.map((j) => J[j]).join(", "));
  if (p.sejourMin > 1) out.push(fr ? `séjours dès ${p.sejourMin} jours` : de ? `Aufenthalte ab ${p.sejourMin} Tagen` : `stays from ${p.sejourMin} days`);
  const d = (s) => new Date(s + "T12:00:00Z").toLocaleDateString(fr ? "fr-FR" : de ? "de-DE" : "en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).replace(/^1 /, fr ? "1er " : "1 ");
  out.push(fr ? `du ${d(p.debut)} au ${d(p.fin)}` : `${d(p.debut)} ${de ? "bis" : "to"} ${d(p.fin)}`);
  return out.join(", ");
}
/* ---------- data/foret.json : date « mise à jour le » et situation des accès (page Fermetures) ---------- */
const FORET = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "foret.json"), "utf8"));
if (!/^\d{4}-\d{2}-\d{2}$/.test(FORET.miseAJour) || isNaN(new Date(FORET.miseAJour))) throw new Error("foret.json : miseAJour doit être une date AAAA-MM-JJ");
if (!FORET.situation?.fr || !FORET.situation?.en) throw new Error("foret.json : situation.fr et situation.en sont obligatoires");
for (const k of ["date", "fin"]) if (!/^\d{4}-\d{2}-\d{2}$/.test(FORET.arrete?.[k])) throw new Error("foret.json : arrete." + k + " doit être une date AAAA-MM-JJ");
if (!/^[\w/-]+$/.test(FORET.arrete.numero || "")) throw new Error("foret.json : arrete.numero manquant");
if (typeof FORET.fermeturesActives !== "boolean" || !FORET.situationOuverte?.fr || !FORET.situationOuverte?.en) throw new Error("foret.json : fermeturesActives (true/false) et situationOuverte (fr, en) sont obligatoires");
for (const s of FORET.secteursFermes) if (!s.nom || typeof s.ferme !== "boolean" || !T.navette.destinations.some((d) => d.id === s.destination)) throw new Error("foret.json : spot « " + s.nom + " » (ferme = true/false, destination connue de tarifs.json)");
const FERMES = FORET.fermeturesActives ? FORET.secteursFermes.filter((s) => s.ferme) : [];
const spotFerme = (nom) => FERMES.find((s) => s.nom === nom && !s.partiel);
/* destination non réservable : tous ses spots suivis dans foret.json sont entièrement fermés */
const destFermee = (id) => { const l = FORET.secteursFermes.filter((s) => s.destination === id && !s.partiel); return l.length > 0 && l.every((s) => FERMES.includes(s)); };
const partieFermee = (id) => FERMES.find((s) => s.destination === id && s.partiel);
const libellePartie = (s, lang) => s.libelle?.[lang === "fr" ? "fr" : "en"] || s.nom + (lang === "fr" ? ", partie brûlée" : ", burnt part");
const DEST_OUVERTES = T.navette.destinations.filter((d) => !destFermee(d.id));
const H = T.navette.horaires;
if (!(T.remise_forfait >= 0 && T.remise_forfait < 100)) throw new Error("tarifs.json : remise_forfait doit être un nombre de 0 à 99 (en %)");
/* Raccourcis de prix utilisés dans les contenus */
const P = {
  melun: G["melun"].prix, bois: G["bois-le-roi"].prix, avon: G["fontainebleau-avon"].prix,
  min: Math.min(...Object.values(G).map((g) => g.prix)), max: Math.max(...Object.values(G).map((g) => g.prix)),
  option: T.location.optionBrosseTopo.prix,
  navette: Math.min(...DEST_OUVERTES.flatMap((d) => Object.values(d.prix))),
  navetteMax: Math.max(...DEST_OUVERTES.flatMap((d) => Object.values(d.prix))),
  hors: T.navette.supplementHorsHoraires, tard: T.navette.supplementRetourApres1930,
  pads: T.stock.crashPads, grimpeurs: T.navette.grimpeursMax,
  /* plusieurs jours : jour supplémentaire et prix d'un week-end (2 jours) par gare */
  supp_melun: G["melun"].jourSupplementaire, supp_bois: G["bois-le-roi"].jourSupplementaire, supp_avon: G["fontainebleau-avon"].jourSupplementaire,
  we_melun: G["melun"].prix + G["melun"].jourSupplementaire, we_bois: G["bois-le-roi"].prix + G["bois-le-roi"].jourSupplementaire, we_avon: G["fontainebleau-avon"].prix + G["fontainebleau-avon"].jourSupplementaire,
  joursMax: T.location.plusieursJours.joursMax,
  min_melun: G["melun"].trainDepuisParisMin, min_bois: G["bois-le-roi"].trainDepuisParisMin, min_avon: G["fontainebleau-avon"].trainDepuisParisMin
};

/* ---------- Routes (FR / EN) ---------- */
export const ROUTES = {
  home:        { fr: "/",                                     en: "/en/" },
  pilier:      { fr: "/location-crash-pad-fontainebleau/",    en: "/en/crash-pad-rental-fontainebleau/", de: "/de/crashpad-verleih-fontainebleau/" },
  paris:       { fr: "/location-crash-pad-paris/",            en: "/en/crash-pad-hire-paris/" },
  melun:       { fr: "/location-crash-pad-melun/",            en: "/en/crash-pad-rental-melun/" },
  boisleroi:   { fr: "/location-crash-pad-bois-le-roi/",      en: "/en/crash-pad-rental-bois-le-roi/" },
  avon:        { fr: "/location-crash-pad-fontainebleau-avon/", en: "/en/crash-pad-rental-fontainebleau-avon/" },
  navette:     { fr: "/navette-escalade-fontainebleau/",      en: "/en/bouldering-shuttle-fontainebleau/" },
  spots:       { fr: "/spots-escalade-fontainebleau/",        en: "/en/fontainebleau-bouldering-areas/" },
  responsable: { fr: "/grimper-responsable-bleau/",           en: "/en/responsible-climbing-fontainebleau/" },
  faq:         { fr: "/faq/",                                 en: "/en/faq/" },
  mission:     { fr: "/notre-mission/",                       en: "/en/our-mission/" },
  verger:      { fr: "/partenaires/le-verger-dulysse/",       en: "/en/partners/le-verger-dulysse/" },
  ressources:  { fr: "/ressources/",                          en: "/en/resources/" },
  contact:     { fr: "/contact/",                             en: "/en/contact/" },
  mentions:    { fr: "/mentions-legales/",                    en: "/en/legal-notice/" },
  cgv:         { fr: "/cgv/",                                 en: "/en/terms/" },
  guides:      { fr: "/guides/",                              en: "/en/guides/" },
  gSansVoiture:{ fr: "/guides/grimper-fontainebleau-sans-voiture/", en: "/en/guides/fontainebleau-bouldering-without-a-car/" },
  gDebuter:    { fr: "/guides/debuter-bloc-bleau/",           en: "/en/guides/first-time-bouldering-fontainebleau/", de: "/de/guides/bouldern-fontainebleau-anfaenger/" },
  gPads:       { fr: "/guides/combien-de-crash-pads/",        en: "/en/guides/how-many-crash-pads/" },
  gMeteo:      { fr: "/guides/quand-grimper-bleau-meteo/",    en: "/en/guides/best-time-bouldering-fontainebleau/" },
  gComparatif: { fr: "/guides/louer-crash-pad-paris-ou-gare/" },
  gTrain:      { en: "/en/guides/paris-to-fontainebleau-by-train/" },
  fermetures:  { fr: "/fermetures-risque-incendie/",          en: "/en/closures-fire-risk/" }
};
export const LANGS = ["fr", "en", "de"];
/* Lien interne : une page qui n'existe pas en allemand renvoie vers la version anglaise */
const R = (id, lang) => ROUTES[id][lang] || (lang === "de" ? ROUTES[id].en : undefined);
const langsOf = (id) => LANGS.filter((x) => ROUTES[id][x]);
/* Sélecteur de langue : page équivalente, sinon la plus proche */
const PROCHE = { gComparatif: { en: "paris" }, gTrain: { fr: "gSansVoiture" } };
const autreLangue = (id, x) => ROUTES[id][x] || ROUTES[PROCHE[id]?.[x] || (x === "de" ? "pilier" : "home")][x];
/* Pages qui doivent recevoir au moins 3 liens depuis le contenu d'autres pages */
const MAILLAGE = ["paris", "gMeteo", "gComparatif", "gTrain", "fermetures", "gSansVoiture", "gDebuter", "gPads", "pilier", "spots", "contact", "mission"];
/* Guides : titres courts (cartes, liens « À lire aussi ») */
export const GUIDES = {
  gSansVoiture: { fr: ["Grimper à Fontainebleau sans voiture", "Train depuis Paris, retrait du crash pad en gare, navette jusqu'aux blocs : la journée type."], en: ["Bouldering in Fontainebleau without a car", "Train from Paris, crash pad pick-up at the station, shuttle to the boulders: a typical day."] },
  gDebuter:     { fr: ["Débuter le bloc à Bleau", "Comprendre les circuits de couleur, choisir un secteur, le matériel à prévoir."], en: ["First time bouldering in Fontainebleau", "How the colour circuits work, picking an area, what to bring."] },
  gPads:        { fr: ["Combien de crash pads prendre ?", "Le bon nombre de pads selon ton groupe et les blocs, et ce que ça coûte."], en: ["How many crash pads do you need?", "The right number of pads for your group and the boulders, and what it costs."] },
  gMeteo:       { fr: ["Quand grimper à Bleau ?", "Saisons, chaleur, grès sec : choisir le bon jour et savoir quand renoncer."], en: ["Best time to climb in Fontainebleau", "Seasons, heat and dry sandstone: how to pick the right day, and when to stay off the rock."] },
  gComparatif:  { fr: ["Louer un crash pad à Paris ou en gare ?", "Magasin, salle, loueur sur place ou retrait en gare : les critères pour comparer."] },
  gTrain:       { en: ["From Paris to Fontainebleau by train", "Which train, which station, which ticket, and what happens when you get off."] }
};
/* Textes allemands des éléments communs, indexés par le texte anglais. Un oubli arrête le build. */
const DE = JSON.parse(fs.readFileSync(path.join(ROOT, "content", "de", "commun.json"), "utf8"));
function tr(lang, fr, en, de) {
  if (lang !== "de") return lang === "fr" ? fr : en;
  if (de !== undefined) return de;
  if (!(en in DE)) throw new Error("content/de/commun.json : traduction manquante pour « " + en + " »");
  return DE[en];
}
const STATION_PAGE = { melun: "melun", "bois-le-roi": "boisleroi", "fontainebleau-avon": "avon" };
const PAGE_STATION = { melun: "melun", boisleroi: "bois-le-roi", avon: "fontainebleau-avon" };

/* Anciennes URL Google Sites -> nouvelles (pages de redirection immédiate + canonical) */
const REDIRECTS = {
  "/accueil": "home",
  "/nos-services": "home",
  "/nos-services/location-crashpad": "pilier",
  "/nos-services/réserver-une-navette": "navette",
  "/fontainebleau": "spots",
  "/fontainebleau/les-différents-spots": "spots",
  "/faq/grimper-responsable-a-bleau": "responsable",
  "/partenaires": "verger"
};

/* ---------- Libellés communs ---------- */
const L = {
  fr: {
    locale: "fr_FR", name: "Français",
    nav: [["pilier", "Location crash pad"], ["navette", "Navette"], ["spots", "Spots"], ["guides", "Guides"], ["faq", "FAQ"], ["contact", "Contact"]],
    menu: "Menu", call: "Appeler", wa: "WhatsApp", book: "Réserver", bookFrom: `Réserver · dès ${P.min} €`,
    skip: "Aller au contenu", home: "Accueil", langGroup: "Langue",
    todo: "À COMPLÉTER", perDay: "/jour", from: "dès",
    footer: {
      tagline: "Location de crash pad & navette escalade à Fontainebleau, sans voiture.",
      rent: "Location", info: "Infos", contact: "Contact", hours: `Ouvert ${T.horaires.jours} · 8h–20h`,
      review: "★ Laisser un avis Google", legal: "Mentions légales", cgv: "CGV"
    }
  },
  en: {
    locale: "en_GB", name: "English",
    nav: [["pilier", "Crash pad rental"], ["navette", "Shuttle"], ["spots", "Fontainebleau bouldering"], ["guides", "Guides"], ["faq", "FAQ"], ["contact", "Contact"]],
    menu: "Menu", call: "Call", wa: "WhatsApp", book: "Book", bookFrom: `Book · from €${P.min}`,
    skip: "Skip to content", home: "Home", langGroup: "Language",
    todo: "À COMPLÉTER", perDay: "/day", from: "from",
    footer: {
      tagline: "Crash pad rental & bouldering shuttle in Fontainebleau, no car needed.",
      rent: "Rental", info: "Info", contact: "Contact", hours: "Open 7 days a week · 8am–8pm",
      review: "★ Leave a Google review", legal: "Legal notice", cgv: "Terms"
    }
  },
  /* Allemand : 2 pages traduites ; les autres liens (EN) mènent à la version anglaise */
  de: {
    locale: "de_DE", name: "Deutsch",
    nav: [["pilier", "Crashpad-Verleih"], ["gDebuter", "Bouldern für Anfänger"], ["navette", "Shuttle (EN)"], ["faq", "FAQ (EN)"], ["contact", "Kontakt (EN)"]],
    menu: "Menü", call: "Anrufen", wa: "WhatsApp", book: "Buchen", bookFrom: `Buchen · ab ${P.min} €`,
    skip: "Zum Inhalt springen", home: "Startseite", langGroup: "Sprache",
    todo: "À COMPLÉTER", perDay: "/Tag", from: "ab",
    footer: {
      tagline: "Crashpad-Verleih und Boulder-Shuttle in Fontainebleau, ganz ohne Auto.",
      rent: "Verleih", info: "Infos (Englisch)", contact: "Kontakt", hours: "Täglich geöffnet · 8–20 Uhr",
      review: "★ Google-Bewertung schreiben", legal: "Impressum (EN)", cgv: "AGB (EN)"
    }
  }
};

/* ---------- Utilitaires ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = (s) => String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const len = (s) => [...s].length;
const TODOS = [];

function makeCtx(lang, pageId) {
  const l = L[lang];
  const url = (id) => { const u = ROUTES[id] && R(id, lang); if (!u) throw new Error(`Route inconnue « ${id} » en ${lang} (${pageId})`); return u; };
  /* attribut hreflang quand le lien mène à une page dans une autre langue */
  const hl = (id) => (ROUTES[id][lang] ? "" : ' hreflang="en"');
  const eur = (n) => (lang === "en" ? `€${n}` : `${n} €`);
  const todo = (what) => { TODOS.push({ page: pageId, lang, what: strip(what) }); return `<mark class="todo">[À COMPLÉTER${what ? " : " + what : ""}]</mark>`; };
  const a = (id, label, cls = "") => `<a href="${url(id)}"${hl(id)}${cls ? ` class="${cls}"` : ""}>${label}</a>`;
  const versLangue = (id, x, label) => `<a href="${ROUTES[id][x]}" hreflang="${x}" lang="${x}">${label}</a>`;
  const ext = (href, label) => `<a href="${href}" rel="noopener" target="_blank">${label}</a>`;
  /* Pastilles : les NUMÉROS sont réservés aux secteurs navette (sector) ; gares = picto train (stnMark) ; un numéro passé à mark() devient une pastille sans numéro */
  const mark = (color, label) => /^\d+$/.test(String(label)) ? `<span class="mark mark-dot m-${color}" aria-hidden="true"></span>` : `<span class="mark m-${color}" aria-hidden="true">${label}</span>`;
  const sector = (n) => `<span class="mark m-black" aria-hidden="true">${n}</span>`;
  const TRAIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3" width="12" height="13" rx="3"/><path d="M6 10h12M9 20l-2 2M15 20l2 2M9.5 13h.01M14.5 13h.01"/></svg>';
  const img = (slug, alt, o = {}) => {
    const m = IMGS[slug];
    if (!m) throw new Error(`Image inconnue « ${slug} » (${pageId})`);
    if (!alt || !alt.trim()) throw new Error(`alt manquant pour ${slug} (${pageId})`);
    const ws = m.widths, w = 800, h = Math.round(800 * m.ratio);
    const srcset = ws.map((x) => `/assets/img/${slug}-${x}.webp ${x}w`).join(", ");
    return `<img src="/assets/img/${slug}-${ws.includes(800) ? 800 : ws[0]}.webp" srcset="${srcset}" sizes="${o.sizes || "(min-width: 900px) 560px, 100vw"}" width="${w}" height="${h}" alt="${esc(alt)}"${o.eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${o.cls ? ` class="${o.cls}"` : ""}>`;
  };
  const figure = (slug, alt, caption, o = {}) =>
    `<figure class="photo grain${o.cls ? " " + o.cls : ""}">${img(slug, alt, o)}${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
  const placeholder = (what) => { TODOS.push({ page: pageId, lang, what: "PHOTO À FOURNIR : " + strip(what) }); return `<figure class="photo-todo" role="img" aria-label="${esc(lang === "fr" ? "Emplacement photo : " + strip(what) : "Photo placeholder: " + strip(what))}"><span>📷 ${tr(lang, "Photo à fournir", "Photo to come")}<br><small>${what}</small></span></figure>`; };

  const STN_COLOR = { melun: "orange", "bois-le-roi": "blue", "fontainebleau-avon": "red" };
  const stnMark = (k) => `<span class="mark mark-stn m-${STN_COLOR[k]}" aria-hidden="true">${TRAIN}</span>`;
  const stationName = (k) => G[k].nom;

  /* Prix barré + prix promo ; après la date de fin, le script de bas de page remet le prix normal */
  const prixPromo = (cible, prix, avant = "") => {
    const b = promoPour(cible, prix), n = (x) => avant + (lang === "en" ? `€${x % 1 ? x.toFixed(2) : x}` : `${String(x % 1 ? x.toFixed(2) : x).replace(".", ",")} €`);
    return b ? `<span data-fin="${b.promo.fin}"><s>${n(prix)}</s> <ins>${n(b.prix)}</ins></span>` : avant + eur(prix);
  };
  const promoNote = (cible) => DESK.promos.filter((p) => p.cible === "tout" || p.cible === cible).map((p) => `<p class="topo-note promo-note" data-fin="${p.fin}">🏷️ <strong>${esc(p.nom)}</strong> ${tr(lang, ": prix barrés valables", "– reduced prices valid")} ${promoConditions(p, lang)}.</p>`).join("");
  const priceTable = (o = {}) => {
    const rows = T.location.ordreGares.map((k) => {
      const name = o.full === false ? stationName(k) : `<span class="g">${tr(lang, "Gare de ", "")}</span>${stationName(k)}${lang === "en" ? '<span class="g"> station</span>' : ""}`;
      const label = o.links ? `<a href="${url(STATION_PAGE[k])}"${hl(STATION_PAGE[k])}>${name}</a>` : name;
      return `<tr${o.highlight === k ? ' class="hl"' : ""}><th scope="row"><span class="lbl">${stnMark(k)}<span>${label}</span></span></th><td class="price">${prixPromo("pads", G[k].prix)}<small>${l.perDay}</small></td></tr>`;
    }).join("");
    const hk = o.highlight && G[o.highlight] ? o.highlight : null;
    const extra = `<tr class="extra"><th scope="row"><span class="lbl">${mark("white", "+")}<span>${tr(lang, "Séjour sur plusieurs jours", "Stay of several days")}<span class="sub">${tr(lang, "par jour supplémentaire : ", "per extra day: ")}${hk ? tr(lang, `même pad, un seul retrait et retour · week-end ${eur(G[hk].prix + G[hk].jourSupplementaire)}`, `same pad, one pick-up and return · weekend ${eur(G[hk].prix + G[hk].jourSupplementaire)}`, `ein Pad, eine Abholung, eine Rückgabe · Wochenende ${eur(G[hk].prix + G[hk].jourSupplementaire)}`) : T.location.ordreGares.map((k) => `${stationName(k)} +${eur(G[k].jourSupplementaire)}`).join(" · ")}</span></span></span></th><td class="price">${hk ? prixPromo("pads", G[hk].jourSupplementaire, "+") : (tr(lang, "dès +", "from +")) + eur(Math.min(...Object.values(G).map((g) => g.jourSupplementaire)))}</td></tr>`;
    const nav = o.navette === false ? "" : `<tr><th scope="row"><span class="lbl">${mark("black", "N")}<span>${tr(lang, "Navette", "Shuttle")}<span class="sub">${tr(lang, `aller-retour · prix par groupe (1 à ${P.grimpeurs})`, `return trip · price per group (1–${P.grimpeurs})`, `Hin- und Rückfahrt · Preis pro Gruppe (1–${P.grimpeurs})`)}</span></span></span></th><td class="price">${l.from} ${eur(P.navette)}</td></tr>`;
    const cap = tr(lang, "Crash pad · prix/jour, retrait en gare", "Crash pad · price per day, station pick-up");
    return `<table class="topo"><caption>${cap}</caption><tbody>${rows}${extra}${nav}</tbody></table>${promoNote("pads")}
<p class="topo-note">${tr(lang, `Sangle de portage incluse · option brosse + topo +${eur(P.option)}/jour · petit stock (${P.pads} pads) : réserve à l'avance`, `Carry strap included · brush + guidebook option +${eur(P.option)}/day · small stock (${P.pads} pads): book ahead`, `Tragegurt inklusive · Option Bürste + Topo +${eur(P.option)}/Tag · kleiner Bestand (${P.pads} Pads): früh buchen`)}</p>`;
  };

  const ICONS = {
    pad: '<path d="M8 18h30a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H8z"/><path d="M8 18v22M20 18v22M32 18v22"/><path d="M14 18c0-8 18-8 18 0"/>',
    train: '<rect x="13" y="6" width="26" height="28" rx="5"/><path d="M13 22h26M18 46l4-8M34 46l-4-8"/><circle cx="19" cy="28" r="1.5"/><circle cx="33" cy="28" r="1.5"/>',
    boulder: '<path d="M4 44c6-16 14-26 22-26s16 10 22 26z"/><path d="M14 44l6-9 5 4 5-10 8 15"/>',
    brush: '<path d="M10 40l18-18"/><rect x="26" y="8" width="16" height="16" rx="3" transform="rotate(45 34 16)"/><path d="M30 12l10 10M27 15l10 10M33 9l10 10"/>',
    topo: '<path d="M8 10h14a4 4 0 0 1 4 4v28a3 3 0 0 0-3-3H8zM44 10H30a4 4 0 0 0-4 4v28a3 3 0 0 1 3-3h15z"/><path d="M12 18h8M12 24h8M32 18h8M32 24h6"/>',
    van: '<path d="M4 34V18a4 4 0 0 1 4-4h22l10 10h6a2 2 0 0 1 2 2v8z"/><path d="M14 10h14v4H14z"/><circle cx="14" cy="36" r="4"/><circle cx="38" cy="36" r="4"/><path d="M30 14v10h10"/>',
    leaf: '<path d="M10 42C10 20 24 10 42 8c0 20-10 34-32 34z"/><path d="M10 42L30 22"/>',
    id: '<rect x="5" y="11" width="42" height="30" rx="4"/><circle cx="17" cy="23" r="5"/><path d="M9 35c1-5 4-7 8-7s7 2 8 7M31 21h10M31 28h10"/>',
    cal: '<rect x="7" y="10" width="38" height="34" rx="4"/><path d="M7 20h38M17 5v9M35 5v9M18 32l6 6 11-12"/>',
    clock: '<circle cx="26" cy="26" r="18"/><path d="M26 14v12l8 6"/>'
  };
  const icon = (n, cls = "picto") => `<svg class="${cls}" viewBox="0 0 52 52" aria-hidden="true">${ICONS[n]}</svg>`;

  const ICON_PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>';
  const ICON_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>';
  const bookAttrs = (o = {}) => `href="${url("contact")}#reserver" data-book${o.station ? ` data-station="${o.station}"` : ""}${o.navette ? " data-navette" : ""}${o.dest ? ` data-dest="${o.dest}"` : ""}`;
  const bookBtn = (label, o = {}) => `<a class="btn btn-main${o.cls ? " " + o.cls : ""}" ${bookAttrs(o)}>${label || (tr(lang, "Réserver", "Book now"))}</a>`;
  const waBtn = (label) => `<a class="btn btn-wa" href="${C.whatsapp}" rel="noopener">${ICON_WA}${label || "WhatsApp"}</a>`;
  const callBtn = () => `<a class="btn btn-ghost" href="tel:${C.telLien}">${ICON_PHONE}${lang === "fr" ? C.telAffiche : C.telInternational}</a>`;
  const ctas = (o = {}) => `<div class="cta">${bookBtn(o.label, o)}${waBtn()}</div><p class="cta-alt">${tr(lang, `ou appelle le <a href="tel:${C.telLien}">${C.telAffiche}</a> (7j/7, 8h–20h)`, `or call <a href="tel:${C.telLien}">${C.telInternational}</a> (7 days a week, 8am–8pm) · we speak English on WhatsApp and on the phone`, `oder ruf an: <a href="tel:${C.telLien}">${C.telInternational}</a> (täglich 8–20 Uhr) · Buchungsformular, WhatsApp und Telefon auf Englisch`)}</p>`;

  const trainLine = (k) => {
    const ks = k ? [k] : T.location.ordreGares;
    const parts = ks.map((s) => `${stationName(s)} ≈ ${G[s].trainDepuisParisMin} min`).join(" · ");
    return `<p class="train">${icon("train", "picto-s")}<span><b>${tr(lang, "Depuis Paris Gare de Lyon, ligne R sans changement :", "From Paris Gare de Lyon, line R, no change:")}</b><br>${parts} <a href="https://www.transilien.com/fr/page-lignes/ligne-r" rel="noopener" target="_blank" class="small">${tr(lang, "(horaires sur transilien.com)", "(timetables on transilien.com)")}</a></span></p>`;
  };

  const stationCards = (except) => `<div class="cards cards-3">${T.location.ordreGares.filter((k) => k !== except).map((k) => {
    return `<a class="card" href="${url(STATION_PAGE[k])}"><span class="card-top">${stnMark(k)}<b class="mono">${eur(G[k].prix)}${l.perDay}</b></span><span class="card-t">${lang === "fr" ? `Location crash pad ${stationName(k)}` : `Crash pad rental ${stationName(k)}`}</span><span class="card-s">${lang === "fr" ? `Retrait ${G[k].nomGare} · train ≈ ${G[k].trainDepuisParisMin} min depuis Paris` : `Pick-up at ${stationName(k)} station · ≈ ${G[k].trainDepuisParisMin} min by train from Paris`}</span></a>`;
  }).join("")}</div>`;

  const SPOTS = [
    ["Bas Cuvier", 120, 150], ["Apremont", 150, 205], ["Rocher Canon", 250, 138], ["Gorges de Franchard", 160, 275],
    ["Rocher St-Germain", 225, 192], ["Calvaire", 262, 250], ["Trois Pignons", 60, 330]
  ];
  const map = () => `<figure class="map-box">
<svg viewBox="0 0 520 420" role="img" aria-labelledby="map-t-${lang}">
<title id="map-t-${lang}">${tr(lang, "Carte schématique : la ligne R depuis Paris dessert les gares de Melun, Bois-le-Roi et Fontainebleau-Avon, en bordure de la forêt de Fontainebleau. La navette BleauExpress relie les trois gares aux sites de bloc ouverts.", "Schematic map: line R from Paris serves Melun, Bois-le-Roi and Fontainebleau-Avon stations, on the edge of the Fontainebleau forest. The BleauExpress shuttle links all three stations to the open bouldering areas.")}</title>
<defs><filter id="hand-${lang}"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>
<pattern id="trees-${lang}" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M8 3l4 8H4z" fill="none" stroke="#2e5e32" stroke-width="1" opacity=".5"/></pattern></defs>
<g filter="url(#hand-${lang})" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
<path d="M30 150 C50 95 150 80 230 110 C300 135 330 190 345 250 C360 320 300 385 210 390 C120 395 40 360 28 290 C20 240 22 190 30 150Z" fill="url(#trees-${lang})" stroke="#2e5e32" stroke-width="2.2"/>
<path d="M300 20 C340 80 400 110 390 170 C380 230 440 270 470 330 C485 360 490 390 505 410" stroke="#1d5aa6" stroke-width="2.5" opacity=".6"/>
<path d="M360 0 L350 60 L372 135 L330 220" stroke-width="3"/><path d="M360 0 L350 60 L372 135 L330 220" stroke-width="10" stroke-dasharray="1.5 9" opacity=".8"/>
<path d="M350 60 C300 90 200 110 140 140 M372 135 C330 150 300 150 278 150 M330 220 C290 230 230 250 180 268" stroke="#e2621b" stroke-width="2" stroke-dasharray="6 6" opacity=".9"/>
</g>
<g font-family="Courier Prime, monospace" font-size="14" font-weight="700" fill="currentColor">
<text x="368" y="22">↑ Paris</text>
<circle cx="350" cy="60" r="9" fill="#e2621b" stroke="currentColor" stroke-width="2"/><text x="366" y="65">Melun</text>
<circle cx="372" cy="135" r="9" fill="#1d5aa6" stroke="currentColor" stroke-width="2"/><text x="388" y="140">Bois-le-Roi</text>
<circle cx="330" cy="220" r="9" fill="#c22f26" stroke="currentColor" stroke-width="2"/><text x="346" y="225">Fontainebleau</text><text x="346" y="241">-Avon</text>
</g>
<g font-family="Alegreya, Georgia, serif" font-size="14" font-weight="800" fill="currentColor">
${SPOTS.map(([n, x, y]) => `<path d="M${x} ${y} l7-12 7 12z" fill="#d8c6a0" stroke="currentColor" stroke-width="1.6"/><text x="${x - 30}" y="${y + 20}">${n}</text>`).join("\n")}
</g>
<g font-family="Courier Prime, monospace" font-size="12" fill="currentColor"><path d="M410 372 h30" stroke="#e2621b" stroke-width="2" stroke-dasharray="6 6"/><text x="446" y="376">${tr(lang, "navette", "shuttle")}</text>
<g transform="translate(480 330)" text-anchor="middle"><path d="M0-22 L5 0 L0-6 L-5 0Z"/><text y="14">N</text></g></g>
</svg>
<figcaption class="map-legend">${tr(lang, "Schéma dessiné à la main, pas à l'échelle, positions indicatives. Les spots ouverts sont accessibles en navette depuis les 3 gares.", "Hand-drawn sketch, not to scale, approximate positions. Open areas are reachable by shuttle from all 3 stations.")}</figcaption>
</figure>`;

  /* Navette : grille gare × destination (data/tarifs.json → navette.destinations) */
  const DEST = T.navette.destinations;
  const dest = (id) => { const d = DEST.find((x) => x.id === id); if (!d) throw new Error(`Destination navette inconnue « ${id} » (${pageId})`); return d; };
  const shuttleFrom = (id) => Math.min(...Object.values(dest(id).prix));
  /* « 35 € par groupe, aller-retour, depuis les 3 gares » si le prix est le même partout,
     sinon « 25 € depuis Melun et Bois-le-Roi, 30 € depuis Fontainebleau-Avon (par groupe, aller-retour) » */
  const shuttlePriceText = (id) => {
    const d = dest(id), by = new Map();
    for (const k of T.location.ordreGares) { const p = d.prix[k]; if (!by.has(p)) by.set(p, []); by.get(p).push(G[k].nom); }
    const and = (xs) => xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + (tr(lang, " et ", " and ")) + xs.at(-1);
    if (by.size === 1) { const [p] = by.keys(); return lang === "fr" ? `${eur(p)} par groupe, aller-retour, depuis les 3 gares` : `${eur(p)} per group, return trip, from all 3 stations`; }
    return [...by].sort((a, b) => a[0] - b[0]).map(([p, ns]) => lang === "fr" ? `${eur(p)} depuis ${and(ns)}` : `${eur(p)} from ${and(ns)}`).join(", ") + (tr(lang, " (par groupe, aller-retour)", " (per group, return trip)"));
  };
  const dec = (n) => { const v = Math.round(n * 100) / 100; const s = Number.isInteger(v) ? String(v) : v.toFixed(2); return lang === "en" ? s : s.replace(".", ","); };
  const eurDec = (n) => (lang === "en" ? `€${dec(n)}` : `${dec(n)} €`);
  /* Fermetures (data/foret.json) */
  const jourLong = (iso) => new Date(iso + "T12:00:00Z").toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).replace(/^1 /, lang === "fr" ? "1er " : "1 ");
  const nomPartie = (s) => libellePartie(s, lang);
  const texteFerme = () => lang === "fr" ? `Fermé — arrêté préfectoral jusqu'au ${jourLong(FORET.arrete.fin)}` : `Closed — prefect's order until ${jourLong(FORET.arrete.fin)}`;
  const lienFerme = () => `<a class="ferme" href="${url("fermetures")}">${texteFerme()}</a>`;
  /* « (fermé) » après un nom de spot dans une phrase ; vide quand le spot est ouvert */
  const siFerme = (nom) => spotFerme(nom) ? ` (<a href="${url("fermetures")}">${tr(lang, "fermé", "closed")}</a>)` : "";
  const ligneFermee = (nom, n) => `<tr class="off"><th scope="row">${nom}</th><td colspan="${n}">${lienFerme()}</td></tr>`;
  const listeFermes = () => FERMES.map((s) => s.partiel ? `${nomPartie(s)}${s.parties?.length ? " (" + s.parties.join(", ") + ")" : ""}` : s.nom);
  const shuttleGrid = () => {
    const short = { melun: "Melun", "bois-le-roi": "Bois-<br>le-Roi", "fontainebleau-avon": "Fontaine-<br>bleau-Avon" };
    const cols = T.location.ordreGares;
    const body = [1, 2, 3, 4].map((n) => {
      const ds = DEST.filter((d) => d.secteur === n);
      if (!ds.length) return "";
      return `<tbody><tr class="sect"><th colspan="${cols.length + 1}" scope="rowgroup"><span class="lbl">${sector(n)}<span>${tr(lang, "Secteur", "Zone")} ${n}</span></span></th></tr>${ds.map((d) => (destFermee(d.id) ? ligneFermee(d.nom, cols.length) : `<tr><th scope="row">${d.nom}</th>${cols.map((k) => `<td class="price">${prixPromo("navette", d.prix[k])}</td>`).join("")}</tr>`) + (partieFermee(d.id) ? ligneFermee(nomPartie(partieFermee(d.id)), cols.length) : "")).join("")}</tbody>`;
    }).join("");
    return `<div class="topo-scroll"><table class="topo topo-grid"><caption>${lang === "fr" ? `Navette · prix par groupe (1 à ${P.grimpeurs} grimpeurs), aller-retour, selon la gare de départ` : `Shuttle · price per group (1–${P.grimpeurs} climbers), return trip, by departure station`}</caption>
<thead><tr><th scope="col">${tr(lang, "Spot", "Area")}</th>${cols.map((k) => `<th scope="col" class="price">${short[k]}</th>`).join("")}</tr></thead>${body}</table></div>${promoNote("navette")}`;
  };
  const mapsUrl = (k) => `https://www.google.com/maps/search/?api=1&query=${G[k].rdv.lat},${G[k].rdv.lng}`;
  const rdvLink = (k) => `<a class="maps" href="${mapsUrl(k)}" rel="noopener" target="_blank">📍 ${tr(lang, "Ouvrir dans Google Maps", "Open in Google Maps")}</a> <span class="mono small">(${G[k].rdv.lat}, ${G[k].rdv.lng})</span>`;

  /* Bloc « Le jour J » des pages gares : rendez-vous, train, spots OUVERTS desservis (tarifs.json + foret.json) */
  const RDV = {
    melun: ["sortie arrière de la gare", "rear exit of the station"],
    "bois-le-roi": ["sortie arrière de la gare, côté parking", "rear exit of the station, car park side"],
    "fontainebleau-avon": ["au point GPS indiqué ici ; je te confirme l'endroit exact par message à la réservation", "at this GPS point; I confirm the exact spot by message when you book"]
  };
  const jourJ = (k) => {
    const nom = stationName(k), lignes = lang === "fr" ? G[k].lignes : G[k].lignes.replace("(et RER D)", "(and RER D)");
    const rows = DEST_OUVERTES.map((d) => `<tr><th scope="row"><span class="lbl">${sector(d.secteur)}<span>${d.nom}${partieFermee(d.id) ? `<span class="sub">${tr(lang, "secteurs ouverts uniquement", "open sectors only")}</span>` : ""}</span></span></th><td class="price">${prixPromo("navette", d.prix[k])}</td></tr>`).join("");
    return `<section id="jour-j">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("orange", tr(lang, "J", "D"))}<h2>${tr(lang, `Le jour J à la gare de ${nom}`, `On the day at ${nom} station`)}</h2></div>
      <ul>
        <li><strong>${tr(lang, "Rendez-vous :", "Meeting point:")}</strong> ${RDV[k][lang === "fr" ? 0 : 1]}. ${rdvLink(k)}</li>
        <li><strong>${tr(lang, "Train depuis Paris Gare de Lyon :", "Train from Paris Gare de Lyon:")}</strong> ≈ ${G[k].trainDepuisParisMin} min, ${lignes}. ${tr(lang, "Vérifie l'horaire du jour, aller et retour, avant de partir.", "Check that day's times, both ways, before you leave.")}</li>
        <li><strong>${tr(lang, "Remise du pad :", "Pad pick-up:")}</strong> ${tr(lang, "à l'heure convenue, entre 8h et 20h. Tu montres une pièce d'identité, sans caution en argent, et tu repars avec le pad et sa sangle.", "at the time we agreed, between 8am and 8pm. Show an ID, no cash deposit, and you leave with the pad and its strap.")}</li>
        <li><strong>${tr(lang, "Navette, si tu l'as réservée :", "Shuttle, if you booked it:")}</strong> ${tr(lang, "aller entre 8h et 11h ou entre 14h et 16h, retour à la gare entre 16h30 et 19h30.", "outbound 8–11am or 2–4pm, back to the station 4:30–7:30pm.")}</li>
        <li><strong>${tr(lang, "Train en retard ?", "Train delayed?")}</strong> ${tr(lang, `Préviens-moi sur WhatsApp ou au <a href="tel:${C.telLien}">${C.telAffiche}</a>, on ajuste l'heure au mieux.`, `Message me on WhatsApp or call <a href="tel:${C.telLien}">${C.telInternational}</a> and we'll adjust the time as best we can.`)}</li>
      </ul>
      <p>${tr(lang, `Une question avant de venir ? Passe par la page ${a("contact", "contact et réservation")}, ou lis ${a("mission", "qui je suis")}.`, `Any questions before you travel? See ${a("contact", "contact & booking")}, or read ${a("mission", "who I am")}.`)}</p>
    </div>
    <div>
      <table class="topo"><caption>${tr(lang, `Secteurs ouverts desservis depuis ${nom} · prix par groupe (1 à ${P.grimpeurs}), aller-retour`, `Open areas served from ${nom} · price per group (1–${P.grimpeurs}), return trip`)}</caption><tbody>${rows}</tbody></table>${promoNote("navette")}
      <p class="topo-note">${tr(lang, `État des accès au ${foretDate} : ${a("fermetures", "fermetures et risque incendie")}.`, `Access status as of ${foretDate}: ${a("fermetures", "closures and fire risk")}.`)}</p>
    </div>
  </div>
</section>`;
  };

  /* Les 4 arguments : sous le H1 de l'accueil et de la page pilier */
  const usps = () => `<ul class="usps">${[
    ["train", tr(lang, "Retrait en gare", "Station pick-up", "Abholung am Bahnhof"), T.location.ordreGares.map(stationName).join(", ")],
    ["van", tr(lang, "Navette jusqu'aux blocs", "Shuttle to the boulders", "Shuttle zu den Blöcken"), tr(lang, `dès ${eur(P.navette)} par groupe, aller-retour`, `from ${eur(P.navette)} per group, return`, `ab ${eur(P.navette)} pro Gruppe, hin und zurück`)],
    ["id", tr(lang, "Pas de caution en argent", "No cash deposit", "Keine Geldkaution"), tr(lang, "une pièce d'identité suffit", "just show an ID", "Ausweis genügt")],
    ["cal", tr(lang, "Annulation gratuite", "Free cancellation", "Kostenlos stornierbar"), tr(lang, "par simple message", "just send a message", "eine Nachricht genügt")]
  ].map(([i, t, d]) => `<li>${icon(i)}<span><b>${t}</b><small>${d}</small></span></li>`).join("")}</ul>`;
  const CARTE_ONF = "https://www.onf.fr/vivre-la-foret/enjeux-foret/feux-foret/+/2d9a::foret-de-fontainebleau-carte-des-sentiers-et-routes-forestieres-accessibles.html";
  const foretDate = jourLong(FORET.miseAJour);
  const fireNote = () => !FERMES.length ? "" : `<div class="callout warn"><p><strong>${tr(lang, "Secteurs fermés après les incendies de juillet 2026.", "Areas closed after the July 2026 fires.")}</strong> ${tr(lang, `Accès interdit par arrêté préfectoral jusqu'au ${jourLong(FORET.arrete.fin)} : ${FERMES.map((s) => s.partiel ? nomPartie(s) : s.nom).join(" ; ")}. Les autres spots de la navette restent réservables. Le détail :`, `Off limits by order of the prefect until ${jourLong(FORET.arrete.fin)}: ${FERMES.map((s) => s.partiel ? nomPartie(s) : s.nom).join("; ")}. You can still book the shuttle to the other areas. Details:`)} ${a("fermetures", tr(lang, "fermetures et risque incendie", "closures and fire risk"))}.</p></div>`;

  const guideCards = (except) => `<div class="cards cards-3">${Object.entries(GUIDES).filter(([id, g]) => id !== except && g[lang]).map(([id, g]) => `<a class="card" href="${url(id)}"><span class="card-top">${mark("black", "G")}<b class="mono">${tr(lang, "Guide", "Guide")}</b></span><span class="card-t">${g[lang][0]}</span><span class="card-s">${g[lang][1]}</span></a>`).join("")}</div>`;
  const related = (ids, title) => `<nav class="related" aria-label="${title || (tr(lang, "À voir aussi", "See also"))}"><h2 class="h-small">${title || (tr(lang, "À voir aussi", "See also"))}</h2><ul>${ids.map(([id, label]) => `<li>${a(id, label)}</li>`).join("")}</ul></nav>`;

  return { lang, l, T, P, goatcounter: DESK.goatcounter, copie: !!COPIE, G, C, url, a, ext, eur, todo, mark, img, figure, placeholder, priceTable, icon, bookBtn, bookAttrs, waBtn, callBtn, ctas, trainLine, stationCards, map, related, usps, fireNote, spotFerme, partieFermee, nomPartie, lienFerme, siFerme, listeFermes, jourLong, FERMES, foretDate, FORET, CARTE_ONF, versLangue, guideCards, GUIDES, sector, stnMark, shuttlePriceText, shuttleGrid, shuttleFrom, dest, DEST, dec, eurDec, mapsUrl, rdvLink, jourJ, destFermee, PAGE_STATION, ICON_PHONE, ICON_WA, esc };
}

/* ---------- JSON-LD ---------- */
const BIZ_ID = SITE + "/#business";
function business(lang) {
  return {
    "@type": ["SportingGoodsStore"],
    "@id": BIZ_ID,
    name: C.nom,
    description: tr(lang, "Location de crash pads à la journée avec retrait en gare (Melun, Bois-le-Roi, Fontainebleau-Avon) et navette escalade privatisée jusqu'aux blocs de la forêt de Fontainebleau.", "Daily crash pad rental with pick-up at Melun, Bois-le-Roi or Fontainebleau-Avon train stations, and a private bouldering shuttle to the Fontainebleau forest."),
    url: SITE + "/",
    telephone: C.telInternational.replace(/\s/g, ""),
    email: C.email,
    image: SITE + "/assets/img/og-bleauexpress.jpg",
    logo: SITE + "/assets/img/logo-bleauexpress.png",
    address: { "@type": "PostalAddress", postalCode: C.adresse.cp, addressLocality: C.adresse.ville, addressRegion: "Île-de-France", addressCountry: C.adresse.pays },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: T.horaires.ouverture, closes: T.horaires.fermeture }],
    areaServed: ["Melun", "Bois-le-Roi", "Fontainebleau", "Avon"].map((n) => ({ "@type": "City", name: n })),
    priceRange: `${P.min} € – ${P.max} €`,
    currenciesAccepted: "EUR",
    sameAs: [C.instagram, C.facebook, C.googleMaps],
    identifier: { "@type": "PropertyValue", propertyID: "SIRET", value: C.siret }
  };
}
function rentalService(lang, only) {
  const keys = only ? [only] : T.location.ordreGares;
  return {
    "@type": "Service", "@id": SITE + R("pilier", lang) + (only ? "#service-" + only : "#service"),
    serviceType: tr(lang, "Location de crash pad", "Crash pad rental"),
    name: tr(lang, `Location de crash pad${only ? " – " + G[only].nomGare : " à Fontainebleau"}`, `Crash pad rental${only ? " – " + G[only].nom + " station" : " in Fontainebleau"}`, "Crashpad-Verleih in Fontainebleau"),
    provider: { "@id": BIZ_ID },
    areaServed: keys.map((k) => ({ "@type": "City", name: G[k].nom })),
    offers: keys.map((k) => ({
      "@type": "Offer", name: tr(lang, `Crash pad à la journée, retrait ${G[k].nomGare}`, `Daily crash pad, pick-up at ${G[k].nom} station`, `Crashpad pro Tag, Abholung am Bahnhof ${G[k].nom}`),
      price: G[k].prix, priceCurrency: "EUR", availability: "https://schema.org/LimitedAvailability",
      priceSpecification: [
        { "@type": "UnitPriceSpecification", name: tr(lang, "Premier jour", "First day"), price: G[k].prix, priceCurrency: "EUR", unitCode: "DAY", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "DAY" } },
        { "@type": "UnitPriceSpecification", name: tr(lang, "Jour supplémentaire", "Extra day"), price: G[k].jourSupplementaire, priceCurrency: "EUR", unitCode: "DAY", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "DAY" } }
      ],
      url: SITE + R(STATION_PAGE[k], lang),
      availableAtOrFrom: { "@type": "Place", name: tr(lang, `Point de rendez-vous BleauExpress, ${G[k].nomGare}`, `BleauExpress meeting point, ${G[k].nom} station`, `BleauExpress-Treffpunkt, Bahnhof ${G[k].nom}`), geo: { "@type": "GeoCoordinates", latitude: G[k].rdv.lat, longitude: G[k].rdv.lng }, hasMap: `https://www.google.com/maps/search/?api=1&query=${G[k].rdv.lat},${G[k].rdv.lng}` }
    })).concat([{ "@type": "Offer", name: tr(lang, "Option brosse + topo", "Brush + guidebook option"), price: P.option, priceCurrency: "EUR", priceSpecification: { "@type": "UnitPriceSpecification", price: P.option, priceCurrency: "EUR", unitCode: "DAY" } }])
  };
}
function shuttleService(lang, only) {
  const prix = DEST_OUVERTES.flatMap((d) => only ? [d.prix[only]] : Object.values(d.prix));
  return {
    "@type": "Service", "@id": SITE + R("navette", lang) + (only ? "#service-" + only : "#service"),
    serviceType: tr(lang, "Navette escalade", "Bouldering shuttle"),
    name: tr(lang, `Navette escalade ${only ? G[only].nomGare : "gare"} → blocs de Fontainebleau`, `Bouldering shuttle ${only ? G[only].nom + " station" : "station"} → Fontainebleau boulders`),
    provider: { "@id": BIZ_ID },
    areaServed: ["Melun", "Bois-le-Roi", "Fontainebleau", "Avon"].map((n) => ({ "@type": "City", name: n })),
    offers: { "@type": "AggregateOffer", priceCurrency: "EUR", lowPrice: Math.min(...prix), highPrice: Math.max(...prix), offerCount: prix.length, availability: "https://schema.org/LimitedAvailability", description: lang === "fr" ? `Prix par groupe (1 à ${P.grimpeurs} grimpeurs), aller-retour, selon la gare et le spot` : `Price per group (1–${P.grimpeurs} climbers), return trip, depending on station and area`, url: SITE + R("navette", lang) }
  };
}

/* ---------- Gabarit ---------- */
const CSS_VER = Date.now().toString(36);
/* CSS inliné dans chaque page (évite une requête bloquante ; GitHub Pages compresse en gzip) */
const CSS_INLINE = fs.readFileSync(path.join(ROOT, "src", "css", "site.css"), "utf8")
  .replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*\n\s*/g, "").replace(/\s*([{};])\s*/g, "$1");
function layout(lang, id, page) {
  const l = L[lang], ctx = makeCtx(lang, id);
  const canonical = SITE + R(id, lang);
  const graph = [business(lang)];
  if (id === "home") graph.push({ "@type": "WebSite", "@id": SITE + "/#website", url: SITE + "/", name: "BleauExpress", inLanguage: LANGS, publisher: { "@id": BIZ_ID } });
  for (const s of page.schema || []) {
    if (s === "location") graph.push(rentalService(lang));
    else if (s === "navette") graph.push(shuttleService(lang));
    else if (s.startsWith("station:")) graph.push(rentalService(lang, s.slice(8)), shuttleService(lang, s.slice(8)));
  }
  if (page.article) graph.push({
    "@type": "Article", "@id": canonical + "#article", headline: strip(page.h1), description: page.description, inLanguage: lang,
    mainEntityOfPage: canonical, image: SITE + "/assets/img/og-bleauexpress.jpg",
    datePublished: page.article.published, dateModified: page.article.modified || page.article.published,
    author: { "@type": "Person", name: "Matteo Delaportas", url: SITE + R("mission", lang) }, publisher: { "@id": BIZ_ID }
  });
  if (page.faq) graph.push({ "@type": "FAQPage", "@id": canonical + "#faq", mainEntity: page.faq.filter((f) => !/class="todo"/.test(f.a)).map((f) => ({ "@type": "Question", name: strip(f.q), acceptedAnswer: { "@type": "Answer", text: strip(f.a) } })) });
  if (id !== "home") {
    const crumbs = [["home", l.home], ...(page.crumbs || []), [id, page.crumb || strip(page.h1)]];
    graph.push({ "@type": "BreadcrumbList", itemListElement: crumbs.map(([cid, name], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + R(cid, lang) })) });
    page.crumbsHtml = `<nav class="crumbs wrap" aria-label="${tr(lang, "Fil d'Ariane", "Breadcrumb")}"><ol>${crumbs.map(([cid, name], i) => i === crumbs.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${R(cid, lang)}">${esc(name)}</a></li>`).join("")}</ol></nav>`;
  }
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  const nav = l.nav.map(([nid, label]) => `<a href="${R(nid, lang)}"${nid === id ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  const ogImg = SITE + "/assets/img/og-bleauexpress.jpg";
  const noindex = TEST ? '\n<meta name="robots" content="noindex, nofollow">' : page.noindex ? '\n<meta name="robots" content="noindex, follow">' : "";
  /* réservation : pas de version allemande (le desk lit les messages FR et EN) */
  const bkLang = lang === "de" ? "en" : lang;
  const bookingCfg = JSON.stringify({
    lang: bkLang, copy: TEST ? "" : COPIE,
    /* pas wa.me : sa redirection remplace les émojis par « � » */
    waSend: "https://api.whatsapp.com/send?phone=" + C.telLien.replace(/\D/g, ""),
    stations: T.location.ordreGares.map((k) => ({ id: k, name: G[k].nom, price: G[k].prix, extra: G[k].jourSupplementaire })),
    maxDays: P.joursMax,
    promos: DESK.promos.map(({ nom, unite, valeur, cible, debut, fin, jours, sejourMin }) => ({ nom, unite, valeur, cible, debut, fin, jours, sejourMin })),
    closed: DESK.fermetures, spotsFermes: FERMES.length > 0,
    option: P.option, maxPads: P.pads, maxClimbers: P.grimpeurs,
    discount: T.remise_forfait, discountMinDays: T.remise_forfait_jours_min,
    hours: {
      step: T.reservation.pasMinutes, stationList: T.reservation.heuresGare, outList: H.aller.liste, backList: H.retour.liste,
      stdOut: H.aller.standards, stdBack: H.retour.standards, early: P.hors, late: P.tard,
      earlyBefore: H.supplementSiDepartAvant, requestBefore: H.surDemandeSiDepartAvant, lateAfter: H.supplementSiRetourApres
    },
    dest: T.navette.destinations.map((d) => ({ id: d.id, name: d.nom, court: d.nom.replace(/\s*\(.*\)$/, ""), secteur: d.secteur, prix: d.prix, ferme: destFermee(d.id), partie: partieFermee(d.id) ? libellePartie(partieFermee(d.id), bkLang) : undefined }))
  });

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">${noindex}
<link rel="canonical" href="${canonical}">
${langsOf(id).map((x) => `<link rel="alternate" hreflang="${x}" href="${SITE + ROUTES[id][x]}">\n`).join("")}<link rel="alternate" hreflang="x-default" href="${SITE + (ROUTES[id].fr || ROUTES[id].en)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="BleauExpress">
<meta property="og:locale" content="${l.locale}">
${langsOf(id).filter((x) => x !== lang).map((x) => `<meta property="og:locale:alternate" content="${L[x].locale}">\n`).join("")}<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImg}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${tr(lang, "Crash pad BleauExpress au pied d'un bloc de grès, forêt de Fontainebleau", "BleauExpress crash pad at the foot of a sandstone boulder, Fontainebleau forest")}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${ogImg}">
<meta name="theme-color" content="#f4eedf">
<link rel="icon" href="/assets/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/alegreya-800-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/source-sans-3-var-latin.woff2" as="font" type="font/woff2" crossorigin>
${page.preload || ""}<style>${CSS_INLINE}</style>
<script type="application/ld+json">${ld}</script>
</head>
<body>
<a class="skip" href="#contenu">${l.skip}</a>
${DESK.bandeau[bkLang] ? `<p class="bandeau bandeau-info"${bkLang === lang ? "" : ' lang="en"'}>${esc(DESK.bandeau[bkLang])}</p>\n` : ""}${DESK.promos.filter((p) => p.bandeau[bkLang]).map((p) => `<p class="bandeau" data-fin="${p.fin}"${bkLang === lang ? "" : ' lang="en"'}>🏷️ ${esc(p.bandeau[bkLang])}</p>\n`).join("")}<header class="top">
  <div class="wrap">
    <a class="logo" href="${R("home", lang)}" aria-label="BleauExpress, ${l.home.toLowerCase()}"><img src="/assets/img/logo-bleauexpress.webp" width="56" height="30" alt="BleauExpress"><span aria-hidden="true">BleauExpress</span></a>
    <nav class="nav" aria-label="${tr(lang, "Menu principal", "Main menu")}">${nav}</nav>
    <div class="lang" role="group" aria-label="${l.langGroup}">${LANGS.map((x) => `<a href="${autreLangue(id, x)}" lang="${x}" hreflang="${x}" title="${L[x].name}"${lang === x ? ' aria-current="true"' : ""}>${x.toUpperCase()}</a>`).join("")}</div>
    <a class="btn btn-ghost call" href="tel:${C.telLien}">${lang === "fr" ? C.telAffiche : C.telInternational}</a>
    <details class="burger"><summary>${l.menu}</summary><nav aria-label="${tr(lang, "Menu mobile", "Mobile menu")}">${nav}<a href="${R("boisleroi", lang)}">${tr(lang, "Gare de Bois-le-Roi", "Bois-le-Roi station")}</a><a href="${R("melun", lang)}">${tr(lang, "Gare de Melun", "Melun station")}</a><a href="${R("avon", lang)}">${tr(lang, "Gare de Fontainebleau-Avon", "Fontainebleau-Avon station")}</a><a href="${R("responsable", lang)}">${tr(lang, "Grimper responsable", "Responsible climbing")}</a><a href="${R("mission", lang)}">${tr(lang, "Notre mission", "Our mission")}</a></nav></details>
  </div>
</header>
${page.crumbsHtml || ""}
<main id="contenu">
${page.body}
</main>
<footer class="foot">
  <div class="wrap">
    <div class="cols">
      <div><p class="foot-h">BleauExpress</p><p>${l.footer.tagline}</p><p class="mono">${tr(lang, "Basé à", "Based in")} ${C.adresse.ville} (77)<br>${tr(lang, "Retrait en gare :", "Station pick-up:")} Melun · Bois-le-Roi · Fontainebleau-Avon<br>${l.footer.hours}</p><p><a class="btn btn-ghost btn-s" href="${C.avisGoogle}" rel="noopener" target="_blank">${l.footer.review}</a></p></div>
      <div><p class="foot-h">${l.footer.rent}</p><ul>
        <li><a href="${R("pilier", lang)}">${tr(lang, "Location crash pad Fontainebleau", "Crash pad rental Fontainebleau")}</a></li>
        <li><a href="${R("melun", lang)}">${tr(lang, "Location crash pad Melun", "Crash pad rental Melun")}</a></li>
        <li><a href="${R("boisleroi", lang)}">${tr(lang, "Location crash pad Bois-le-Roi", "Crash pad rental Bois-le-Roi")}</a></li>
        <li><a href="${R("avon", lang)}">${tr(lang, "Crash pad Fontainebleau-Avon", "Crash pad Fontainebleau-Avon")}</a></li>
        <li><a href="${R("paris", lang)}">${tr(lang, "Crash pad depuis Paris", "Crash pad hire from Paris")}</a></li>
        <li><a href="${R("navette", lang)}">${tr(lang, "Navette escalade", "Bouldering shuttle")}</a></li></ul></div>
      <div><p class="foot-h">${l.footer.info}</p><ul>
        <li><a href="${R("spots", lang)}">${tr(lang, "Spots d'escalade", "Fontainebleau bouldering")}</a></li>
        <li><a href="${R("guides", lang)}">${tr(lang, "Guides", "Guides")}</a></li>
        <li><a href="${R("responsable", lang)}">${tr(lang, "Grimper responsable", "Responsible climbing")}</a></li>
        <li><a href="${R("fermetures", lang)}">${tr(lang, "Fermetures et incendie", "Closures & fire risk")}</a></li>
        <li><a href="${R("faq", lang)}">FAQ</a></li>
        <li><a href="${R("ressources", lang)}">${tr(lang, "Ressources", "Resources")}</a></li>
        <li><a href="${R("mission", lang)}">${tr(lang, "Notre mission", "Our mission")}</a></li>
        <li><a href="${R("verger", lang)}">Le Verger d'Ulysse</a></li></ul></div>
      <div><p class="foot-h">${l.footer.contact}</p><ul class="mono">
        <li><a href="${R("contact", lang)}">${tr(lang, "Contact et réservation", "Contact & booking")}</a></li>
        <li><a href="tel:${C.telLien}">${lang === "fr" ? C.telAffiche : C.telInternational}</a></li>
        <li><a href="${C.whatsapp}" rel="noopener">WhatsApp</a></li>
        <li><a href="mailto:${C.email}">${C.email}</a></li>
        <li><a href="${C.instagram}" rel="noopener" target="_blank">Instagram</a> · <a href="${C.facebook}" rel="noopener" target="_blank">Facebook</a></li></ul></div>
    </div>
    <p class="legal">© ${YEAR} BleauExpress · SIRET ${C.siret.replace(/(\d{3})(\d{3})(\d{3})(\d{5})/, "$1 $2 $3 $4")} · <a href="${R("mentions", lang)}">${l.footer.legal}</a> · <a href="${R("cgv", lang)}">${l.footer.cgv}</a> · ${LANGS.filter((x) => x !== lang).map((x) => `<a href="${autreLangue(id, x)}" hreflang="${x}" lang="${x}">${L[x].name}</a>`).join(" · ")}</p>
  </div>
</footer>
<nav class="sticky" aria-label="${tr(lang, "Actions rapides", "Quick actions")}">
  <a href="tel:${C.telLien}">${ctx.ICON_PHONE}${l.call}</a>
  <a class="s-wa" href="${C.whatsapp}" rel="noopener">${ctx.ICON_WA}${l.wa}</a>
  <a class="s-book" ${ctx.bookAttrs({})}>${l.bookFrom}</a>
</nav>
${bookingDialog(bkLang, false, bkLang !== lang)}
<script type="application/json" id="be-booking-config">${bookingCfg.replace(/</g, "\\u003c")}</script>
${DESK.promos.length ? `<script>(function(){var d=new Date(),t=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);document.querySelectorAll("[data-fin]").forEach(function(e){if(e.dataset.fin<t){var s=e.querySelector("s");if(s)e.textContent=s.textContent;else e.remove()}})})()</script>\n` : ""}<script src="/assets/js/booking.js?v=${CSS_VER}" defer></script>
${DESK.goatcounter && !TEST ? `<script src="/assets/js/stats.js?v=${CSS_VER}" data-code="${DESK.goatcounter}" defer></script>\n` : ""}</body>
</html>
`;
}

/* Formulaire de réservation « planning de séjour » (dialog). Logique : src/js/booking.js (module isolé, remplaçable). */
function bookingDialog(lang, inline = false, marquerLangue = false) {
  const fr = lang === "fr";
  const e = (n) => (fr ? n + " €" : "€" + n);
  const stations = T.location.ordreGares.map((k) => `<option value="${k}">${G[k].nom} · ${fr ? G[k].prix + " €/jour" : "€" + G[k].prix + "/day"}</option>`).join("");
  const pads = Array.from({ length: P.pads + 1 }, (_, i) => `<option value="${i}"${i === 1 ? " selected" : ""}>${i === 0 ? (fr ? "Aucun (navette seule)" : "None (shuttle only)") : i}</option>`).join("");
  const presets = [["day", fr ? "Journée" : "One day"], ["weekend", fr ? "Week-end" : "Weekend"], ["stay", fr ? "Séjour" : "Longer stay"], ["custom", fr ? "Sur mesure" : "Custom"]]
    .map(([id, label]) => `<button type="button" data-preset="${id}" aria-pressed="false">${label}</button>`).join("");
  const telShown = fr ? C.telAffiche : C.telInternational;
  const form = `<form class="bk" data-booking-form novalidate>
 <div class="bk-fields" data-fields>
  <div class="bk-presets" role="group" aria-label="${fr ? "Formule" : "Type of stay"}">${presets}</div>
  <div class="bk-grid">
    <label>${fr ? "Date d'arrivée" : "Arrival date"}<input type="date" name="date" required></label>
    <label>${fr ? "Heure d'arrivée en gare" : "Arrival time at the station"}<select name="arrTime"></select></label>
    <label>${fr ? "Date de retour" : "Return date"}<input type="date" name="retDate"></label>
    <label>${fr ? "Heure de retour" : "Return time"}<select name="retTime"></select></label>
    <label>${fr ? "Gare (pour tout le séjour)" : "Station (for the whole stay)"}<select name="station" required>${stations}</select></label>
    <label>${fr ? "Crash pads (gardés tout le séjour)" : "Crash pads (kept for the whole stay)"}<select name="pads">${pads}</select></label>
    <label>${fr ? "Nombre de grimpeurs" : "Number of climbers"}<input type="number" name="climbers" min="1" max="${P.grimpeurs}" value="1" inputmode="numeric" required></label>
    <label>${fr ? "Prénom" : "First name"}<input type="text" name="name" autocomplete="given-name" required maxlength="40"></label>
  </div>
  <div class="bk-trap" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
  <p class="bk-hint" data-closed hidden></p>
  <label class="bk-check"><input type="checkbox" name="option"> ${fr ? `Option brosse + topo (+${P.option} €/jour de location)` : `Brush + guidebook option (+€${P.option}/rental day)`}</label>
  <p class="bk-sub">${fr ? "Ton planning" : "Your schedule"}</p>
  <div class="bk-planning" data-planning></div>
  <div class="bk-row"><button type="button" class="bk-add" data-add>${fr ? "+ Ajouter un jour" : "+ Add a day"}</button><button type="button" class="bk-edit" data-remove hidden>${fr ? "Retirer le dernier jour" : "Remove the last day"}</button></div>
  <p class="bk-hint">${fr ? `Jusqu'à ${P.joursMax} jours d'affilée. Pads : un seul retrait et un seul retour, jours de repos compris ; jour supplémentaire ${T.location.ordreGares.map((k) => `+${e(G[k].jourSupplementaire)} à ${G[k].nom}`).join(", ")}. Navette : prix par groupe, aller-retour, pour chaque jour choisi.` : `Up to ${P.joursMax} days in a row. Pads: one pick-up and one return, rest days included; extra day ${T.location.ordreGares.map((k) => `+${e(G[k].jourSupplementaire)} at ${G[k].nom}`).join(", ")}. Shuttle: price per group, return trip, for each day you choose.`}</p>
  <div class="bk-total"><ul data-detail></ul><p aria-live="polite"><strong data-total></strong> <span data-per></span></p></div>
  <p class="bk-err" data-error role="alert" hidden></p>
  <button type="submit" class="btn btn-main bk-send" data-review>${fr ? "Voir le récap" : "Review my request"}</button>
  <p class="bk-fast">${fr ? "Je te réponds personnellement, en général dans l'heure entre 8h et 20h." : "I reply personally, usually within the hour, 8am–8pm. We speak English."}</p>
  <p class="bk-alt">${fr ? `ou appelle le <a href="tel:${C.telLien}">${C.telAffiche}</a>. Petit stock (${P.pads} pads, une seule navette) : pense à réserver à l'avance.` : `or call <a href="tel:${C.telLien}">${C.telInternational}</a>. Small stock (${P.pads} pads, one shuttle): book ahead.`}</p>
 </div>
 <div class="bk-recap" data-recap hidden tabindex="-1">
  <p class="bk-done-t">${fr ? "Ton message, prêt à envoyer" : "Your message, ready to send"}</p>
  <div class="bk-bubble" data-message></div>
  <a class="btn btn-wa bk-send" data-send href="${C.whatsapp}" rel="noopener" target="_blank">${fr ? "Envoyer sur WhatsApp" : "Send on WhatsApp"}</a>
  <button type="button" class="bk-edit" data-edit>${fr ? "← Modifier ma demande" : "← Edit my request"}</button>
 </div>
 <div class="bk-done" data-done hidden tabindex="-1">
  <p class="bk-done-t">${fr ? "Ta demande est prête dans WhatsApp, appuie sur Envoyer 👍" : "Your request is ready in WhatsApp, just hit Send 👍"}</p>
  <p>${fr ? "Je te confirme la dispo dès que possible, en général dans l'heure (8h-20h). Pas de réponse ? Appelle-moi au" : "I'll confirm availability as soon as possible, usually within the hour (8am–8pm). No answer? Call me on"} <a class="mono" href="tel:${C.telLien}"><strong>${telShown}</strong></a>.</p>
  <a class="btn btn-wa bk-send" data-reopen href="${C.whatsapp}" rel="noopener" target="_blank">${fr ? "WhatsApp ne s'est pas ouvert ? Rouvrir" : "WhatsApp didn't open? Open it again"}</a>
  <button type="button" class="bk-edit" data-edit>${fr ? "← Modifier ma demande" : "← Edit my request"}</button>
 </div>
</form>`;
  if (inline) return form;
  return `<dialog class="bk-dialog" id="be-booking"${marquerLangue ? ` lang="${lang}"` : ""} aria-labelledby="bk-title-${lang}">
<div class="bk-head"><p class="bk-title" id="bk-title-${lang}">${fr ? "Réserver" : "Book"}</p><button type="button" class="bk-close" data-close aria-label="${fr ? "Fermer" : "Close"}">×</button></div>
${form}
</dialog>`;
}

/* ---------- Pages ---------- */
const PAGES = Object.keys(ROUTES);
const built = [];
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const errors = [];
const seenTitle = new Map(), seenDesc = new Map();

const entrants = new Map(); // chemin -> pages qui y mènent depuis leur contenu
const cheminsConnus = new Set(Object.values(ROUTES).flatMap((r) => Object.values(r)));
for (const lang of LANGS) {
  for (const id of PAGES.filter((p) => ROUTES[p][lang])) {
    const modFile = path.join(ROOT, "content", lang, id + ".mjs");
    if (!fs.existsSync(modFile)) { errors.push(`Contenu manquant : content/${lang}/${id}.mjs`); continue; }
    const mod = await import(pathToFileURL(modFile).href + "?t=" + Date.now());
    const ctx = makeCtx(lang, id);
    ctx.bookingForm = () => bookingDialog(lang, true);
    const page = mod.default(ctx);
    // contrôles
    if (len(page.title) > 60) errors.push(`[${lang}] ${id} : title ${len(page.title)} car. > 60 : ${page.title}`);
    if (len(page.description) > 155) errors.push(`[${lang}] ${id} : description ${len(page.description)} car. > 155`);
    for (const [m, v, k] of [[seenTitle, page.title, "title"], [seenDesc, page.description, "description"]]) {
      if (m.has(v)) errors.push(`${k} en double : ${id} et ${m.get(v)}`); m.set(v, `${lang}/${id}`);
    }
    const html = layout(lang, id, page);
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) errors.push(`[${lang}] ${id} : ${h1} <h1> (attendu : 1)`);
    for (const im of html.match(/<img\b[^>]*>/g) || []) if (!/\balt="/.test(im)) errors.push(`[${lang}] ${id} : image sans alt ${im.slice(0, 80)}`);
    for (const s of html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || []) {
      try { JSON.parse(s.replace(/^<script[^>]*>|<\/script>$/g, "")); } catch (e) { errors.push(`[${lang}] ${id} : JSON-LD invalide`); }
    }
    {
      const main = html.slice(html.indexOf('<main id="contenu">'), html.indexOf("</main>"));
      const self = R(id, lang);
      const targets = new Set([...main.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]).filter((h) => h !== self && cheminsConnus.has(h)));
      for (const t of targets) entrants.set(t, (entrants.get(t) || new Set()).add(self));
      if (targets.size < 3) errors.push(`[${lang}] ${id} : seulement ${targets.size} lien(s) interne(s) dans le contenu (minimum 3)`);
      page.internalLinks = targets.size;
    }
    const words = strip(page.body.replace(/<(script|svg|table|nav)[\s\S]*?<\/\1>/g, " ")).split(/\s+/).length;
    const dest = path.join(OUT, R(id, lang), "index.html");
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, html);
    built.push({ lang, id, path: R(id, lang), words, title: page.title, noindex: page.noindex, links: page.internalLinks });
  }
}

for (const id of MAILLAGE) for (const x of langsOf(id)) {
  const n = entrants.get(ROUTES[id][x])?.size || 0;
  if (n < 3) errors.push(`[${x}] ${id} : seulement ${n} page(s) y mènent depuis leur contenu (minimum 3)`);
}

/* ---------- 404 (bilingue) + redirections JS de secours ---------- */
{
  const redirectMap = Object.fromEntries(Object.entries(REDIRECTS).map(([k, v]) => [k.normalize("NFC"), BASE + ROUTES[v].fr]));
  const body = `<section class="page-head"><div class="wrap narrow">
<p class="kicker">${'<span class="mark m-red" aria-hidden="true">404</span>'} Hors circuit</p>
<h1>Oups, ce bloc n'existe pas</h1>
<p class="lead">La page demandée a peut-être changé d'adresse avec la refonte du site. <span lang="en">This page doesn't exist (anymore).</span></p>
<div class="links-row"><a class="btn btn-main" href="/">Accueil</a><a class="btn btn-ghost" href="/location-crash-pad-fontainebleau/">Location crash pad Fontainebleau</a><a class="btn btn-ghost" href="/en/">English</a></div>
</div></section>
<script>(function(){var m=${JSON.stringify(redirectMap)};var b=${JSON.stringify(BASE)},p=decodeURIComponent(location.pathname).normalize("NFC").replace(/\\/+$/,"");if(b&&p.indexOf(b)===0)p=p.slice(b.length);if(m[p])location.replace(m[p]);})();</script>`;
  const html = layout("fr", "home", { title: "Page introuvable | BleauExpress", description: "Cette page n'existe pas ou plus.", body, noindex: true, schema: [] })
    .replace(/<link rel="canonical"[^>]*>\n/, "").replace(/<link rel="alternate"[^>]*>\n/g, "");
  fs.writeFileSync(path.join(OUT, "404.html"), html);
}

/* ---------- Pages de redirection des anciennes URL ---------- */
for (const [from, to] of Object.entries(REDIRECTS)) {
  const target = ROUTES[to].fr;
  const dir = path.join(OUT, from.normalize("NFC"));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><title>Redirection…</title>
<link rel="canonical" href="${SITE + target}">
<meta http-equiv="refresh" content="0; url=${target}">
<script>location.replace(${JSON.stringify(BASE + target)}+location.hash)</script>
</head><body><p>Cette page a déménagé : <a href="${target}">${SITE + target}</a></p></body></html>
`);
}

/* ---------- sitemap, robots, CNAME, assets ---------- */
const sm = PAGES.flatMap((id) => langsOf(id).map((lang) => `  <url>
    <loc>${SITE + ROUTES[id][lang]}</loc>
    <lastmod>${BUILD_DATE}</lastmod>
${langsOf(id).map((x) => `    <xhtml:link rel="alternate" hreflang="${x}" href="${SITE + ROUTES[id][x]}"/>\n`).join("")}    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE + (ROUTES[id].fr || ROUTES[id].en)}"/>
  </url>`)).join("\n");
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sm}
</urlset>
`);
if (TEST) {
  fs.writeFileSync(path.join(OUT, "robots.txt"), "# SITE DE TEST (data/site.json → modeTest) : rien à indexer\nUser-agent: *\nDisallow: /\n");
} else {
  fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  fs.writeFileSync(path.join(OUT, "CNAME"), SITE_CFG.domaine + "\n");
}
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
fs.cpSync(path.join(ROOT, "assets"), path.join(OUT, "assets"), { recursive: true, filter: (f) => !f.endsWith("manifest.json") });
fs.cpSync(path.join(ROOT, "src", "css"), path.join(OUT, "assets", "css"), { recursive: true });
fs.cpSync(path.join(ROOT, "src", "js"), path.join(OUT, "assets", "js"), { recursive: true });

/* ---------- Liens internes ---------- */
const exists = (p) => { const f = path.join(OUT, decodeURIComponent(p.split(/[?#]/)[0])); return fs.existsSync(f) && (fs.statSync(f).isFile() || fs.existsSync(path.join(f, "index.html"))); };
for (const b of built) {
  const html = fs.readFileSync(path.join(OUT, b.path, "index.html"), "utf8");
  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) if (!exists(href)) errors.push(`[${b.lang}] ${b.id} : lien interne cassé ${href}`);
  for (const [, set] of html.matchAll(/srcset="([^"]*)"/g)) for (const part of set.split(",")) { const u = part.trim().split(" ")[0]; if (u.startsWith("/") && !exists(u)) errors.push(`[${b.lang}] ${b.id} : image manquante ${u}`); }
}

/* ---------- Mode test : préfixe /bleauexpress sur tous les chemins internes ---------- */
if (BASE) {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  for (const f of walk(OUT).filter((f) => f.endsWith(".html"))) {
    let h = fs.readFileSync(f, "utf8");
    h = h.replace(/(\s(?:href|src|action)=")\/(?!\/)/g, "$1" + BASE + "/")
      .replace(/(\s(?:srcset|imagesrcset)=")([^"]*)"/g, (m, a, v) => a + v.replace(/(^|,\s*)\/(?!\/)/g, "$1" + BASE + "/") + '"')
      .replace(/url\(\/(?!\/)/g, "url(" + BASE + "/")
      .replace(/(http-equiv="refresh" content="0; url=)\//g, "$1" + BASE + "/");
    fs.writeFileSync(f, h);
  }
}

/* ---------- Rapport ---------- */
const todoMd = ["# [À COMPLÉTER] — liste générée par scripts/build.mjs", "", `Générée le ${BUILD_DATE}. Chaque ligne = un emplacement visible sur le site.`, ""];
const byWhat = new Map();
for (const t of TODOS) { const k = t.what; if (!byWhat.has(k)) byWhat.set(k, []); byWhat.get(k).push(`${t.lang}/${t.page}`); }
for (const [what, where] of byWhat) todoMd.push(`- [ ] ${what || "(sans précision)"} — ${[...new Set(where)].join(", ")}`);
fs.writeFileSync(path.join(ROOT, "A-COMPLETER.md"), todoMd.join("\n") + "\n");

console.log("\nPages :");
for (const b of built) console.log(`  ${b.lang} ${b.path.padEnd(56)} ${String(b.words).padStart(5)} mots  ${len(b.title)} car.  ${b.links} liens int.`);
console.log(`\n${byWhat.size} [À COMPLÉTER] distincts -> A-COMPLETER.md`);
if (errors.length) { console.error("\nERREURS :\n- " + errors.join("\n- ")); process.exit(1); }
console.log(TEST ? `Build OK -> _site/  (MODE TEST : noindex, robots Disallow, pas de CNAME, chemins préfixés par ${BASE})` : "Build OK -> _site/  (PRODUCTION : indexable, CNAME " + SITE_CFG.domaine + ")");
