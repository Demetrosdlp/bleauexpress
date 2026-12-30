export default ({ C, a, goatcounter, copie }) => {
  const siret = C.siret.replace(/(\d{3})(\d{3})(\d{3})(\d{5})/, "$1 $2 $3 $4");
  return {
    title: "Mentions légales | BleauExpress",
    description: "Mentions légales du site BleauExpress : éditeur, hébergement, propriété intellectuelle et données personnelles.",
    h1: "Mentions légales",
    crumb: "Mentions légales",
    body: `
<section class="page-head"><div class="wrap narrow"><h1>Mentions légales</h1></div></section>
<section><div class="wrap narrow prose">
  <h2>Éditeur du site</h2>
  <p>Matteo Delaportas, entrepreneur individuel, nom commercial <strong>BleauExpress</strong>.<br>
  SIRET : ${siret}<br>
  Adresse : ${C.adresse.rue}, ${C.adresse.cp} ${C.adresse.ville}<br>
  Téléphone : <a href="tel:${C.telLien}">${C.telAffiche}</a><br>
  Email : <a href="mailto:${C.email}">${C.email}</a></p>
  <p>Directeur de la publication : Matteo Delaportas.<br>
  TVA non applicable, art. 293 B du CGI.</p>

  <h2>Hébergeur</h2>
  <p>GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis (<a href="https://pages.github.com/" rel="noopener" target="_blank">pages.github.com</a>).</p>

  <h2>Propriété intellectuelle</h2>
  <p>Les textes et les photos du site sont © BleauExpress, sauf les photos issues de Pixabay, utilisées sous licence Pixabay. Les polices Alegreya, Source Sans 3 et Courier Prime sont distribuées sous licence libre (SIL Open Font License).</p>

  <h2>Données personnelles</h2>
  ${copie ? "<p>Quand tu cliques sur « Envoyer sur WhatsApp », une copie de ta demande (prénom, nombre de grimpeurs, dates et heures, gare, pads, brosse et topo, navette, total, langue) est enregistrée dans une feuille Google privée, puis dans l'outil de gestion de BleauExpress. Elle sert uniquement à traiter ta réservation. Elle est effacée de la feuille après 30 jours, et de l'outil 12 mois après la fin de la location.</p>" : "<p>Le site ne collecte aucune donnée via un formulaire stocké : le formulaire de réservation prépare simplement un message WhatsApp que tu envoies toi-même. La réservation passe par WhatsApp ou par téléphone.</p>"}
  <p>Ton prénom et ton numéro ne servent qu'à gérer ta réservation. Ils ne sont jamais revendus ni cédés.</p>
  <p>Tu peux demander l'accès à tes données ou leur suppression par email : <a href="mailto:${C.email}">${C.email}</a>.</p>
  <p>Le site ne dépose aucun cookie.${goatcounter ? ` La fréquentation est mesurée avec <a href="https://www.goatcounter.com/" rel="noopener" target="_blank">GoatCounter</a>, sans cookie : pages vues, site d'origine, pays, type de navigateur et taille d'écran. L'adresse IP n'est pas enregistrée.` : " Il n'utilise aucun outil de mesure d'audience."}</p>
  <p>Voir aussi les ${a("cgv", "conditions générales de vente")}. Pour une question ou une réservation, passe par la page ${a("contact", "contact")}. Nos services : la ${a("pilier", "location de crash pad à Fontainebleau")} et la ${a("navette", "navette escalade")}.</p>
</div></section>`
  };
};
