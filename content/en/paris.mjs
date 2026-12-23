export default ({ P, a, eur, mark, figure, icon, ctas, trainLine, priceTable, stationCards, related, fireNote, versLangue }) => ({
  title: "Crash pad hire Paris: collect it at the station",
  description: `Staying in Paris? Don't haul a crash pad through the metro. Take line R from Gare de Lyon and collect your pad as you step off the train, from €${P.min}/day.`,
  h1: "Crash pad hire from Paris",
  crumb: "From Paris",
  crumbs: [["pilier", "Crash pad rental Fontainebleau"]],
  schema: ["location"],
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${mark("orange", "1")} Paris → Font · hands free</p>
      <h1><em>Crash pad hire</em> from Paris: collect it as you step off the train</h1>
      <p class="lead">Staying in Paris and heading to Font for the day? No need to wrestle a mattress through the metro. Take line R from Paris Gare de Lyon and we'll hand you a crash pad at your arrival station, from ${eur(P.min)} a day.</p>
      ${trainLine()}
      ${ctas({ label: "Book my crash pad" })}
    </div>
    <div>${priceTable({ links: true })}</div>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("blue", "2")}<h2>Why not hire a crash mat in Paris itself?</h2></div>
      <p>Even folded, a crash pad is a big mattress: wide, tall and awkward in a crowd. Hire one in the city and you have to fetch it, carry it through the metro, squeeze it onto the train, then do it all again in the evening when you're tired. And once more to give it back.</p>
      <p>With BleauExpress, the pad never goes through Paris. <strong>We don't deliver in the city: we meet you at your arrival station</strong>, Melun, Bois-le-Roi or Fontainebleau-Avon. You travel with a rucksack and your climbing shoes.</p>
      <p>No cash deposit either: just show an ID when you collect the pad. Cancellation is free, by message.</p>
    </div>
    ${figure("crash-pad-bloc-gres-foret", "Crash pad at the foot of a sandstone boulder in the Fontainebleau forest, a long way from the Paris metro", "Carry strap included", { sizes: "(min-width: 900px) 440px, 100vw" })}
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-h">${mark("red", "3")}<h2>From your Paris hotel to the boulders</h2></div>
    <div class="steps">
      <div class="step">${icon("cal")}<div><h3>1. Book</h3><p>Pick a date, a station and the number of pads. The form works out the price and writes the WhatsApp message for you. We speak English.</p></div></div>
      <div class="step">${icon("train")}<div><h3>2. Ride line R</h3><p>From Paris Gare de Lyon, no change: ≈ ${P.min_melun} min to Melun, ≈ ${P.min_bois} min to Bois-le-Roi, ≈ ${P.min_avon} min to Fontainebleau-Avon.</p></div></div>
      <div class="step">${icon("van")}<div><h3>3. Collect and climb</h3><p>Pick up your pad, then let the ${a("navette", "bouldering shuttle")} drive your group (up to ${P.grimpeurs} climbers) to the boulders, from ${eur(P.navette)} return for everyone.</p></div></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Which station should I choose?</h2>
    <ul>
      <li><strong>On a budget:</strong> ${a("melun", "Melun")}, ${eur(P.melun)}/day. It's also the quickest from Paris, with RER D as a back-up.</li>
      <li><strong>In between:</strong> ${a("boisleroi", "Bois-le-Roi")}, ${eur(P.bois)}/day, a village on the edge of the forest.</li>
      <li><strong>For the town of Fontainebleau:</strong> ${a("avon", "Fontainebleau-Avon")}, ${eur(P.avon)}/day, handy if you're sleeping there or visiting the château.</li>
    </ul>
    <p>The shuttle runs from all three. For a weekend, keep the pad for two days: ${eur(P.we_melun)} from Melun, ${eur(P.we_bois)} from Bois-le-Roi or ${eur(P.we_avon)} from Fontainebleau-Avon, with one pick-up and one return.</p>
    ${fireNote()}

    <h2>Before you set off</h2>
    <p>Check the forecast first: nobody climbs on wet sandstone, and our guide to the ${a("gMeteo", "best time to climb in Fontainebleau")} explains why. Tickets and platforms are covered in ${a("gTrain", "from Paris to Fontainebleau by train")}. We only have ${P.pads} crash pads, so message us as early as you can.</p>
    ${ctas({ label: "Book my crash pad" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <h2 class="h-small">The three pick-up stations</h2>
    ${stationCards()}
    <p style="margin-top:14px">${versLangue("pilier", "de", "Auf Deutsch: Crashpad-Verleih am Bahnhof")}</p>
    ${related([["contact", "Contact & booking"], ["mission", "Who runs BleauExpress?"], ["pilier", "Crash pad rental Fontainebleau"], ["navette", "Bouldering shuttle"], ["gTrain", "From Paris by train"], ["gPads", "How many crash pads do you need?"], ["faq", "FAQ"]])}
  </div>
</section>`
});
