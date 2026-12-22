export default ({ P, rdvLink, stnMark, a, eur, mark, figure, priceTable, ctas, trainLine, stationCards, todo, related, siFerme }) => ({
  title: `Crash pad rental Melun station: €${P.melun}/day`,
  description: `Rent a crash pad for €${P.melun}/day at Melun train station, our lowest price. The easy way to go bouldering in Fontainebleau without a car. Book by phone.`,
  h1: "Crash pad rental at Melun station",
  crumbs: [["pilier", "Crash pad rental Fontainebleau"]],
  crumb: "Melun station",
  schema: ["station:melun"],
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${stnMark("melun")} Melun station · ${eur(P.melun)}/day · best price</p>
      <h1><em>Crash pad rental</em> at Melun station</h1>
      <p class="lead">Melun is our home station and your cheapest crash pad: <strong>${eur(P.melun)} a day</strong>, carry strap included. It's the simplest crash pad hire for a day trip from Paris: step off the train, grab your pad and head off bouldering in Fontainebleau.</p>
      ${trainLine("melun")}
      ${ctas({ label: `Book in Melun · ${eur(P.melun)}/day`, station: "melun" })}
    </div>
    <div>${priceTable({ highlight: "melun", links: true })}</div>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("blue", "2")}<h2>Why Melun is the cheapest</h2></div>
      <p>Our rental price depends on how far we travel to bring you the pad. BleauExpress is based right next to Melun station, so there's no long drive to pass on to you. That's why a crash pad costs ${eur(P.melun)} a day here, compared with ${eur(P.bois)} at Bois-le-Roi and ${eur(P.avon)} at Fontainebleau-Avon.</p>
      <p>For groups, the difference adds up quickly. Crash mat hire for a whole crew stays affordable: three pads come to ${eur(3 * P.melun)} for the day in Melun, which leaves room in the budget for lunch or the ${a("navette", "shuttle to the boulders")}.</p>
      <h2>Getting to Melun from Paris</h2>
      <p>Melun is on Transilien line R from Paris Gare de Lyon, with direct trains taking ≈ ${P.min_melun} minutes. It's the quickest of our three stations from Paris. Melun is also served by RER D, handy if you're staying in the north or south-east of Paris. Always check same-day timetables on <a href="https://www.transilien.com/" rel="noopener" target="_blank">transilien.com</a> or in the SNCF Connect app, especially at weekends.</p>
      <p><strong>Meeting point at the station:</strong> Rear exit of the station. ${rdvLink("melun")}</p>
    </div>
    <div>
      ${figure("location-crash-pad-melun", "Sandstone boulder surrounded by ferns in the Fontainebleau forest, reachable after picking up a crash pad in Melun", "", { cls: "tall", sizes: "(min-width: 900px) 440px, 100vw" })}
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("red", "3")}<h2>Bouldering areas from Melun</h2></div>
      <p>Melun lies north of the Fontainebleau forest. From the station, the BleauExpress shuttle takes you to <strong>every open area</strong>: Bas Cuvier, Apremont, Franchard, Rocher Canon, Rocher Saint-Germain, Calvaire, and the Trois Pignons with 95.2${siFerme("95.2")}, Cul de Chien${siFerme("Cul de Chien")} or Roche aux Sabots${siFerme("Roche aux Sabots")}. Your station doesn't limit your choice: pick an open area and we'll take you there.</p>
      <p>To plan your day, open Boolder or bleau.info and pick a circuit that suits your level. Our ${a("spots", "Fontainebleau bouldering areas")} page covers the classics.</p>

      <h2>A typical day from Melun</h2>
      <ol>
        <li><strong>Morning:</strong> take a train from Paris Gare de Lyon. We meet you at Melun with your pad (plus brush and guidebook if you chose the +${eur(P.option)} option).</li>
        <li><strong>To the boulders:</strong> by shuttle, with departures between 8 and 11am. Before 8am is possible for a ${eur(P.hors)} supplement per group.</li>
        <li><strong>Session:</strong> climb, spot your friends, switch circuits. If the rock is wet, we wait for it to dry or reschedule.</li>
        <li><strong>Evening:</strong> shuttle back between 4:30 and 7:30pm, then catch your train to Paris. Returning the pad is arranged with you by message, I'm flexible.</li>
      </ol>
      <p>Prefer to plan it yourself? No problem: the pad is yours for the day, picked up in the morning at a time that suits you. Returning the pad is arranged with you by message, I'm flexible.</p>

      <h2>Train tickets from Paris</h2>
      <p>Melun is inside the Île-de-France public transport network, so a Navigo weekly or monthly pass covers the whole trip, since every zone is included. Otherwise, buy your ticket in the SNCF Connect or Île-de-France Mobilités app before you get on the train, and keep it until you leave the station.</p>

      <h2>Good to know</h2>
      <ul>
        <li>Small stock (${P.pads} crash pads in total): book ahead, especially at weekends.</li>
        <li>One shuttle, one trip at a time: slots get booked early.</li>
        <li>Carry your pad on your back with the strap, never drag it over sand or roots. ${a("responsable", "Our tips")}.</li>
      </ul>
    </div>
    <div>
      ${figure("chaussons-escalade-crash-pad", "Climbing shoes on a crash pad, ready for a bouldering session in Fontainebleau", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
      <div class="callout info" style="margin-top:16px"><p><strong>Comparing options?</strong> All stations, options and conditions are on our ${a("pilier", "crash pad rental Fontainebleau")} page.</p></div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h">${mark("orange", "4")}<h2>Other stations</h2></div>
    ${stationCards("melun")}
    ${ctas({ label: "Book my crash pad in Melun", station: "melun" })}
    ${related([["pilier", "Crash pad rental Fontainebleau"], ["navette", "Bouldering shuttle"], ["spots", "Fontainebleau bouldering areas"], ["faq", "FAQ"], ["gSansVoiture", "Bouldering in Font without a car"], ["gPads", "How many crash pads do you need?"]])}
  </div>
</section>`
});
