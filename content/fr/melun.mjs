export default ({ P, rdvLink, stnMark, G, url, a, eur, mark, figure, priceTable, icon, ctas, trainLine, stationCards, todo, related, bookBtn, siFerme }) => ({
  title: `Location crash pad Melun : ${P.melun} €/jour à la gare`,
  description: `Crash pad à ${P.melun} €/jour à retirer en gare de Melun, notre tarif le plus bas. Idéal pour grimper à Fontainebleau sans voiture. Réserve par téléphone.`,
  h1: "Location de crash pad à la gare de Melun",
  crumbs: [["pilier", "Location crash pad Fontainebleau"]],
  crumb: "Gare de Melun",
  schema: ["station:melun"],
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${stnMark("melun")} Gare de Melun · ${eur(P.melun)}/jour · le meilleur prix</p>
      <h1>Location de <em>crash pad</em> à la gare de Melun</h1>
      <p class="lead">Melun, c'est notre gare de cœur et ton crash pad le moins cher : <strong>${eur(P.melun)} la journée</strong>, sangle de portage incluse. Tu descends du train, tu récupères ton pad, et tu files grimper à Bleau.</p>
      ${trainLine("melun")}
      ${ctas({ label: `Réserver à Melun · ${eur(P.melun)}/jour`, station: "melun" })}
    </div>
    <div>${priceTable({ highlight: "melun", links: true, navette: true })}</div>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("blue", "2")}<h2>Pourquoi Melun est la gare la moins chère</h2></div>
      <p>Le tarif de la location dépend de la distance qu'on parcourt pour t'apporter le pad. BleauExpress est basé tout près de la gare de Melun : pas de long trajet, donc pas de frais de déplacement à répercuter. C'est pour ça que le crash pad y coûte ${eur(P.melun)} par jour, contre ${eur(P.bois)} à Bois-le-Roi et ${eur(P.avon)} à Fontainebleau-Avon.</p>
      <p>Si tu viens à plusieurs, l'écart se sent vite. Trois pads pour une bande de potes, c'est ${eur(3 * P.melun)} la journée à Melun. De quoi garder un peu de budget pour l'encas du midi ou pour la ${a("navette", "navette jusqu'aux blocs")}.</p>
      <h2>Accès à la gare de Melun depuis Paris</h2>
      <p>Melun est desservie par la ligne R du Transilien au départ de Paris Gare de Lyon, avec des trains directs en ≈ ${P.min_melun} minutes. C'est la plus rapide des trois gares depuis Paris. Melun est aussi desservie par le RER D, pratique si tu pars du nord ou du sud-est de Paris. Vérifie toujours les horaires du jour sur <a href="https://www.transilien.com/" rel="noopener" target="_blank">transilien.com</a> ou dans l'appli SNCF Connect, surtout le week-end.</p>
      <p><strong>Point de rendez-vous en gare :</strong> Sortie arrière de la gare. ${rdvLink("melun")}</p>
    </div>
    <div>
      ${figure("location-crash-pad-melun", "Bloc de grès entouré de fougères dans la forêt de Fontainebleau, où grimper après le retrait du crash pad à Melun", "", { cls: "tall", sizes: "(min-width: 900px) 440px, 100vw" })}
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("red", "3")}<h2>Les spots depuis Melun</h2></div>
      <p>Melun est au nord de la forêt de Fontainebleau. Depuis la gare, la navette BleauExpress t'emmène à <strong>tous les spots ouverts</strong> : Bas Cuvier, Apremont, Franchard, Rocher Canon, Rocher Saint-Germain, le Calvaire, et les Trois Pignons avec le 95.2${siFerme("95.2")}, Cul de Chien${siFerme("Cul de Chien")} ou la Roche aux Sabots${siFerme("Roche aux Sabots")}. Il n'y a pas de limite selon la gare : tu choisis un site ouvert, on t'y dépose.</p>
      <p>Pour préparer ta journée, ouvre Boolder ou bleau.info et repère un circuit adapté à ton niveau. Notre page ${a("spots", "spots d'escalade à Fontainebleau")} présente les grands classiques.</p>

      <h2>Ta journée type au départ de Melun</h2>
      <ol>
        <li><strong>Le matin :</strong> tu prends un train à Paris Gare de Lyon. On t'attend à Melun avec ton pad (et ta brosse + ton topo si tu as pris l'option à +${eur(P.option)}).</li>
        <li><strong>Direction les blocs :</strong> en navette, départs entre 8h et 11h. Avant 8h, c'est possible avec un supplément de ${eur(P.hors)} par groupe.</li>
        <li><strong>Session :</strong> tu grimpes, tu pares tes potes, tu changes de circuit. Si le grès est humide, on attend qu'il sèche ou on reporte.</li>
        <li><strong>Le soir :</strong> retour navette entre 16h30 et 19h30, et tu reprends le train pour Paris. Le retour du pad se cale avec toi par message, je suis arrangeant.</li>
      </ol>
      <p>Tu préfères t'organiser toi-même ? Pas de souci : le pad est à toi pour la journée, avec retrait le matin à l'heure qui t'arrange. Le retour du pad se cale avec toi par message, je suis arrangeant.</p>

      <h2>Bon à savoir</h2>
      <ul>
        <li>Petit stock (${P.pads} crash pads au total) : réserve à l'avance, surtout les week-ends.</li>
        <li>Une seule navette, donc un seul trajet à la fois : les créneaux se réservent tôt.</li>
        <li>Grimpe responsable : on porte le pad sur le dos grâce à la sangle, on ne le traîne jamais sur le sable ni sur les racines. ${a("responsable", "Nos conseils")}.</li>
      </ul>
    </div>
    <div>
      ${figure("chaussons-escalade-crash-pad", "Chaussons d'escalade posés sur un crash pad, prêts pour une session de bloc à Bleau", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
      <div class="callout info" style="margin-top:16px"><p><strong>Tu veux comparer ?</strong> Toutes les gares, les options et les conditions sont sur la page ${a("pilier", "location crash pad Fontainebleau")}.</p></div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h">${mark("orange", "4")}<h2>Les autres gares</h2></div>
    ${stationCards("melun")}
    ${ctas({ label: `Réserver mon crash pad à Melun`, station: "melun" })}
    ${related([["pilier", "Location crash pad Fontainebleau"], ["navette", "Navette escalade"], ["spots", "Spots d'escalade Fontainebleau"], ["faq", "FAQ"], ["gSansVoiture", "Grimper à Fontainebleau sans voiture"], ["gPads", "Combien de crash pads prendre ?"]])}
  </div>
</section>`
});
