# BleauExpress — site statique

Location de crash pads & navette escalade à Fontainebleau. FR + EN, hébergé sur GitHub Pages.

## Modifier un prix, un horaire, le stock
Tout est dans **`data/tarifs.json`** (source unique : pages, `<title>`, meta, JSON-LD, formulaire).
Remise sur les séjours de 3 jours et plus : `remise_forfait` (en %, 0 = désactivée).
Promos, jours de fermeture, bandeau et compteur de visites : `data/desk.json`, écrit par BleauExpress Desk (dépôt privé à part).
Pousser sur `main` : GitHub reconstruit et publie le site automatiquement.

Fermetures de la forêt : `data/foret.json` (tout rouvrir : `fermeturesActives` à `false` ; un seul spot : son `ferme` à `false` ; penser à `miseAJour`).

## Commandes (Node ≥ 18, aucune dépendance)
- `node scripts/build.mjs` : génère `_site/` et vérifie le SEO (H1, title, meta, alt, JSON-LD, liens). Met à jour `A-COMPLETER.md`.
- `node scripts/serve.mjs` : aperçu local sur http://localhost:8080/bleauexpress/ en mode test (http://localhost:8080/ en production)
- **Lancement** : `data/site.json` → `"modeTest": false`, puis régler les DNS (notes locales)
- `node scripts/images.mjs` : (local, ffmpeg) convertit `photos-source/` en WebP dans `assets/img/` (liste dans `scripts/images.json`).

## Arborescence
- `content/fr/*.mjs`, `content/en/*.mjs` : textes des pages ; `content/de/` : 2 pages en allemand + `commun.json` (éléments communs), le reste renvoie vers l'anglais
- `src/css/site.css` : styles (inlinés dans chaque page au build)
- `src/js/booking.js` : réservation « planning de séjour » (WhatsApp), module isolé, à remplacer par le futur backend
- `assets/` : polices (OFL), images, favicons
- `scripts/` : build, serveur local, images
