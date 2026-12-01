export default ({ todo, P, eur }) => ({
  title: "Conditions générales de vente | BleauExpress",
  description: "Conditions générales de vente de BleauExpress : location de crash pads et navette escalade à Fontainebleau, réservation, paiement, annulation.",
  h1: "Conditions générales de vente",
  crumb: "CGV",
  body: `
<section class="page-head"><div class="wrap narrow"><h1>Conditions générales de vente</h1><p class="lead">Location de crash pads et navette escalade à Fontainebleau.</p></div></section>
<section><div class="wrap narrow prose">
  <h2>1. Objet</h2><p>${todo("CGV : objet")}</p>
  <h2>2. Services et tarifs</h2>
  <p>Location de crash pad à la journée, retrait en gare : Melun ${eur(P.melun)}, Bois-le-Roi ${eur(P.bois)}, Fontainebleau-Avon ${eur(P.avon)}. Option brosse + topo : +${eur(P.option)}/jour. Navette : de ${eur(P.navette)} à ${eur(P.navetteMax)} par groupe, aller-retour, selon la gare de départ et le spot (grille sur la page navette).</p>
  <p>${todo("CGV : détail des tarifs, TVA, suppléments")}</p>
  <h2>3. Réservation</h2><p>${todo("CGV : modalités de réservation et de confirmation")}</p>
  <h2>4. Paiement</h2><p>${todo("CGV : moyens et moment du paiement")}</p>
  <h2>5. Caution</h2><p>${todo("CGV : caution")}</p>
  <h2>6. Annulation, météo, retard</h2><p>${todo("CGV : annulation par le client, annulation météo (grès humide), retard au retour")}</p>
  <h2>7. Responsabilité et usage du matériel</h2><p>${todo("CGV : responsabilité, usage du crash pad, dommages, perte")}</p>
  <h2>8. Navette</h2><p>${todo("CGV : conditions de la navette (attente, horaires, objets transportés)")}</p>
  <h2>9. Litiges et médiation</h2><p>${todo("CGV : droit applicable, médiateur de la consommation")}</p>
</div></section>`
});
