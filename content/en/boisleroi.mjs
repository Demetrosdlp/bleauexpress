export default ({ P, rdvLink, stnMark, a, eur, mark, figure, priceTable, ctas, trainLine, stationCards, todo, related }) => ({
  title: `Crash pad rental Bois-le-Roi station: €${P.bois}/day`,
  description: `Pick up your crash pad at Bois-le-Roi station, on the train line from Paris Gare de Lyon, and head to the boulders. €${P.bois}/day, 7 days a week.`,
  h1: "Crash pad rental at Bois-le-Roi station",
  crumbs: [["pilier", "Crash pad rental Fontainebleau"]],
  crumb: "Bois-le-Roi station",
  schema: ["station:bois-le-roi"],
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${stnMark("bois-le-roi")} Bois-le-Roi station · ${eur(P.bois)}/day · forest edge</p>
      <h1><em>Crash pad rental</em> at Bois-le-Roi station</h1>
      <p class="lead">Bois-le-Roi is the happy medium on line R: a village on the edge of the Fontainebleau forest, ≈ ${P.min_bois} min from Paris. Your crash pad is waiting there for <strong>${eur(P.bois)} a day</strong>, carry strap included.</p>
      ${trainLine("bois-le-roi")}
      ${ctas({ label: `Book in Bois-le-Roi · ${eur(P.bois)}/day`, station: "bois-le-roi" })}
    </div>
    <div>${priceTable({ highlight: "bois-le-roi", links: true })}</div>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("blue", "2")}<h2>Bois-le-Roi, the sweet spot</h2></div>
      <p>Between Melun and Fontainebleau-Avon, Bois-le-Roi ticks a lot of boxes. The train ride from Paris Gare de Lyon is short, the station is small and easy, and you're in forest country as soon as you step off the platform. A crash pad costs ${eur(P.bois)} a day here. That's more than Melun, because we drive out to you, and less than Fontainebleau-Avon, which is further from our base.</p>
      <p>It's a favourite with day-trippers who want to keep travel time down. Get off the train, collect your pad, and start your session.</p>
      <h2>Getting to Bois-le-Roi by train</h2>
      <p>Bois-le-Roi is on Transilien line R from Paris Gare de Lyon, no change needed. Allow ≈ ${P.min_bois} minutes depending on the train. Not every train stops at every station, so double-check that "Bois-le-Roi" is listed when you buy your ticket or in the SNCF Connect app, and see same-day timetables on <a href="https://www.transilien.com/" rel="noopener" target="_blank">transilien.com</a>.</p>
      <p><strong>Where we meet:</strong> ${rdvLink("bois-le-roi")}<br>${todo("exact pick-up spot at Bois-le-Roi station")}</p>
    </div>
    <div>
      ${figure("location-crash-pad-bois-le-roi", "BleauExpress crash pad at the foot of a large sandstone boulder in the Fontainebleau forest, near Bois-le-Roi", "", { cls: "tall", sizes: "(min-width: 900px) 440px, 100vw" })}
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("red", "3")}<h2>Bouldering from Bois-le-Roi</h2></div>
      <p>From Bois-le-Roi station, the BleauExpress shuttle serves <strong>every bouldering area</strong>. Aim for northern classics like Rocher Canon, head to Apremont and Bas Cuvier, or go all the way to the Trois Pignons for 95.2, Canche aux Merciers or Bois Rond. Each ride is private, for up to ${P.grimpeurs} climbers, with pads in the boot.</p>
      <p><strong>On foot from the station:</strong> ${todo("areas within walking distance of Bois-le-Roi station (list + walking time)")}</p>

      <h2>Planning a group trip</h2>
      <p>Bois-le-Roi works well for groups. Say there are three of you: take two crash pads (${eur(2 * P.bois)} for the day) and the shuttle to the boulders. Two pads side by side cover the landing on most problems, and you take turns spotting. For taller boulders, a third pad is reassuring.</p>
      <p>If nobody has gear, add the brush + guidebook option (+${eur(P.option)}/day). A soft brush removes excess chalk without damaging the sandstone, and the guidebook saves you a morning hunting for the start of the circuit.</p>

      <h2>What to bring for the day</h2>
      <p>We take care of the pads. You bring your climbing shoes, chalk, plenty of water and food for the day, because there are no shops at the boulders. A light jacket helps too, since the forest is often cooler than Paris. Pack a bag for your rubbish: everything goes home with you.</p>

      <h2>Times and returns</h2>
      <p>We're available 7 days a week, 8am to 8pm. Pick-up and return times are agreed with you: early to make the most of cool conditions, or later if you arrive mid-morning. Shuttle returns run between 4:30 and 7:30pm. After 7:30pm there's a ${eur(P.tard)} supplement per group.</p>
      <p>Our stock is small (${P.pads} crash pads) and there's only one shuttle, so <strong>book ahead</strong>, especially for spring and autumn Saturdays, the best seasons for bouldering in Font.</p>
    </div>
    <div>
      ${figure("bloc-escalade-fougeres-fontainebleau", "Sandstone boulders and ferns under pine trees, Fontainebleau forest", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
      <div class="callout warn" style="margin-top:16px"><p><strong>Wet sandstone = no climbing.</strong> After rain, the rock gets fragile and holds break. We'll help you move your day if the weather turns. ${a("responsable", "Responsible bouldering in Fontainebleau")}.</p></div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h">${mark("orange", "4")}<h2>Compare with other stations</h2></div>
    <p>All prices and conditions are on our ${a("pilier", "crash pad rental Fontainebleau")} page.</p>
    ${stationCards("bois-le-roi")}
    ${ctas({ label: "Book my crash pad in Bois-le-Roi", station: "bois-le-roi" })}
    ${related([["pilier", "Crash pad rental Fontainebleau"], ["navette", "Bouldering shuttle"], ["spots", "Fontainebleau bouldering areas"], ["faq", "FAQ"]])}
  </div>
</section>`
});
