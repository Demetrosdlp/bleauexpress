# BleauExpress — site statique

Location de crash pads & navette escalade à Fontainebleau. FR + EN + 2 pages DE, hébergé sur GitHub Pages.
48 pages dans le sitemap depuis la vague SEO 2 (22/12/2026) : crash pad depuis Paris, météo, fermetures, comparatif, guide train EN, premières pages en allemand.
Vague SEO 3 (23/12/2026) : page pilier EN « Fontainebleau bouldering » (`content/en/spots.mjs`, spots ouverts seulement, lus dans `data/foret.json`), bloc « Le jour J » des pages gares (`jourJ` dans `scripts/build.mjs`), pages minces enrichies.

## Modifier un prix, un horaire, le stock
Tout est dans **`data/tarifs.json`** (source unique : pages, `<title>`, meta, JSON-LD, formulaire).
Remise sur les séjours de 3 jours et plus : `remise_forfait` (en %, 0 = désactivée).
Promos, jours de fermeture, bandeau et compteur de visites : `data/desk.json`, écrit par BleauExpress Desk (dépôt privé à part).
Pousser sur `main` : GitHub reconstruit et publie le site automatiquement.

Fermetures de la forêt : `data/foret.json` (tout rouvrir : `fermeturesActives` à `false` ; un seul spot : son `ferme` à `false` ; penser à `miseAJour`).
Arrêté préfectoral n°2026/CAB/SIDPC/1386, annoncé jusqu'au 01/09/2027. **Rien ne rouvre tout seul à cette date** : c'est toujours une modification à la main.

## Commandes (Node ≥ 18, aucune dépendance)
- `node scripts/build.mjs` : génère `_site/` et vérifie le SEO (H1, title, meta, alt, JSON-LD, liens). Met à jour `A-COMPLETER.md`.
- `node scripts/serve.mjs` : aperçu local sur http://localhost:8080/bleauexpress/ en mode test (http://localhost:8080/ en production)
- **Lancement** : `data/site.json` → `"modeTest": false`, puis régler les DNS (notes locales)
- `node scripts/images.mjs` : (local, ffmpeg) convertit `photos-source/` en WebP dans `assets/img/` (liste dans `scripts/images.json`).

## Arborescence
- `content/fr/*.mjs`, `content/en/*.mjs` : textes des pages ; `content/de/` : 2 pages en allemand + `commun.json` (éléments communs), le reste renvoie vers l'anglais
- `src/css/site.css` : styles (inlinés dans chaque page au build)
- `src/js/booking.js` : réservation « planning de séjour » (WhatsApp), module isolé, à remplacer par le futur backend
- `assets/` : polices (OFL), images, favicons. **`assets/img/logo-signature.png` (signature mail) : fichier fourni, ne jamais le régénérer ni l'écraser**
- `scripts/` : build, serveur local, images
