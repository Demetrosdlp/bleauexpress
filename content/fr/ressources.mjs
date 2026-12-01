export default ({ a, ext, mark, todo, related }) => {
  const groups = [
    ["Topos & applis", [
      ["https://www.boolder.com/fr", "Boolder", "L'appli gratuite de référence pour trouver les circuits et les blocs, avec GPS. Notre premier conseil."],
      ["https://bleau.info", "bleau.info", "La base de données communautaire de tous les blocs de la forêt, avec photos et commentaires."],
      ["", "BoulderFont", "Ressource sur le bloc à Fontainebleau."]
    ]],
    ["Guides & conseils", [
      ["https://climbingaway.fr/", "Climbing Away", "Guides et infos pratiques pour grimper à Fontainebleau et ailleurs."],
      ["https://www.rectoverso.co/tutoriels/guide-debuter-escalade-fontainebleau", "RectoVerso", "Un guide pour débuter le bloc à Fontainebleau."],
      ["", "La Rivière Dorée", ""]
    ]],
    ["Culture bleausarde", [
      ["https://fr.wikipedia.org/wiki/Groupe_de_Bleau", "Groupe de Bleau (Wikipédia)", "L'histoire des pionniers de la grimpe en forêt de Fontainebleau."],
      ["https://en.wikipedia.org/wiki/Gorges_d%27Apremont", "Gorges d'Apremont (Wikipédia, en anglais)", "L'un des sites les plus emblématiques de la forêt."],
      ["https://fr.wikipedia.org/wiki/%C3%89l%C3%A9phant_(formation_rocheuse)", "L'Éléphant (Wikipédia)", "Le célèbre bloc en forme d'éléphant, près de Larchant."],
      ["https://fr.wikipedia.org/wiki/Site_d%27escalade_de_Fontainebleau", "Site d'escalade de Fontainebleau (Wikipédia)", "Vue d'ensemble de la grimpe à Bleau."]
    ]],
    ["Gestion de la forêt", [
      ["https://www.cosiroc.fr/", "COSIROC", "Le comité qui entretient les sites et les circuits d'escalade de la forêt."],
      ["https://www.onf.fr/", "ONF", "L'Office national des forêts, gestionnaire de la forêt domaniale."]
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
    ${groups.map(([g, items]) => `<h2>${g}</h2><ul>${items.map(([href, n, d]) => `<li><strong>${href ? ext(href, n) : n}</strong>${d ? " : " + d : ""}${href ? "" : " " + todo("lien et description de " + n)}</li>`).join("")}</ul>`).join("\n    ")}
    <h2>Météo et séchage du grès</h2>
    <p>Après la pluie, le grès doit sécher avant de grimper : ${a("responsable", "voir nos règles pour grimper responsable")}. Tes sources pour vérifier la météo et l'état du rocher : ${todo("sites météo / applis que tu utilises pour savoir si le grès est sec")}</p>
    <h2>Les coups de cœur de Matteo</h2>
    <p>${todo("3-5 ressources perso (topo papier, compte Instagram, vidéo, livre…) avec une ligne chacune")}</p>
    <p>Et pour y aller sans voiture : la ${a("pilier", "location de crash pad à Fontainebleau")} et la ${a("navette", "navette escalade")}.</p>
    ${related([["spots", "Spots d'escalade"], ["responsable", "Grimper responsable"], ["faq", "FAQ"]])}
  </div>
</section>`
  };
};
