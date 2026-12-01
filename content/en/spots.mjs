export default ({ P, a, ext, eur, mark, figure, placeholder, ctas, map, todo, related, dest, shuttleFrom, bookAttrs }) => {
  const spots = [
    ["Rocher Canon", "In the north of the forest, a popular area with varied circuits and a pine-wood feel.", "canon-saint-germain"],
    ["Rocher Saint-Germain", "An area close to the town of Fontainebleau, handy for a short session or half a day.", "canon-saint-germain"],
    ["Apremont", "The Apremont gorges near Barbizon: a big jumble of boulders, circuits for every level and views over the forest.", "cuvier-apremont"],
    ["Franchard gorges", "A historic area west of Fontainebleau, with several sectors (Isatis, Cuisinière…) and long circuits on beautifully sculpted sandstone.", "franchard"],
    ["Rocher des Demoiselles", "A bouldering area in the same shuttle zone as Drei Zinnen. Explore it with Boolder or bleau.info.", "demoiselles-drei-zinnen"],
    ["Drei Zinnen", "A sector named after an Alpine massif, best explored with Boolder or bleau.info.", "demoiselles-drei-zinnen"],
    ["Bois Rond", "North of the Trois Pignons, a shaded sector popular in warm weather.", "bois-rond"],
    ["Canche aux Merciers", "North of the Trois Pignons, a quiet wooded sector, ideal for linking circuits.", "canche-aux-merciers"],
    ["Rocher de la Reine", "A bouldering area in the forest, best explored with Boolder or bleau.info.", "rocher-de-la-reine"],
    ["91.1", "In the Trois Pignons, a sector known for its wide range of circuits.", "trois-pignons"],
    ["95.2", "In the Trois Pignons, a sector known for its circuits and fine sand at the foot of the boulders.", "trois-pignons"],
    ["Cul de Chien", "In the Trois Pignons, a wide stretch of white sand surrounded by boulders. A unique atmosphere.", "trois-pignons"],
    ["Roche aux Sabots", "In the Trois Pignons, compact boulders and accessible circuits, often recommended for progressing.", "trois-pignons"],
    ["Beauvais", "A more remote bouldering area, best explored with Boolder or bleau.info.", "beauvais"],
    ["Dame Jouanne", "Near Larchant, in the south of the forest, an area known for some of the highest boulders in Font.", "dame-jouanne-elephant"],
    ["The Elephant", "Near Larchant, in the south of the forest, this elephant-shaped boulder is one of the most photographed in Font.", "dame-jouanne-elephant"],
    ["Rocher Gréau", "A more remote area, in the same shuttle zone as Petit Bois. Explore it with Boolder or bleau.info.", "greau-petit-bois"],
    ["Petit Bois", "In the same shuttle zone as Rocher Gréau. Explore it with Boolder or bleau.info.", "greau-petit-bois"],
    ["Calvaire", "On the heights of Fontainebleau, a bouldering area right next to town.", "calvaire"]
  ];
  const SC = { 1: "black", 2: "black", 3: "black", 4: "black" };
  return {
    title: "Best Fontainebleau bouldering areas to visit",
    description: "Bas Cuvier, Apremont, Franchard, Rocher Canon, 95.2, L'Éléphant… The best bouldering areas in Fontainebleau, reachable by shuttle from the station.",
    h1: "Fontainebleau bouldering areas",
    crumb: "Bouldering areas",
    body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${mark("white", "5")} Bouldering · sandstone · forest</p>
      <h1>Fontainebleau bouldering areas</h1>
      <p class="lead">The Fontainebleau forest has hundreds of bouldering areas. These are the ones we drive climbers to, sorted by shuttle zone (the price depends on the zone: see the ${a("navette", "shuttle price grid")}), and they're <strong>all reachable by shuttle from our 3 stations</strong>: Melun, Bois-le-Roi and Fontainebleau-Avon.</p>
      ${ctas({ label: "Book shuttle + crash pad", navette: true })}
    </div>
    ${map()}
  </div>
</section>

<section class="band" id="bas-cuvier">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("orange", "1")}<h2>Bas Cuvier, the birthplace of bouldering</h2></div>
      <p>If Font is the world capital of bouldering, Bas Cuvier is its historic heart. This is where, in <strong>1947</strong>, <strong>Fred Bernik and Pierre Mercier</strong> created the <strong>first marked circuit</strong>. The idea of linking numbered, colour-coded boulders spread around the world, and it still shapes all climbing in Fontainebleau today.</p>
      <p>Bas Cuvier is also home to <strong>La Marie-Rose (6A)</strong>, one of the most famous problems in the forest, a test piece generations of climbers have come to try.</p>
      <p class="spot-meta">Shuttle zone 2 (Cuvier / Apremont) · from ${eur(shuttleFrom("cuvier-apremont"))} per group, return trip · <a ${bookAttrs({ navette: true, dest: "cuvier-apremont" })}>Book →</a></p>
      <p>The area is very busy and the sandstone is worn, sometimes polished. All the more reason to climb carefully: clean shoes, a soft brush, little chalk. ${a("responsable", "Our responsible climbing tips")}.</p>
    </div>
    ${placeholder("Bas Cuvier (recognisable boulder or circuit, no faces)")}
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-h">${mark("blue", "2")}<h2>Other areas we'll take you to</h2></div>
    <ul class="spot-list">
      ${spots.map(([n, d, id]) => { const s = id ? dest(id).secteur : null; return `<li class="spot-item"><h3>${s ? mark(SC[s], s) : mark("white", "?")} ${n}</h3><p>${d}</p><p class="spot-meta">${s ? `Shuttle zone ${s} · from ${eur(shuttleFrom(id))} per group, return trip, from all 3 stations` : "Shuttle from all 3 stations · price on request"} · <a ${bookAttrs({ navette: true, dest: id || "autre" })}>Book →</a></p></li>`; }).join("\n      ")}
    </ul>
    <p class="cta-alt" style="margin-top:14px">${todo("personal tip for each area (level, atmosphere, season)")}</p>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("red", "3")}<h2>Choosing a circuit</h2></div>
      <p>In Font, each circuit is marked by a colour and numbers painted on the rock. Broadly, colours go from kids' and easy circuits (yellow, orange) to the hardest (red, black, white), with blue in between. The exact code can vary between areas, so check your guidebook.</p>
      <p>To plan your day, we recommend two tools:</p>
      <ul>
        <li>${ext("https://www.boolder.com/en", "Boolder")}: the free app with circuits, boulders and GPS, perfect on site.</li>
        <li>${ext("https://bleau.info", "bleau.info")}: the reference database for every boulder in the forest.</li>
      </ul>
      <p>More useful links on our ${a("ressources", "resources")} page.</p>
    </div>
    <div class="cards" style="grid-template-columns:1fr 1fr;margin-top:0">
      ${figure("foret-de-fontainebleau-rochers", "Sandstone rocks beside a sandy path in the Fontainebleau forest", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
      ${figure("foret-de-pins-et-blocs-bleau", "Pine trees and sandstone boulders in the Fontainebleau forest", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
      ${figure("escalade-bloc-fissure-fontainebleau", "Climber hidden by the rock in a sandstone crack in Fontainebleau", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
      ${figure("sentier-foret-fontainebleau-blocs", "Path and mossy boulders in the Fontainebleau forest", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <p>To get there, combine the ${a("navette", "bouldering shuttle")} with a ${a("pilier", "crash pad rental in Fontainebleau")}: station pick-up from ${eur(P.min)}/day.</p>
    ${ctas({ label: "Book now" })}
    ${related([["pilier", "Crash pad rental Fontainebleau"], ["navette", "Bouldering shuttle"], ["responsable", "Responsible climbing"], ["ressources", "Resources"]])}
  </div>
</section>`
  };
};
