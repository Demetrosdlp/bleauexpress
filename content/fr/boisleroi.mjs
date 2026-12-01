export default ({ P, rdvLink, stnMark, G, url, a, eur, mark, figure, priceTable, icon, ctas, trainLine, stationCards, todo, related }) => ({
  title: `Location crash pad Bois-le-Roi : retrait en gare, ${P.bois} €/j`,
  description: `Loue ton crash pad à la gare de Bois-le-Roi pour ${P.bois} €/jour et file grimper à Bleau sans voiture. Sangle incluse, 7j/7 de 8h à 20h. Réserve par téléphone.`,
  h1: "Location de crash pad à la gare de Bois-le-Roi",
  crumbs: [["pilier", "Location crash pad Fontainebleau"]],
  crumb: "Gare de Bois-le-Roi",
  schema: ["station:bois-le-roi"],
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${stnMark("bois-le-roi")} Gare de Bois-le-Roi · ${eur(P.bois)}/jour · au bord de la forêt</p>
      <h1>Location de <em>crash pad</em> à la gare de Bois-le-Roi</h1>
      <p class="lead">Bois-le-Roi, c'est la gare du juste milieu sur la ligne R : un village en lisière de la forêt de Fontainebleau, à ≈ ${P.min_bois} min de Paris. Ton crash pad t'y attend pour <strong>${eur(P.bois)} la journée</strong>, sangle de portage comprise.</p>
      ${trainLine("bois-le-roi")}
      ${ctas({ label: `Réserver à Bois-le-Roi · ${eur(P.bois)}/jour`, station: "bois-le-roi" })}
    </div>
    <div>${priceTable({ highlight: "bois-le-roi", links: true })}</div>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("blue", "2")}<h2>Bois-le-Roi, le bon compromis</h2></div>
      <p>Entre Melun et Fontainebleau-Avon, Bois-le-Roi coche beaucoup de cases. Le trajet en train reste court depuis Paris Gare de Lyon, la gare est à taille humaine, et on est déjà dans l'ambiance forêt dès la sortie du quai. Pour le crash pad, tu paies ${eur(P.bois)} la journée. C'est plus qu'à Melun, parce qu'on fait la route jusqu'à toi, et moins qu'à Fontainebleau-Avon, qui est plus loin de notre base.</p>
      <p>C'est souvent la gare préférée des grimpeurs qui viennent pour la journée et veulent limiter le temps de transport. Tu sors du train, on te remet ton pad, et la session peut commencer.</p>
      <h2>Venir à Bois-le-Roi en train</h2>
      <p>Bois-le-Roi est sur la ligne R du Transilien, au départ de Paris Gare de Lyon et sans changement. Compte ≈ ${P.min_bois} minutes de trajet, selon le train. Tous les trains ne s'arrêtent pas forcément à chaque gare, alors vérifie bien l'arrêt « Bois-le-Roi » en réservant ton billet ou dans l'appli SNCF Connect, et consulte les horaires du jour sur <a href="https://www.transilien.com/" rel="noopener" target="_blank">transilien.com</a>.</p>
      <p><strong>Où on se retrouve :</strong> ${rdvLink("bois-le-roi")}<br>${todo("point de rendez-vous exact à la gare de Bois-le-Roi")}</p>
    </div>
    <div>
      ${figure("location-crash-pad-bois-le-roi", "Crash pad BleauExpress au pied d'un gros bloc de grès en forêt de Fontainebleau, près de Bois-le-Roi", "", { cls: "tall", sizes: "(min-width: 900px) 440px, 100vw" })}
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("red", "3")}<h2>Grimper depuis Bois-le-Roi</h2></div>
      <p>Depuis la gare de Bois-le-Roi, la navette BleauExpress dessert <strong>tous les sites de bloc</strong>. Tu peux viser les classiques du nord de la forêt comme le Rocher Canon, partir vers Apremont et le Bas Cuvier, ou pousser jusqu'aux Trois Pignons pour le 95.2, la Canche aux Merciers ou Bois Rond. Le trajet est privatisé, pour ${P.grimpeurs} grimpeurs maximum, avec les pads dans le coffre.</p>
      <p><strong>À pied depuis la gare :</strong> ${todo("spots accessibles à pied depuis la gare de Bois-le-Roi (liste + temps de marche)")}</p>

      <h2>Organiser une sortie à plusieurs</h2>
      <p>Bois-le-Roi se prête bien aux sorties en groupe. Un exemple : vous êtes trois, vous prenez deux crash pads (${eur(2 * P.bois)} la journée) et la navette pour aller au pied des blocs. Deux pads côte à côte couvrent bien la réception sur la plupart des blocs, et chacun pare à tour de rôle. Pour des blocs plus hauts, un troisième pad rassure.</p>
      <p>Pense à l'option brosse + topo (+${eur(P.option)}/jour) si personne n'a de matériel. La brosse souple sert à enlever l'excès de magnésie sans abîmer le grès. Le topo évite de passer la matinée à chercher le départ du circuit.</p>

      <h2>Horaires et retour</h2>
      <p>On est disponibles 7j/7, de 8h à 20h. Le retrait et le retour se calent avec toi : tôt le matin si tu veux profiter de la fraîcheur, plus tard si tu arrives en fin de matinée. En navette, les retours se font entre 16h30 et 19h30. Après 19h30, compte un supplément de ${eur(P.tard)} par groupe.</p>
      <p>Comme notre stock est petit (${P.pads} crash pads) et qu'on n'a qu'une navette, <strong>réserve à l'avance</strong>, surtout pour un samedi de printemps ou d'automne, les meilleures saisons pour grimper à Bleau.</p>
    </div>
    <div>
      ${figure("bloc-escalade-fougeres-fontainebleau", "Blocs de grès et fougères sous les pins, forêt de Fontainebleau", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
      <div class="callout warn" style="margin-top:16px"><p><strong>Grès humide = on ne grimpe pas.</strong> Après la pluie, le grès devient fragile et les prises cassent. On t'aide à décaler ta sortie si la météo tourne. ${a("responsable", "Grimper responsable à Bleau")}.</p></div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h">${mark("orange", "4")}<h2>Comparer avec les autres gares</h2></div>
    <p>Tous les tarifs et les conditions sont sur la page ${a("pilier", "location crash pad Fontainebleau")}.</p>
    ${stationCards("bois-le-roi")}
    ${ctas({ label: "Réserver mon crash pad à Bois-le-Roi", station: "bois-le-roi" })}
    ${related([["pilier", "Location crash pad Fontainebleau"], ["navette", "Navette escalade"], ["spots", "Spots d'escalade Fontainebleau"], ["faq", "FAQ"]])}
  </div>
</section>`
});
