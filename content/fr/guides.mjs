export default ({ a, mark, guideCards, ctas, related, P, eur }) => ({
  title: "Guides pour grimper à Fontainebleau | BleauExpress",
  description: "Nos guides pour grimper à Bleau : venir sans voiture depuis Paris, débuter le bloc, choisir le nombre de crash pads. Conseils simples et tarifs à jour.",
  h1: "Guides pour grimper à Fontainebleau",
  crumb: "Guides",
  body: `
<section class="page-head">
  <div class="wrap narrow prose">
    <p class="kicker">${mark("black", "G")} Conseils · Bleau sans voiture</p>
    <h1>Guides pour grimper à Fontainebleau</h1>
    <p class="lead">Des guides courts et concrets pour préparer ta session de bloc à Bleau : comment venir depuis Paris sans voiture, par où commencer quand on débute, combien de crash pads prévoir.</p>
    <p>Ils s'appuient sur ce qu'on fait tous les jours avec BleauExpress : la ${a("pilier", "location de crash pad à Fontainebleau")} avec retrait en gare (dès ${eur(P.min)}/jour) et la ${a("navette", "navette escalade")} entre les gares et les blocs.</p>
  </div>
</section>
<section class="band">
  <div class="wrap">
    ${guideCards()}
  </div>
</section>
<section>
  <div class="wrap narrow prose">
    <h2>Avant de partir</h2>
    <p>Trois réflexes valent pour toutes les sorties : regarder la météo (on ne grimpe jamais sur du grès humide), préparer son circuit avec Boolder ou bleau.info, et lire nos règles pour ${a("responsable", "grimper responsable à Bleau")}. Pour le reste, la ${a("faq", "FAQ")} répond aux questions pratiques.</p>
    ${ctas({ label: "Réserver un crash pad" })}
    ${related([["pilier", "Location crash pad Fontainebleau"], ["navette", "Navette escalade Fontainebleau"], ["spots", "Spots d'escalade"], ["faq", "FAQ"]])}
  </div>
</section>`
});
