export default ({ todo, P, eur, a }) => ({
  title: "Conditions générales de vente | BleauExpress",
  description: "Conditions générales de vente de BleauExpress : location de crash pads et navette escalade à Fontainebleau, réservation, paiement, annulation.",
  h1: "Conditions générales de vente",
  crumb: "CGV",
  body: `
<section class="page-head"><div class="wrap narrow"><h1>Conditions générales de vente</h1><p class="lead">Location de crash pads et navette escalade à Fontainebleau. BleauExpress, Matteo Delaportas, entrepreneur individuel.</p></div></section>
<section><div class="wrap narrow prose">
  <h2>1. Objet</h2>
  <p>Les présentes conditions encadrent la location de crash pads à la journée avec retrait en gare (Melun, Bois-le-Roi, Fontainebleau-Avon) et la navette entre ces gares et les sites de bloc de la forêt de Fontainebleau, proposées par BleauExpress.</p>

  <h2>2. Prix</h2>
  <p>Les prix applicables sont ceux affichés sur le site au jour de la réservation, en euros. TVA non applicable, art. 293 B du CGI.</p>
  <ul>
    <li><strong>Crash pad</strong> (${a("pilier", "voir les tarifs")}) : ${eur(P.melun)} le premier jour à Melun, ${eur(P.bois)} à Bois-le-Roi, ${eur(P.avon)} à Fontainebleau-Avon ; jour supplémentaire +${eur(P.supp_melun)}, +${eur(P.supp_bois)} ou +${eur(P.supp_avon)}. Option brosse + topo : +${eur(P.option)} par jour.</li>
    <li><strong>Navette</strong> (${a("navette", "voir la grille")}) : prix par groupe (1 à ${P.grimpeurs} personnes), aller-retour, selon la gare et le spot, de ${eur(P.navette)} à ${eur(P.navetteMax)}, auxquels s'ajoutent les suppléments horaires affichés (départ avant 8h : +${eur(P.hors)} ; retour après 19h30 : +${eur(P.tard)} ; départ avant 7h : sur demande).</li>
  </ul>

  <h2>3. Réservation</h2>
  <p>La réservation se fait par le formulaire du site (message WhatsApp) ou par téléphone. Elle n'est ferme qu'après confirmation par message ou par appel de BleauExpress, dans la limite du stock disponible.</p>

  <h2>4. Paiement</h2>
  <p>Le paiement se fait au retrait du matériel ou au début du trajet en navette, en espèces ou par paiement mobile / virement instantané.</p>

  <h2>5. Location du crash pad</h2>
  <p>Le crash pad est remis en gare contre présentation d'une pièce d'identité. Le locataire utilise le matériel conformément à sa destination, le porte sans le traîner, ne s'en sert pas sur du grès humide et le restitue dans l'état où il l'a reçu. Le lieu et l'heure de retour se conviennent par message.</p>
  <p>En cas de perte ou de dégradation au-delà de l'usure normale, le coût de réparation ou de remplacement peut être facturé.</p>

  <h2>6. Navette</h2>
  <p>Le trajet est privatisé pour le groupe réservé, ${P.grimpeurs} personnes maximum avec leurs pads, aux horaires convenus. En cas de retard important au rendez-vous, BleauExpress fait au mieux, sans garantie de maintenir le créneau.</p>

  <h2>7. Annulation</h2>
  <p>L'annulation est gratuite à tout moment, en prévenant par message. En cas de pluie ou de grès humide, la prestation est reportée ou annulée sans frais. Si BleauExpress doit annuler, toute somme déjà versée est remboursée intégralement.</p>

  <h2>8. Sécurité et responsabilité</h2>
  <p>L'escalade de bloc est une activité à risque, que le client pratique sous sa propre responsabilité. Un crash pad réduit le risque mais ne le supprime pas. Le client respecte les règles de la forêt (sites balisés COSIROC / ONF, pas d'escalade sur grès humide, etc. : voir ${a("responsable", "grimper responsable")}). BleauExpress ne peut être tenu responsable des accidents liés à la pratique de l'escalade.</p>

  <h2>9. Droit de rétractation</h2>
  <p>Le droit de rétractation ne s'applique pas aux prestations de loisirs fournies à une date déterminée (article L221-28 12° du Code de la consommation). L'annulation gratuite prévue à l'article 7 s'applique en revanche.</p>

  <h2>10. Médiation</h2>
  <p>${todo("médiateur de la consommation (je dois en désigner un)")}</p>

  <h2>11. Données personnelles</h2>
  <p>Voir les ${a("mentions", "mentions légales")}.</p>

  <h2>12. Droit applicable</h2>
  <p>Les présentes conditions sont soumises au droit français.</p>
</div></section>`
});
