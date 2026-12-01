export default ({ P, rdvLink, stnMark, G, url, a, eur, mark, figure, priceTable, icon, ctas, trainLine, stationCards, todo, related }) => ({
  title: `Crash pad à la gare de Fontainebleau-Avon : ${P.avon} €/jour`,
  description: `Location de crash pad à la gare de Fontainebleau-Avon pour grimper à Bleau : ${P.avon} €/jour, sangle incluse, 7j/7 de 8h à 20h. Réserve ton pad par téléphone.`,
  h1: "Location de crash pad à la gare de Fontainebleau-Avon",
  crumbs: [["pilier", "Location crash pad Fontainebleau"]],
  crumb: "Gare de Fontainebleau-Avon",
  schema: ["station:fontainebleau-avon"],
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${stnMark("fontainebleau-avon")} Gare de Fontainebleau-Avon · ${eur(P.avon)}/jour</p>
      <h1>Location de <em>crash pad</em> à la gare de Fontainebleau-Avon</h1>
      <p class="lead">La gare de Fontainebleau-Avon, c'est l'arrêt que tout le monde connaît quand on vient de Paris : celui de la ville de Fontainebleau, de son château et de sa forêt. On t'y remet ton crash pad pour <strong>${eur(P.avon)} la journée</strong>, sangle de portage incluse.</p>
      ${trainLine("fontainebleau-avon")}
      ${ctas({ label: `Réserver à Fontainebleau-Avon · ${eur(P.avon)}/jour`, station: "fontainebleau-avon" })}
    </div>
    <div>${priceTable({ highlight: "fontainebleau-avon", links: true })}</div>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("red", "3")}<h2>Une gare pratique pour les visiteurs</h2></div>
      <p>Malgré son nom, la gare de Fontainebleau-Avon se trouve sur la commune d'Avon, voisine de Fontainebleau. C'est le terminus naturel des grimpeurs et des touristes qui découvrent Bleau en train : bien indiquée et facile à trouver dans l'appli SNCF. Si tu viens de l'étranger ou si tu combines grimpe et visite, c'est souvent la gare la plus simple.</p>
      <p>Le tarif y est de ${eur(P.avon)} par jour, le plus élevé de nos trois gares. Ce n'est pas un prix « touriste » : Fontainebleau-Avon est simplement la plus éloignée de notre base, près de Melun, et le prix couvre le trajet qu'on fait pour t'apporter le pad. Si ton budget est serré, tu peux aussi descendre à ${a("melun", "Melun (crash pad à " + eur(P.melun) + ")")} ou à ${a("boisleroi", "Bois-le-Roi (" + eur(P.bois) + ")")}, sur la même ligne.</p>
      <h2>Le trajet depuis Paris Gare de Lyon</h2>
      <p>Prends la ligne R du Transilien à Paris Gare de Lyon et descends à Fontainebleau-Avon. Le trajet direct dure ≈ ${P.min_avon} minutes. Le train passe par Melun puis Bois-le-Roi avant d'arriver. Horaires et perturbations sur <a href="https://www.transilien.com/" rel="noopener" target="_blank">transilien.com</a>.</p>
      <p><strong>Point de retrait à la gare :</strong> ${rdvLink("fontainebleau-avon")}<br>${todo("point de rendez-vous exact à la gare de Fontainebleau-Avon")}</p>
    </div>
    <div>
      ${figure("location-crash-pad-fontainebleau-avon", "Blocs de grès et fougères dans la forêt de Fontainebleau, à grimper avec un crash pad loué à Fontainebleau-Avon", "", { cls: "tall", sizes: "(min-width: 900px) 440px, 100vw" })}
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("blue", "4")}<h2>Quels spots depuis Fontainebleau-Avon ?</h2></div>
      <p>La navette BleauExpress part de la gare de Fontainebleau-Avon vers <strong>tous les sites de la forêt</strong> : le Calvaire et le Rocher Saint-Germain, les gorges de Franchard et d'Apremont, le Bas Cuvier, berceau du bloc, et plus au sud-ouest les Trois Pignons. Tu peux aussi viser L'Éléphant, ce bloc célèbre pour sa forme d'animal. Jusqu'à ${P.grimpeurs} grimpeurs par trajet, pads compris.</p>
      <p><strong>À pied depuis la gare :</strong> ${todo("spots accessibles à pied depuis la gare de Fontainebleau-Avon (liste + temps de marche)")}</p>

      <h2>Idéal pour un premier séjour à Bleau</h2>
      <p>Tu viens de loin pour quelques jours ? Garde la même logique chaque matin : train jusqu'à Fontainebleau-Avon, retrait du pad, navette vers un nouveau spot, retour le soir. Chaque jour, tu changes de secteur sans t'occuper de voiture ni de parking. Pour les sorties de plusieurs jours, dis-le-nous en réservant et on s'organise. ${todo("conditions pour une location de plusieurs jours d'affilée (tarif, garde du pad la nuit)")}</p>
      <p>Débutant ? Bleau est l'endroit parfait pour apprendre : les circuits sont balisés par couleur selon la difficulté, et beaucoup de blocs sont bas. Avec un crash pad, une brosse et un topo (option +${eur(P.option)}/jour), tu as tout ce qu'il faut pour une première journée réussie.</p>

      <h2>Les règles du jeu</h2>
      <ul>
        <li>On réserve à l'avance : ${P.pads} crash pads seulement, et une seule navette.</li>
        <li>Pas de grimpe sur grès humide : on attend que le rocher sèche.</li>
        <li>Le pad se porte avec sa sangle, il ne se traîne pas.</li>
        <li>On repart avec ses déchets. Le bivouac est interdit en forêt.</li>
      </ul>
      <p>Toutes les bonnes pratiques sont sur la page ${a("responsable", "grimper responsable à Bleau")}.</p>
    </div>
    <div>
      ${figure("grimpeur-bloc-noir-et-blanc-bleau", "Grimpeur en action sur un bloc de grès à Fontainebleau, photo noir et blanc", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
      <div class="callout info" style="margin-top:16px"><p>Tarifs, options et conditions : voir la page ${a("pilier", "location crash pad Fontainebleau")}.</p></div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h">${mark("orange", "5")}<h2>Les autres gares de retrait</h2></div>
    ${stationCards("fontainebleau-avon")}
    ${ctas({ label: "Réserver mon crash pad à Fontainebleau-Avon", station: "fontainebleau-avon" })}
    ${related([["pilier", "Location crash pad Fontainebleau"], ["navette", "Navette escalade"], ["spots", "Spots d'escalade Fontainebleau"], ["faq", "FAQ"]])}
  </div>
</section>`
});
