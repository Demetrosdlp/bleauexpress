export default ({ P, a, ext, mark, related, CARTE_ONF }) => {
  const groups = [
    ["Choosing your boulders: guidebooks and apps", "These two work well together: Boolder to find your way on site, bleau.info to dig around before you travel.", [
      ["https://www.boolder.com/en", "Boolder", "the go-to free app, with circuits, boulders and GPS. If it's your first trip, open it before you leave and pick a circuit at your level."],
      ["https://bleau.info", "bleau.info", "the community database of every boulder in the forest, with photos and comments. Best for looking up a specific problem, checking a grade or seeing whether an area is flagged as closed."]
    ]],
    ["Is the forest open?", "Check before every trip, especially since the July 2026 fires.", [
      [CARTE_ONF, "ONF access map (in French)", "the official map of open and closed sectors; red means closed. Together with the prefect's orders and the signs on site, it's the only one that counts."],
      ["https://www.onf.fr/", "ONF (in French)", "the national forestry office, which manages the state forest: news, works and access rules."],
      ["https://www.cosiroc.fr/", "COSIROC (in French)", "the committee that maintains climbing areas and circuits. If you can read the painted arrows, it's partly thanks to them."]
    ]],
    ["Trains and weather", "The two things that change from one day to the next. Look the night before, then again in the morning.", [
      ["https://www.transilien.com/", "Transilien", `timetables, engineering works and fares for line R, which links Paris Gare de Lyon with Melun (≈ ${P.min_melun} min), Bois-le-Roi (≈ ${P.min_bois} min) and Fontainebleau-Avon (≈ ${P.min_avon} min). Check your return train too, especially at weekends.`],
      ["https://meteofrance.com/previsions-meteo-france/fontainebleau/77300", "Météo-France, Fontainebleau (in French)", "the local forecast. Look at the rain over the previous days as well: sandstone can stay damp long after the sun comes back."]
    ]],
    ["Guides and tips", "To round out our own guides with another point of view.", [
      ["https://climbingaway.fr/", "Climbing Away", "guides and practical info for climbing in Fontainebleau and beyond, useful if Font is one stop on a longer trip."],
      ["https://www.rectoverso.co/tutoriels/guide-debuter-escalade-fontainebleau", "RectoVerso (in French)", "a beginner's guide to bouldering in Fontainebleau."]
    ]],
    ["Font culture", "To understand why the boulders are numbered, and where the local spirit comes from.", [
      ["https://en.wikipedia.org/wiki/Fontainebleau_rock_climbing", "Fontainebleau rock climbing (Wikipedia)", "an overview of climbing in Font."],
      ["https://fr.wikipedia.org/wiki/Groupe_de_Bleau", "Groupe de Bleau (Wikipedia, French)", "the pioneers of climbing in the Fontainebleau forest."],
      ["https://en.wikipedia.org/wiki/Gorges_d%27Apremont", "Gorges d'Apremont (Wikipedia)", "one of the forest's most iconic areas."],
      ["https://fr.wikipedia.org/wiki/%C3%89l%C3%A9phant_(formation_rocheuse)", "L'Éléphant (Wikipedia, French)", "the famous elephant-shaped boulder near Larchant."]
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
    <p>Looking for the areas themselves, the seasons and the way there? Start with our main guide to ${a("spots", "Fontainebleau bouldering")}. This page is the toolbox that goes with it: only links we really recommend to climbers who write to us, and what each one is good for.</p>
    <p>If you only open three before you travel, make it Boolder for the circuit, the ONF map for access, and Météo-France for dry rock.</p>
    ${groups.map(([g, chapo, items]) => `<h2>${g}</h2><p>${chapo}</p><ul>${items.map(([href, n, d]) => `<li><strong>${ext(href, n)}</strong>: ${d}</li>`).join("")}</ul>`).join("\n    ")}
    <h2>Our own pages</h2>
    <p>To plan your day from start to finish, see our ${a("guides", "bouldering guides")}: coming without a car, picking the season, your first time, how many pads to bring. The access situation we keep an eye on is on ${a("fermetures", "closures and fire risk")}.</p>
    <p>And to get there without a car: ${a("pilier", "crash pad rental in Fontainebleau")} and our ${a("navette", "bouldering shuttle")}. Found a dead link, or think one is missing? Tell us through the ${a("contact", "contact")} page.</p>
    ${related([["spots", "Fontainebleau bouldering"], ["responsable", "Responsible climbing"], ["gMeteo", "Best time to climb"], ["faq", "FAQ"]])}
  </div>
</section>`
  };
};
