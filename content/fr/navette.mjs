export default ({ P, T, url, a, eur, eurDec, mark, figure, icon, ctas, trainLine, todo, related, bookBtn, C, shuttleGrid, dest, fireNote, siFerme }) => {
  const fr2 = dest("franchard").prix["bois-le-roi"], cn = dest("canon-saint-germain").prix["melun"];
  return {
  title: `Navette escalade Fontainebleau dès ${P.navette} € | BleauExpress`,
  description: `Navette privatisée de la gare au pied des blocs de Fontainebleau, jusqu'à ${P.grimpeurs} grimpeurs + pads. A/R 7j/7 dès ${P.navette} € par groupe. Grimpe à Bleau sans voiture.`,
  h1: "Navette escalade à Fontainebleau",
  crumb: "Navette escalade Fontainebleau",
  schema: ["navette"],
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${mark("black", "N")} Gare → blocs · trajet privatisé · 7j/7</p>
      <h1>Navette escalade à Fontainebleau : de la gare au pied des blocs</h1>
      <p class="lead">Pas de voiture ? La navette BleauExpress vient te chercher à la gare de Melun, de Bois-le-Roi ou de Fontainebleau-Avon et te dépose au pied des blocs, crash pads compris. Aller-retour 7j/7, <strong>dès ${eur(P.navette)} pour tout le groupe</strong>.</p>
      ${ctas({ label: "Réserver la navette", navette: true })}
    </div>
    ${figure("bloc-escalade-fougeres-fontainebleau", "Sentier entre les fougères menant à des blocs de grès, forêt de Fontainebleau", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
  </div>
</section>

<section class="band-forest">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("white", "1")}<h2>Ce qui est compris</h2></div>
      <ul>
        <li><strong>Un trajet privatisé</strong> : la navette est pour toi et ta bande, sans inconnus à bord.</li>
        <li><strong>Jusqu'à ${P.grimpeurs} grimpeurs</strong> par trajet.</li>
        <li><strong>Le transport des crash pads</strong> : les tiens ou ceux que tu loues chez nous.</li>
        <li><strong>Au départ des 3 gares</strong> : Melun, Bois-le-Roi et Fontainebleau-Avon.</li>
        <li><strong>Vers tous les spots ouverts</strong> de la forêt, au pied des blocs.</li>
        <li><strong>Un encas possible le midi</strong>, à demander en réservant.</li>
      </ul>
    </div>
    <ul class="facts">
      <li><span>Tarif (par groupe, A/R)</span><b>${eur(P.navette)} à ${eur(P.navetteMax)}</b></li>
      <li><span>Départs (aller)</span><b>8h–11h · 14h–16h</b></li>
      <li><span>Retours</span><b>16h30–19h30</b></li>
      <li><span>Départ avant 8h</span><b>+${eur(P.hors)} / groupe</b></li>
      <li><span>Retour après 19h30</span><b>+${eur(P.tard)} / groupe</b></li>
      <li><span>Départ avant 7h</span><b>sur demande uniquement</b></li>
    </ul>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("orange", "2")}<h2>Tarifs de la navette</h2></div>
      <p>Le prix est <strong>par groupe</strong> : c'est le coût total du trajet, que vous soyez 1 ou ${P.grimpeurs} grimpeurs. Il comprend l'<strong>aller et le retour</strong>, et dépend de ta gare de départ et du spot.</p>
      ${shuttleGrid()}
      <p class="pp"><strong>Plus vous êtes nombreux, moins ça coûte par personne.</strong><br>Exemple : Franchard depuis Bois-le-Roi = ${eur(fr2)} pour le groupe, soit ${eurDec(fr2 / 2)} chacun à 2 et ${eurDec(fr2 / 4)} chacun à 4. Rocher Canon depuis Melun à 4 : ${eurDec(cn / 4)} par personne.</p>
      <p>Un spot qui n'est pas dans la grille ? Choisis « Autre spot » dans le formulaire, je te donne le prix.</p>

      <h2>Horaires et suppléments</h2>
      <p>La navette fonctionne tous les jours. Les <strong>horaires standards</strong> sont :</p>
      <table class="data">
        <thead><tr><th>Trajet</th><th>Créneau</th><th>Supplément</th></tr></thead>
        <tbody>
          <tr><td>Aller (gare → blocs)</td><td>8h – 11h</td><td>—</td></tr>
          <tr><td>Aller (gare → blocs)</td><td>14h – 16h</td><td>—</td></tr>
          <tr><td>Retour (blocs → gare)</td><td>16h30 – 19h30</td><td>—</td></tr>
          <tr><td>Aller (gare → blocs)</td><td>avant 8h</td><td>+${eur(P.hors)} / groupe</td></tr>
          <tr><td>Retour (blocs → gare)</td><td>après 19h30</td><td>+${eur(P.tard)} / groupe</td></tr>
          <tr><td>Départ avant 7h</td><td>sur demande uniquement</td><td>à voir ensemble</td></tr>
        </tbody>
      </table>
      <p>Il n'y a qu'un véhicule et un seul trajet à la fois. Les créneaux les plus demandés (samedi matin, retour en fin d'après-midi) partent vite : <strong>réserve le plus tôt possible</strong>.</p>

      <h2>Navette + crash pad : la formule sans voiture</h2>
      <p>La navette se combine très bien avec la ${a("pilier", "location de crash pad à Fontainebleau")}. Tu descends du train, on te remet tes pads, on charge tout et on part vers les blocs. Le soir, on te ramène à la gare et tu reprends ton train. Le retour du pad se cale avec toi par message, je suis arrangeant. Les tarifs du crash pad dépendent de la gare : ${eur(P.melun)}/jour à ${a("melun", "Melun")}, ${eur(P.bois)}/jour à ${a("boisleroi", "Bois-le-Roi")}, ${eur(P.avon)}/jour à ${a("avon", "Fontainebleau-Avon")}.</p>

      <h2>Comment réserver la navette</h2>
      <ol>
        <li>Remplis le formulaire (bouton « Réserver la navette ») : dates, gare, nombre de grimpeurs, puis le spot et les heures pour chaque jour de navette. Il calcule le prix et prépare un message WhatsApp avec le récap.</li>
        <li>Tu appuies sur Envoyer dans WhatsApp.</li>
        <li>Je te réponds personnellement pour confirmer l'horaire et le point de prise en charge, en général dans l'heure entre 8h et 20h.</li>
      </ol>
      <p>Tu peux aussi appeler directement le <a href="tel:${C.telLien}">${C.telAffiche}</a>, 7j/7 de 8h à 20h.</p>
    </div>
    <div>
      ${trainLine()}
      <div class="callout warn"><p><strong>Météo :</strong> si le grès est humide, on ne grimpe pas. Annulation gratuite et sans conditions : il suffit de me prévenir par message. En cas de pluie, on décale ou on annule sans frais.</p></div>
      ${figure("sentier-sable-foret-fontainebleau", "Chemin de sable sous les pins dans la forêt de Fontainebleau, menant aux blocs", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h">${mark("blue", "3")}<h2>Où la navette t'emmène</h2></div>
    ${fireNote()}
    <p>Tous les spots ouverts sont accessibles depuis les 3 gares : Rocher Canon, Rocher Saint-Germain, Bas Cuvier, Apremont, Franchard, Rocher des Demoiselles, Drei Zinnen, Bois Rond, Canche aux Merciers, Rocher de la Reine, le 91.1${siFerme("91.1")}, le 95.2${siFerme("95.2")}, la Roche aux Sabots${siFerme("Roche aux Sabots")} et Cul de Chien${siFerme("Cul de Chien")} aux Trois Pignons, Beauvais, la Dame Jouanne, L'Éléphant, Rocher Gréau, Petit Bois, Calvaire… Plus de détails sur la page ${a("spots", "spots d'escalade à Fontainebleau")}.</p>
    ${ctas({ label: "Réserver la navette", navette: true })}
    ${related([["contact", "Contact et réservation"], ["mission", "Qui est BleauExpress ?"], ["pilier", "Location crash pad Fontainebleau"], ["spots", "Spots d'escalade"], ["faq", "FAQ"], ["responsable", "Grimper responsable"], ["gSansVoiture", "Grimper à Fontainebleau sans voiture"], ["gPads", "Combien de crash pads prendre ?"]])}
  </div>
</section>`
  };
};
