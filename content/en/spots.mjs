export default ({ P, a, ext, eur, mark, figure, ctas, map, related, dest, shuttlePriceText, sector, bookAttrs, fireNote, spotFerme, partieFermee, nomPartie, priceTable, foretDate, FERMES }) => {
  const spots = [
    ["Rocher Canon", "In the north of the forest, a popular area with varied circuits and a pine-wood feel.", "canon-saint-germain"],
    ["Rocher Saint-Germain", "An area close to the town of Fontainebleau, handy for a short session or half a day.", "canon-saint-germain"],
    ["Apremont", "The Apremont gorges near Barbizon: a big jumble of boulders, circuits for every level and views over the forest.", "cuvier-apremont"],
    ["Franchard gorges", "A historic area west of Fontainebleau, with several sectors (Isatis, Cuisinière…) and long circuits on beautifully sculpted sandstone.", "franchard"],
    ["Rocher des Demoiselles", "", "demoiselles-drei-zinnen"],
    ["Drei Zinnen", "", "demoiselles-drei-zinnen"],
    ["Bois Rond", "North of the Trois Pignons, a shaded sector popular in warm weather.", "bois-rond"],
    ["Canche aux Merciers", "North of the Trois Pignons, a quiet wooded sector, ideal for linking circuits.", "canche-aux-merciers"],
    ["Rocher de la Reine", "", "rocher-de-la-reine"],
    ["91.1", "In the Trois Pignons, a sector known for its wide range of circuits.", "trois-pignons"],
    ["95.2", "In the Trois Pignons, a sector known for its circuits and fine sand at the foot of the boulders.", "trois-pignons"],
    ["Cul de Chien", "In the Trois Pignons, a wide stretch of white sand surrounded by boulders. A unique atmosphere.", "trois-pignons"],
    ["Roche aux Sabots", "In the Trois Pignons, compact boulders and accessible circuits, often recommended for progressing.", "trois-pignons"],
    ["Beauvais", "", "beauvais"],
    ["Dame Jouanne", "Near Larchant, in the south of the forest, an area known for some of the highest boulders in Font.", "dame-jouanne-elephant"],
    ["The Elephant", "Near Larchant, in the south of the forest, this elephant-shaped boulder is one of the most photographed in Font.", "dame-jouanne-elephant"],
    ["Rocher Gréau", "", "greau-petit-bois"],
    ["Petit Bois", "", "greau-petit-bois"],
    ["Calvaire", "On the heights of Fontainebleau, a bouldering area right next to town.", "calvaire"]
  ];
  /* open areas only: a closed one comes back by itself when data/foret.json says so */
  const ouverts = spots.filter(([n]) => !spotFerme(n));
  const debut = [["Apremont", "a big jumble of boulders near Barbizon with circuits for every level"], ["Rocher Canon", "varied circuits in a pine wood, in the north of the forest"], ["Canche aux Merciers", "quiet, wooded and ideal for linking circuits"]].filter(([n]) => !spotFerme(n));
  const faq = [
    { q: "Is Fontainebleau good for beginners?",
      a: `<p>Yes. Many boulders are low, and the colour-coded circuits let you start with the easiest problems and build up. Bring a crash pad, have someone spot you, and read our guide to your ${a("gDebuter", "first time bouldering in Fontainebleau")}.</p>` },
    { q: "Can you go bouldering in Fontainebleau as a day trip from Paris?",
      a: `<p>Yes. Trains on line R take about ${P.min_melun} to ${P.min_avon} minutes from Paris Gare de Lyon, depending on the station. Take a morning train, ride the shuttle to the boulders between 8 and 11am, and be back at the station between 4:30 and 7:30pm.</p>` },
    { q: "Do I need a car to climb in Font?",
      a: `<p>No. Most areas are several kilometres from the stations, but our ${a("navette", "bouldering shuttle")} covers that part from Melun, Bois-le-Roi or Fontainebleau-Avon, from ${eur(P.navette)} return for a group of up to ${P.grimpeurs}.</p>` },
    { q: "Where can I rent a crash pad for Fontainebleau?",
      a: `<p>BleauExpress hands you the pad at the station: ${eur(P.melun)} a day at Melun, ${eur(P.bois)} at Bois-le-Roi and ${eur(P.avon)} at Fontainebleau-Avon, carry strap included and no cash deposit. See ${a("pilier", "crash pad rental in Fontainebleau")}.</p>` },
    { q: "What is the best time of year for bouldering in Fontainebleau?",
      a: `<p>Spring and autumn are the safest bets. Cold, dry winter days give superb friction, and in summer you should climb early or late and stay in the shade. Dry rock matters more than the month: see the ${a("gMeteo", "best time to climb in Fontainebleau")}.</p>` },
    { q: "Can you climb in Fontainebleau after rain?",
      a: `<p>Not until the rock is dry. Wet sandstone is weaker and holds can snap for good. Drying time depends on the rain, the wind, the sun and the area. If your day is rained off, we reschedule or cancel at no cost.</p>` },
    { q: "Are some Fontainebleau bouldering areas closed?",
      a: `<p>${FERMES.length ? "Yes, areas burnt in the July 2026 fires are still off limits. This page only lists areas that are open, as of " + foretDate + "." : "None of the areas our shuttle serves is reported closed, as of " + foretDate + "."} Check ${a("fermetures", "closures and fire risk")} before you travel.</p>` }
  ];
  return {
    title: "Fontainebleau bouldering: areas, seasons, getting there",
    description: `Fontainebleau bouldering guide: open areas, colour circuits, best season, train from Paris, crash pads from €${P.min}/day and a shuttle to the boulders.`,
    h1: "Fontainebleau bouldering: where to climb, when to go, how to get there",
    crumb: "Fontainebleau bouldering",
    schema: ["location", "navette"],
    faq,
    body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${mark("white", "5")} Bouldering · sandstone · forest</p>
      <h1><em>Fontainebleau bouldering</em>: where to climb, when to go, how to get there</h1>
      <p class="lead">Fontainebleau, "Font" or "Bleau" to climbers, is the most famous bouldering forest in the world, and its stations are only ${P.min_melun} to ${P.min_avon} minutes or so by train from Paris. This guide covers what makes it special, which areas are open, the best season, the train, and how to get a crash pad and yourself to the boulders without a car.</p>
      ${ctas({ label: "Book shuttle + crash pad", navette: true })}
    </div>
    ${map()}
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("orange", "1")}<h2>What makes Fontainebleau bouldering unique</h2></div>
      <h3>The sandstone</h3>
      <p>Font boulders are fine-grained sandstone, scattered under pines and oaks and often sitting on sand. Holds tend to be rounded, so you rely on friction, balance and precise feet more than on pulling hard. If you mostly climb indoors, expect to feel clumsy for an hour or two. That's normal, and it's half the fun.</p>
      <h3>The colour circuits</h3>
      <p>Font is where the marked circuit was invented. A circuit is a series of boulders numbered in one colour: you follow the numbers from one to the next, and by the end you've had a full session and a walk in the woods. The colour gives an idea of the difficulty. Yellow and orange are the easy ones, blue sits in the middle, and red, black and white are hard. The exact code can vary between areas, so check your guidebook.</p>
      <h3>The grades</h3>
      <p>The "Font" grades used in climbing gyms far beyond France, such as 6A or 7A, take their name from this forest. Don't expect to match your gym grade on day one. Start well below it, get used to the rock, then try something harder.</p>
      <p>All levels climb here side by side. A beginner on a yellow circuit and an expert on a black one often share the same clearing. ${a("gDebuter", "First time bouldering in Fontainebleau")} explains circuits, spotting and falling in more detail.</p>
    </div>
    ${figure("grimpeur-devers-gres-fontainebleau", "Climber on an overhanging sandstone boulder, Fontainebleau bouldering with a crash pad below", "", { cls: "tall", sizes: "(min-width: 900px) 440px, 100vw" })}
  </div>
</section>

<section id="bas-cuvier">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("red", "2")}<h2>Bas Cuvier, where circuits began</h2></div>
      <p>If Font is the world capital of bouldering, Bas Cuvier is its historic heart. This is where, in <strong>1947</strong>, <strong>Fred Bernik and Pierre Mercier</strong> created the <strong>first marked circuit</strong>. The idea of linking numbered, colour-coded boulders spread around the world, and it still shapes all climbing in Fontainebleau today.</p>
      <p>Bas Cuvier is also home to <strong>La Marie-Rose (6A)</strong>, one of the most famous problems in the forest, a test piece generations of climbers have come to try.</p>
      <p class="spot-meta">Shuttle zone 2 (Cuvier / Apremont) · ${shuttlePriceText("cuvier-apremont")} · <a ${bookAttrs({ navette: true, dest: "cuvier-apremont" })}>Book →</a></p>
      <p>The area is very busy and the sandstone is worn, sometimes polished. All the more reason to climb carefully: clean shoes, a soft brush, little chalk.</p>
    </div>
    ${figure("grimpeur-bloc-gres-bleau", "Climber on an overhanging sandstone boulder, face hidden by his arm, Fontainebleau forest", "Fontainebleau forest", { sizes: "(min-width: 900px) 440px, 100vw" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h">${mark("blue", "3")}<h2>Best open areas you can reach by shuttle</h2></div>
    <p>The forest has hundreds of bouldering areas. These are the ones we drive climbers to from Melun, Bois-le-Roi and Fontainebleau-Avon. The number is the shuttle zone, which sets the price (see the ${a("navette", "shuttle price grid")}). <strong>Only areas open to climbers are listed</strong>, as of ${foretDate}.</p>
    ${debut.length ? `<p><strong>Not sure where to start?</strong> ${debut.map(([n, d]) => `${n}: ${d}`).join(". ")}.</p>` : ""}
    <ul class="spot-list" style="margin-top:18px">
      ${ouverts.map(([n, d, id]) => {
        const s = dest(id).secteur, pf = partieFermee(id), touche = pf && pf.nom === n;
        return `<li class="spot-item"><h3>${sector(s)} ${n}</h3>${d ? `<p>${d}</p>` : ""}${touche ? `<p><strong>Open sectors only.</strong> Still closed: ${pf.parties?.length ? pf.parties.join(", ") : nomPartie(pf)}.</p>` : ""}<p class="spot-meta">Shuttle zone ${s} · ${shuttlePriceText(id)} · <a ${bookAttrs({ navette: true, dest: id })}>Book →</a></p></li>`; }).join("\n      ")}
    </ul>
    ${fireNote()}
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("orange", "4")}<h2>When to go</h2></div>
      <p>You can climb all year, as long as the rock is dry.</p>
      <ul>
        <li><strong>Spring and autumn</strong> are the classic seasons: mild days, cool air and good friction. Weekends are popular, so book early.</li>
        <li><strong>Winter</strong> has superb days when it's cold, dry and sunny. Days are short and damp rock dries slowly.</li>
        <li><strong>Summer</strong> means early starts, late sessions and shaded areas. In dry spells, access can be restricted because of the fire risk.</li>
      </ul>
      <p>Keep your plans flexible and look at the weather of the days before your trip, not just the day itself. Our guide to the ${a("gMeteo", "best time to climb in Fontainebleau")} explains how to tell whether the sandstone is really dry.</p>

      <h2>Getting there from Paris by train</h2>
      <p>Take Transilien line R from Paris Gare de Lyon, with no change: about ${P.min_melun} minutes to Melun, ${P.min_bois} to Bois-le-Roi and ${P.min_avon} to Fontainebleau-Avon. These times are approximate, so check the timetable for your day. Tickets, platforms and stations are covered in ${a("gTrain", "from Paris to Fontainebleau by train")}.</p>
      <p>The train is the easy part. The boulders are spread across a large forest, often several kilometres from any station, and that's where most car-free trips get stuck. Our shuttle was set up for exactly that. For a full sample day with costs, read ${a("gSansVoiture", "bouldering in Fontainebleau without a car")}.</p>
    </div>
    <div class="cards" style="grid-template-columns:1fr 1fr;margin-top:0">
      ${figure("foret-de-fontainebleau-rochers", "Sandstone rocks beside a sandy path in the Fontainebleau forest", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
      ${figure("foret-de-pins-et-blocs-bleau", "Pine trees and sandstone boulders in the Fontainebleau forest", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
      ${figure("escalade-bloc-fissure-fontainebleau", "Climber hidden by the rock in a sandstone crack in Fontainebleau", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
      ${figure("sentier-foret-fontainebleau-blocs", "Path and mossy boulders in the Fontainebleau forest", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
    </div>
  </div>
</section>

<section class="band-forest">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("white", "5")}<h2>Crash pads at the station, shuttle to the boulders</h2></div>
      <p>You don't need to fly with a crash pad or carry one through the metro. We meet you at the station with it, between 8am and 8pm, 7 days a week. Show an ID, no cash deposit. For several days, you keep the same pad and pay a lower price for each extra day.</p>
      <p>The ${a("navette", "BleauExpress shuttle")} then drives your group, up to ${P.grimpeurs} climbers with pads, to the area you've chosen and brings you back in the evening. It costs ${eur(P.navette)} to ${eur(P.navetteMax)} return <strong>for the whole group</strong>, depending on the station and the area.</p>
      <p>For two or three climbers, two pads work well. Add one for tall boulders or uneven landings: ${a("gPads", "how many crash pads do you need?")} We have ${P.pads} pads and one shuttle, so book ahead. Full conditions are on the ${a("pilier", "crash pad rental in Fontainebleau")} page.</p>
    </div>
    <div>${priceTable({ links: true })}</div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("black", "6")}<h2>The rules that keep Font climbable</h2></div>
      <ul>
        <li><strong>Never climb on wet sandstone.</strong> It gets weaker when damp, and a broken hold is gone for everyone.</li>
        <li><strong>Use a soft brush,</strong> never a wire one, and brush off your tick marks when you leave.</li>
        <li><strong>Go easy on chalk.</strong> It builds up and clogs the grain of the rock.</li>
        <li><strong>Clean your shoes</strong> before stepping on. Sand under the sole wears the holds.</li>
        <li><strong>Carry your pad,</strong> don't drag it, and stay on the paths.</li>
        <li><strong>Respect closures.</strong> Never cross a barrier or a closure sign, even if the boulders behind it look fine.</li>
        <li><strong>Take all your rubbish home.</strong> No fires, no camping.</li>
      </ul>
      <p>The reasons behind each one are in ${a("responsable", "responsible bouldering in Fontainebleau")}.</p>
      <h2>Tools to pick your circuit</h2>
      <ul>
        <li>${ext("https://www.boolder.com/en", "Boolder")}: the free app with circuits, boulders and GPS, perfect on site.</li>
        <li>${ext("https://bleau.info", "bleau.info")}: the reference database for every boulder in the forest.</li>
      </ul>
      <p>More links, with our comments, on the ${a("ressources", "resources")} page.</p>
    </div>
    <div>${figure("crash-pad-bloc-gres-foret", "Crash pad lying flat on the sand at the foot of a Fontainebleau sandstone boulder", "", { sizes: "(min-width: 900px) 440px, 100vw" })}</div>
  </div>
</section>

<section class="band">
  <div class="wrap narrow">
    <h2>Fontainebleau bouldering: common questions</h2>
    <div class="faq-list">
      ${faq.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${f.q}</summary><div class="ans">${f.a}</div></details>`).join("\n      ")}
    </div>
    ${ctas({ label: "Book now", navette: true })}
    ${related([["pilier", "Crash pad rental Fontainebleau"], ["navette", "Bouldering shuttle"], ["gDebuter", "First time bouldering in Fontainebleau"], ["gMeteo", "Best time to climb"], ["gTrain", "Paris to Fontainebleau by train"], ["contact", "Contact & booking"]])}
  </div>
</section>`
  };
};
