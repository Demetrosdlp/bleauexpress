export default ({ P, a, ext, eur, mark, figure, ctas, related, guideCards, shuttlePriceText, fireNote, versLangue, siFerme, spotFerme, lienFerme }) => ({
  title: "First time bouldering in Fontainebleau",
  description: "First trip to Font? How the colour circuits work, how to pick an area, what gear to bring and the sandstone rules, explained simply.",
  h1: "First time bouldering in Fontainebleau: where to go and what to bring",
  crumb: "First time in Font",
  crumbs: [["guides", "Guides"]],
  article: { published: "2026-12-01" },
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("black", "G")} Guide · first steps in Font</p>
      <h1>First time bouldering in Fontainebleau: where to go and what to bring</h1>
      <p class="lead">The Fontainebleau forest is one of the best places in the world to discover bouldering. There are countless boulders, many of them low, and they're marked in circuits. You just need to know how to read those circuits, pick an area and bring the right gear.</p>
    </div>
    ${figure("chaussons-escalade-crash-pad", "Climbing shoes on a crash pad at the foot of a boulder, Fontainebleau forest", "", { sizes: "(min-width: 900px) 440px, 100vw", eager: true })}
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Bouldering in Font, in a nutshell</h2>
    <p>Bouldering is climbing without a rope, on rocks a few metres high. You climb a "problem" (a route), step down, and try again. Safety comes from the crash pad on the ground and from your friends spotting you, guiding your fall onto the pad.</p>
    <p>Fontainebleau sandstone has one quirk: it's very grippy when dry and fragile when wet. Hence rule number one: <strong>never climb on wet sandstone</strong>. After rain, wait for the rock to dry, otherwise holds break, and that can't be undone.</p>

    <h2>How the colour circuits work</h2>
    <p>Font invented a system that spread around the world: circuits. A circuit is a series of boulders marked with a colour and numbers painted on the rock. The first marked circuit was created in 1947 at Bas Cuvier. You follow the numbers in order, one boulder after another.</p>
    <p>The colour gives a rough idea of difficulty. Broadly, circuits go from easy and kids' ones (yellow, orange) to the hardest (red, black, white), with blue in between. The exact code can vary from one area to another: always check your guidebook or the app.</p>
    <p>On your first day, start with an easy circuit, take time to practise falling onto the pad, and feel free to skip boulders that are too hard. The circuit is a guide, not an obligation.</p>

    <h2>The right tools to choose</h2>
    <ul>
      <li>${ext("https://www.boolder.com/en", "Boolder")}: the free app with circuits, boulders and GPS. On site, it helps you find the start of a circuit and filter by level.</li>
      <li>${ext("https://bleau.info", "bleau.info")}: the reference database, with boulders, photos and climbers' comments.</li>
      <li>A printed guidebook: that's what our brush + guidebook option includes (+${eur(P.option)} per day), if you prefer a guide in hand.</li>
    </ul>
    <p>More useful links on our ${a("ressources", "Fontainebleau climbing resources")} page.</p>
  </div>
</section>

<section class="band">
  <div class="wrap narrow prose">
    <h2>Which area for your first time?</h2>
    <p>Almost every major area in Font has easy circuits. The choice mostly depends on the atmosphere you're after and the shuttle budget for your group. A few pointers among the areas we often drive climbers to:</p>
    <ul>
      <li><strong>Roche aux Sabots</strong> (Trois Pignons): compact boulders and accessible circuits, often recommended for progressing. ${spotFerme("Roche aux Sabots") ? lienFerme() : `Shuttle: ${shuttlePriceText("trois-pignons")}`}.</li>
      <li><strong>Apremont</strong>: a big jumble of boulders near Barbizon, with circuits for every level. Shuttle: ${shuttlePriceText("cuvier-apremont")}.</li>
      <li><strong>Rocher Canon</strong>: in the north of the forest, popular for its varied circuits and pine-wood feel. Shuttle: ${shuttlePriceText("canon-saint-germain")}.</li>
      <li><strong>Bas Cuvier</strong>: the historic birthplace of bouldering, very busy, with sometimes polished sandstone. Worth a visit, with care. Shuttle: ${shuttlePriceText("cuvier-apremont")}.</li>
    </ul>
    ${fireNote()}
    <p>These pointers don't replace a guidebook: check circuit levels in Boolder or on bleau.info. All these areas, and more, are on our ${a("spots", "Fontainebleau bouldering")} page, and all are reachable by ${a("navette", "bouldering shuttle")} from the three stations.</p>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>What to bring</h2>
    <ul>
      <li><strong>Climbing shoes.</strong> They're what lets you stand on small sandstone holds.</li>
      <li><strong>A crash pad</strong>, ideally two for a small group. No need to buy one for a trip: our ${a("pilier", "crash pad rental in Fontainebleau")} works by the day, with station pick-up, from ${eur(P.min)}. To choose how many, read ${a("gPads", "how many crash pads you need in Fontainebleau")}.</li>
      <li><strong>A soft brush</strong> to clean holds after you, without damaging the sandstone.</li>
      <li><strong>Chalk</strong>, sparingly: brush off your marks when you leave.</li>
      <li><strong>A small mat or towel</strong> to keep your feet clean before you step on: sand under your shoes wears the rock.</li>
      <li>Water, food, a warm layer and a bag for your rubbish.</li>
    </ul>

    <h2>Falling and spotting: safety basics</h2>
    <p>In bouldering you fall a lot, and that's normal. Put the crash pad under the likely landing zone, check for roots or stones nearby, and move it if the problem traverses. The spotter doesn't catch the climber: they guide the fall onto the pad and protect the head and back. On a higher boulder, or with an uneven landing, add a pad.</p>
    <p>A crash pad reduces the risk but doesn't remove it: climb at your level and build up gradually. If you usually climb indoors, expect a different feel: sandstone friction and rounded holds can feel very different at first. Give yourself time, and enjoy the forest between attempts.</p>

    <h2>Forest rules</h2>
    <p>Font is a fragile and very popular forest. Stay on the paths, never climb on wet sandstone, no fires, take your rubbish home and brush off your chalk. It's all summed up in our ${a("responsable", "responsible climbing")} page.</p>

    <h2>Coming without a car</h2>
    <p>No car? No problem. Train from Paris Gare de Lyon, crash pad at the station, shuttle to the boulders: it's all in our guide to ${a("gSansVoiture", "bouldering in Fontainebleau without a car")}. We speak English on WhatsApp and on the phone.</p>
    ${ctas({ label: "Book my crash pad" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <h2 class="h-small">Read also</h2>
    ${guideCards("gDebuter")}
    <p style="margin-top:14px">${versLangue("gDebuter", "de", "Auf Deutsch: Bouldern in Fontainebleau für Anfänger")}</p>
    ${related([["pilier", "Crash pad rental Fontainebleau"], ["spots", "Fontainebleau bouldering"], ["navette", "Bouldering shuttle"], ["faq", "FAQ"]])}
  </div>
</section>`
});
