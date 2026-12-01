export default ({ C, todo }) => ({
  title: "Mentions légales | BleauExpress",
  description: "Mentions légales du site BleauExpress : éditeur, hébergement, propriété intellectuelle et données personnelles.",
  h1: "Mentions légales",
  crumb: "Mentions légales",
  body: `
<section class="page-head"><div class="wrap narrow"><h1>Mentions légales</h1></div></section>
<section><div class="wrap narrow prose">
  <h2>Éditeur du site</h2>
  <p>BleauExpress, ${C.adresse.rue}, ${C.adresse.cp} ${C.adresse.ville}.<br>SIRET : ${C.siret}.<br>Téléphone : ${C.telAffiche} · Email : ${C.email}</p>
  <p>Forme juridique, nom du responsable, TVA : ${todo("forme juridique (EI, micro-entreprise…), nom du responsable de la publication, n° TVA ou mention « TVA non applicable, art. 293 B du CGI »")}</p>
  <h2>Hébergement</h2>
  <p>GitHub Pages, GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.</p>
  <h2>Propriété intellectuelle</h2>
  <p>${todo("texte propriété intellectuelle (photos, logo, textes)")}</p>
  <h2>Données personnelles</h2>
  <p>Le site ne dépose aucun cookie et n'utilise aucun outil de mesure d'audience. Le formulaire de réservation ne stocke rien : il prépare un message WhatsApp que tu envoies toi-même.</p>
  <p>${todo("texte RGPD : données collectées lors des réservations (WhatsApp, téléphone), durée de conservation, droits d'accès et de suppression")}</p>
  <h2>Crédits</h2>
  <p>Photos : BleauExpress, et Pixabay (licence Pixabay) pour certaines vues de la forêt. Polices : Alegreya, Source Sans 3 et Courier Prime (SIL Open Font License).</p>
</div></section>`
});
