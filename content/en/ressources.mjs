export default ({ a, ext, mark, todo, related }) => {
  const groups = [
    ["Guidebooks & apps", [
      ["https://www.boolder.com/en", "Boolder", "The go-to free app to find circuits and boulders, with GPS. Our first tip."],
      ["https://bleau.info", "bleau.info", "The community database of every boulder in the forest, with photos and comments."],
      ["", "BoulderFont", "A Fontainebleau bouldering resource."]
    ]],
    ["Guides & tips", [
      ["https://climbingaway.fr/", "Climbing Away", "Guides and practical info for climbing in Fontainebleau and beyond."],
      ["https://www.rectoverso.co/tutoriels/guide-debuter-escalade-fontainebleau", "RectoVerso", "A beginner's guide to bouldering in Fontainebleau (in French)."],
      ["", "La Rivière Dorée", ""]
    ]],
    ["Font culture", [
      ["https://fr.wikipedia.org/wiki/Groupe_de_Bleau", "Groupe de Bleau (Wikipedia, French)", "The pioneers of climbing in the Fontainebleau forest."],
      ["https://en.wikipedia.org/wiki/Gorges_d%27Apremont", "Gorges d'Apremont (Wikipedia)", "One of the forest's most iconic areas."],
      ["https://fr.wikipedia.org/wiki/%C3%89l%C3%A9phant_(formation_rocheuse)", "L'Éléphant (Wikipedia, French)", "The famous elephant-shaped boulder near Larchant."],
      ["https://en.wikipedia.org/wiki/Fontainebleau_rock_climbing", "Fontainebleau rock climbing (Wikipedia)", "An overview of climbing in Font."]
    ]],
    ["Forest management", [
      ["https://www.cosiroc.fr/", "COSIROC", "The committee that maintains climbing areas and circuits in the forest."],
      ["https://www.onf.fr/", "ONF", "The French national forestry office, which manages the state forest."]
    ]]
  ];
  return {
    title: "Fontainebleau bouldering resources: guides & apps",
    description: "Boolder, bleau.info, guidebooks and useful links to plan your bouldering trip to Fontainebleau, selected by BleauExpress.",
    h1: "Fontainebleau bouldering resources",
    crumb: "Resources",
    body: `
<section class="page-head">
  <div class="wrap narrow">
    <p class="kicker">${mark("black", "R")} Guidebooks · apps · culture</p>
    <h1>Fontainebleau bouldering resources</h1>
    <p class="lead">Our pick of links to plan your trip to Font: where to climb, which circuit to choose, and a bit of history to understand the forest.</p>
  </div>
</section>
<section>
  <div class="wrap narrow prose">
    ${groups.map(([g, items]) => `<h2>${g}</h2><ul>${items.map(([href, n, d]) => `<li><strong>${href ? ext(href, n) : n}</strong>${d ? ": " + d : ""}${href ? "" : " " + todo("link and description for " + n)}</li>`).join("")}</ul>`).join("\n    ")}
    <h2>Weather and drying sandstone</h2>
    <p>After rain, the sandstone must dry before you climb: ${a("responsable", "see our responsible climbing rules")}. Sources to check the weather and the rock: ${todo("weather sites / apps you use to know if the sandstone is dry")}</p>
    <h2>Matteo's favourites</h2>
    <p>${todo("3-5 personal resources (guidebook, Instagram account, video, book…) with one line each")}</p>
    <p>And to get there without a car: ${a("pilier", "crash pad rental in Fontainebleau")} and our ${a("navette", "bouldering shuttle")}.</p>
    ${related([["spots", "Bouldering areas"], ["responsable", "Responsible climbing"], ["faq", "FAQ"]])}
  </div>
</section>`
  };
};
