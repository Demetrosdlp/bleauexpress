export default ({ P, rdvLink, stnMark, a, eur, mark, figure, priceTable, ctas, trainLine, stationCards, todo, related }) => ({
  title: `Crash pad rental at Fontainebleau-Avon station: €${P.avon}/day`,
  description: `Crash pad rental at Fontainebleau-Avon station for bouldering in Font: €${P.avon}/day, carry strap included, 7 days a week, 8am-8pm. Book by phone.`,
  h1: "Crash pad rental at Fontainebleau-Avon station",
  crumbs: [["pilier", "Crash pad rental Fontainebleau"]],
  crumb: "Fontainebleau-Avon station",
  schema: ["station:fontainebleau-avon"],
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${stnMark("fontainebleau-avon")} Fontainebleau-Avon station · ${eur(P.avon)}/day</p>
      <h1><em>Crash pad rental</em> at Fontainebleau-Avon station</h1>
      <p class="lead">Fontainebleau-Avon is the stop everyone knows when coming from Paris: the station for the town of Fontainebleau, its château and its forest. We hand over your crash pad there for <strong>${eur(P.avon)} a day</strong>, carry strap included.</p>
      ${trainLine("fontainebleau-avon")}
      ${ctas({ label: `Book at Fontainebleau-Avon · ${eur(P.avon)}/day`, station: "fontainebleau-avon" })}
    </div>
    <div>${priceTable({ highlight: "fontainebleau-avon", links: true })}</div>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("red", "3")}<h2>The easy station for visitors</h2></div>
      <p>Despite its name, Fontainebleau-Avon station is in the town of Avon, right next to Fontainebleau. It's where most climbers and tourists discovering Font by train get off: clearly signposted and easy to find in the SNCF app. If you're coming from abroad or combining climbing with sightseeing, it's usually the simplest choice.</p>
      <p>The price here is ${eur(P.avon)} a day, the highest of our three stations. It isn't a "tourist price": Fontainebleau-Avon is simply the furthest from our base near Melun, and the price covers our trip to bring you the pad. On a tight budget? Get off earlier on the same line at ${a("melun", "Melun (crash pad " + eur(P.melun) + ")")} or ${a("boisleroi", "Bois-le-Roi (" + eur(P.bois) + ")")}.</p>
      <h2>From Paris Gare de Lyon</h2>
      <p>Take Transilien line R from Paris Gare de Lyon and get off at Fontainebleau-Avon. Direct trains take ≈ ${P.min_avon} minutes, stopping at Melun and Bois-le-Roi on the way. Timetables and disruptions on <a href="https://www.transilien.com/" rel="noopener" target="_blank">transilien.com</a>.</p>
      <p><strong>Pick-up point at the station:</strong> ${rdvLink("fontainebleau-avon")}<br>${todo("exact pick-up spot at Fontainebleau-Avon station")}</p>
    </div>
    <div>
      ${figure("location-crash-pad-fontainebleau-avon", "Sandstone boulders and ferns in the Fontainebleau forest, ready for a crash pad rented at Fontainebleau-Avon", "", { cls: "tall", sizes: "(min-width: 900px) 440px, 100vw" })}
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("blue", "4")}<h2>Which areas from Fontainebleau-Avon?</h2></div>
      <p>The BleauExpress shuttle runs from Fontainebleau-Avon station to <strong>every area in the forest</strong>: Calvaire and Rocher Saint-Germain, the Franchard and Apremont gorges, Bas Cuvier, the birthplace of bouldering, and the Trois Pignons further south-west. You can also visit the Elephant, the famous animal-shaped boulder. Up to ${P.grimpeurs} climbers per ride, pads included.</p>
      <p><strong>On foot from the station:</strong> ${todo("areas within walking distance of Fontainebleau-Avon station (list + walking time)")}</p>

      <h2>Perfect for a first trip to Font</h2>
      <p>Coming for a few days? Repeat the same routine each morning: train to Fontainebleau-Avon, pick up your pad, shuttle to a new area, back in the evening. You change sectors every day without worrying about a car or parking. For multi-day trips, tell us when you book and we'll sort it out. ${todo("conditions for multi-day rentals (price, keeping the pad overnight)")}</p>
      <p>Beginner? Font is the perfect place to learn: circuits are colour-coded by difficulty and many boulders are low. With a crash pad, a brush and a guidebook (option +${eur(P.option)}/day), you have everything you need for a great first day.</p>

      <h2>When to come</h2>
      <p>Spring and autumn are the classic seasons in Font: cool, dry air gives the best friction on sandstone. In summer, start early or pick shaded areas. In winter, crisp sunny days can be excellent, but the rock takes longer to dry after rain. Whatever the season, we're open 7 days a week.</p>

      <h2>The ground rules</h2>
      <ul>
        <li>Book ahead: only ${P.pads} crash pads and one shuttle.</li>
        <li>No climbing on wet sandstone: wait for the rock to dry.</li>
        <li>Carry your pad with its strap, don't drag it.</li>
        <li>Pack out all your rubbish. Camping (bivouac) is not allowed in the forest.</li>
      </ul>
      <p>All the good habits are on our ${a("responsable", "responsible bouldering in Fontainebleau")} page.</p>
    </div>
    <div>
      ${figure("grimpeur-bloc-noir-et-blanc-bleau", "Climber on a sandstone boulder in Fontainebleau, black and white photo", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
      <div class="callout info" style="margin-top:16px"><p>Prices, options and conditions: see ${a("pilier", "crash pad rental Fontainebleau")}.</p></div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h">${mark("orange", "5")}<h2>Other pick-up stations</h2></div>
    ${stationCards("fontainebleau-avon")}
    ${ctas({ label: "Book my crash pad at Fontainebleau-Avon", station: "fontainebleau-avon" })}
    ${related([["pilier", "Crash pad rental Fontainebleau"], ["navette", "Bouldering shuttle"], ["spots", "Fontainebleau bouldering areas"], ["faq", "FAQ"]])}
  </div>
</section>`
});
