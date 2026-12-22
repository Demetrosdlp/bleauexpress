export default ({ a, mark, guideCards, ctas, related, P, eur, url, versLangue }) => ({
  title: "Guides pour grimper à Fontainebleau | BleauExpress",
  description: `Nos guides pour grimper à Bleau : venir en train, choisir la saison, débuter, louer son crash pad et savoir combien en prendre. Tarifs à jour.`,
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
    <h2 class="h-small" style="margin-top:28px">Pages pratiques</h2>
    <div class="cards cards-3">
      <a class="card" href="${url("paris")}"><span class="card-top">${mark("orange", "P")}</span><span class="card-t">Location crash pad depuis Paris</span><span class="card-s">Voyage les mains libres : le pad t'attend à la descente du train.</span></a>
      <a class="card" href="${url("fermetures")}"><span class="card-top">${mark("red", "!")}</span><span class="card-t">Fermetures et risque incendie</span><span class="card-s">La forêt est-elle ouverte ? Où vérifier, et ce que devient ta réservation.</span></a>
    </div>
    <p style="margin-top:18px">Auf Deutsch: ${versLangue("pilier", "de", "Crashpad-Verleih in Fontainebleau")} · ${versLangue("gDebuter", "de", "Bouldern in Fontainebleau für Anfänger")}</p>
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
