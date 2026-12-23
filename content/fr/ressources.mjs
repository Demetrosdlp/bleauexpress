export default ({ P, a, ext, mark, related, CARTE_ONF }) => {
  const groups = [
    ["Choisir ses blocs : topos et applis", "Les deux se complètent : Boolder pour se repérer sur place, bleau.info pour fouiller avant de partir.", [
      ["https://www.boolder.com/fr", "Boolder", "l'appli gratuite de référence, avec les circuits, les blocs et le GPS. Notre premier conseil si tu viens pour la première fois : ouvre-la avant de partir et repère un circuit à ton niveau."],
      ["https://bleau.info", "bleau.info", "la base de données communautaire de tous les blocs de la forêt, avec photos et commentaires. Idéale pour chercher un bloc précis, vérifier une cotation ou voir si un secteur est signalé fermé."]
    ]],
    ["La forêt est-elle ouverte ?", "À vérifier avant chaque sortie, surtout depuis les incendies de juillet 2026.", [
      [CARTE_ONF, "Carte des accès de l'ONF", "la carte officielle des secteurs ouverts et fermés. C'est elle qui fait foi, avec les arrêtés et les panneaux sur place."],
      ["https://www.onf.fr/", "ONF", "l'Office national des forêts gère la forêt domaniale : actualités, travaux et règles d'accès."],
      ["https://www.cosiroc.fr/", "COSIROC", "le comité qui entretient les sites et les circuits d'escalade. Si les flèches peintes sont lisibles, c'est aussi grâce à lui."]
    ]],
    ["Le train et la météo", "Les deux choses qui changent d'un jour à l'autre. Regarde-les la veille, puis le matin même.", [
      ["https://www.transilien.com/", "Transilien", `horaires, travaux et tarifs de la ligne R, qui relie Paris Gare de Lyon à Melun (≈ ${P.min_melun} min), Bois-le-Roi (≈ ${P.min_bois} min) et Fontainebleau-Avon (≈ ${P.min_avon} min). Vérifie aussi ton train du retour, surtout le week-end.`],
      ["https://meteofrance.com/previsions-meteo-france/fontainebleau/77300", "Météo-France, Fontainebleau", "les prévisions locales. Regarde aussi la pluie des jours d'avant : le grès peut rester humide bien après le retour du soleil."]
    ]],
    ["Guides et conseils", "Pour compléter nos propres guides avec un autre regard.", [
      ["https://climbingaway.fr/", "Climbing Away", "guides et infos pratiques pour grimper à Fontainebleau et ailleurs, utile si Bleau n'est qu'une étape de ton voyage."],
      ["https://www.rectoverso.co/tutoriels/guide-debuter-escalade-fontainebleau", "RectoVerso", "un guide pour débuter le bloc à Fontainebleau, à lire avant une toute première sortie."]
    ]],
    ["Culture bleausarde", "Pour comprendre pourquoi on numérote les blocs et d'où vient l'esprit du lieu.", [
      ["https://fr.wikipedia.org/wiki/Groupe_de_Bleau", "Groupe de Bleau (Wikipédia)", "l'histoire des pionniers de la grimpe en forêt de Fontainebleau."],
      ["https://fr.wikipedia.org/wiki/Site_d%27escalade_de_Fontainebleau", "Site d'escalade de Fontainebleau (Wikipédia)", "une vue d'ensemble de la grimpe à Bleau."],
      ["https://en.wikipedia.org/wiki/Gorges_d%27Apremont", "Gorges d'Apremont (Wikipédia, en anglais)", "l'un des sites les plus emblématiques de la forêt."],
      ["https://fr.wikipedia.org/wiki/%C3%89l%C3%A9phant_(formation_rocheuse)", "L'Éléphant (Wikipédia)", "le célèbre bloc en forme d'éléphant, près de Larchant."]
    ]]
  ];

  return {
    title: "Ressources grimpe Fontainebleau : topos et applis",
    description: "Boolder, bleau.info, topos et liens utiles pour préparer ta session de bloc à Fontainebleau : sélection de ressources par BleauExpress.",
    h1: "Ressources pour grimper à Fontainebleau",
    crumb: "Ressources",
    body: `
<section class="page-head">
  <div class="wrap narrow">
    <p class="kicker">${mark("black", "R")} Topos · applis · culture</p>
    <h1>Ressources pour grimper à Fontainebleau</h1>
    <p class="lead">Notre sélection de liens pour préparer ta session à Bleau : où grimper, quel circuit choisir, et un peu d'histoire pour comprendre la forêt.</p>
  </div>
</section>
<section>
  <div class="wrap narrow prose">
    <p>On ne garde ici que des liens qu'on conseille vraiment aux grimpeurs qui nous écrivent, avec à chaque fois ce à quoi ils servent. Si tu n'en ouvres que trois avant de venir : Boolder pour le circuit, la carte de l'ONF pour les accès, Météo-France pour le grès sec.</p>
    ${groups.map(([g, chapo, items]) => `<h2>${g}</h2><p>${chapo}</p><ul>${items.map(([href, n, d]) => `<li><strong>${ext(href, n)}</strong> : ${d}</li>`).join("")}</ul>`).join("\n    ")}
    <h2>Et nos propres pages</h2>
    <p>Pour préparer ta journée de bout en bout, commence par nos ${a("guides", "guides pour grimper à Bleau")} : venir sans voiture, choisir la saison, débuter, savoir combien de pads prendre. L'état des accès qu'on suit de près est sur ${a("fermetures", "fermetures et risque incendie")}.</p>
    <p>Et pour y aller sans voiture : la ${a("pilier", "location de crash pad à Fontainebleau")} et la ${a("navette", "navette escalade")}. Un lien ne marche plus, ou il en manque un ? Dis-le-nous via la page ${a("contact", "contact")}.</p>
    ${related([["spots", "Spots d'escalade"], ["responsable", "Grimper responsable"], ["gMeteo", "Quand grimper à Bleau ?"], ["faq", "FAQ"]])}
  </div>
</section>`
  };
};
