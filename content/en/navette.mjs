export default ({ P, C, a, eur, eurDec, mark, figure, ctas, trainLine, todo, related, shuttleGrid, dest, fireNote, siFerme }) => {
  const fr2 = dest("franchard").prix["bois-le-roi"], cn = dest("canon-saint-germain").prix["melun"];
  return {
  title: `Bouldering shuttle Fontainebleau from €${P.navette} | BleauExpress`,
  description: `Private shuttle from the station to the Fontainebleau boulders, up to ${P.grimpeurs} climbers + pads. Return trips 7 days a week from €${P.navette} per group. No car needed.`,
  h1: "Bouldering shuttle in Fontainebleau",
  crumb: "Bouldering shuttle Fontainebleau",
  schema: ["navette"],
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${mark("black", "N")} Station → boulders · private ride · 7 days a week</p>
      <h1>Bouldering in Fontainebleau without a car: our shuttle</h1>
      <p class="lead">No car? The BleauExpress shuttle picks you up at Melun, Bois-le-Roi or Fontainebleau-Avon station and drops you at the foot of the boulders, crash pads included. Return trips 7 days a week, <strong>from ${eur(P.navette)} for the whole group</strong>.</p>
      ${ctas({ label: "Book the shuttle", navette: true })}
    </div>
    ${figure("bloc-escalade-fougeres-fontainebleau", "Path through ferns leading to sandstone boulders, Fontainebleau forest", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
  </div>
</section>

<section class="band-forest">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("white", "1")}<h2>What's included</h2></div>
      <ul>
        <li><strong>A private ride</strong>: the shuttle is just for you and your crew.</li>
        <li><strong>Up to ${P.grimpeurs} climbers</strong> per trip.</li>
        <li><strong>Crash pads carried</strong>: yours or the ones you rent from us.</li>
        <li><strong>From all 3 stations</strong>: Melun, Bois-le-Roi and Fontainebleau-Avon.</li>
        <li><strong>To every open area</strong> in the forest, right to the boulders.</li>
        <li><strong>A lunchtime snack</strong> on request when you book.</li>
      </ul>
    </div>
    <ul class="facts">
      <li><span>Price (per group, return)</span><b>${eur(P.navette)} to ${eur(P.navetteMax)}</b></li>
      <li><span>Outbound</span><b>8–11am · 2–4pm</b></li>
      <li><span>Return</span><b>4:30–7:30pm</b></li>
      <li><span>Departure before 8am</span><b>+${eur(P.hors)} / group</b></li>
      <li><span>Return after 7:30pm</span><b>+${eur(P.tard)} / group</b></li>
      <li><span>Departure before 7am</span><b>on request only</b></li>
    </ul>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("orange", "2")}<h2>Shuttle prices</h2></div>
      <p>Prices are <strong>per group</strong>: the total cost of the ride, whether you're 1 or ${P.grimpeurs} climbers. They cover the <strong>return trip</strong> and depend on your departure station and the area.</p>
      ${shuttleGrid()}
      <p class="pp"><strong>The more of you, the less it costs each.</strong><br>Example: Franchard from Bois-le-Roi = ${eur(fr2)} for the group, that's ${eurDec(fr2 / 2)} each for 2 and ${eurDec(fr2 / 4)} each for 4. Rocher Canon from Melun for 4: ${eurDec(cn / 4)} per person.</p>
      <p>Want an area that isn't in the grid? Pick "Another area" in the booking form and I'll give you a price.</p>

      <h2>Times and supplements</h2>
      <p>The shuttle runs every day. <strong>Standard times:</strong></p>
      <table class="data">
        <thead><tr><th>Trip</th><th>Time slot</th><th>Supplement</th></tr></thead>
        <tbody>
          <tr><td>Outbound (station → boulders)</td><td>8am – 11am</td><td>—</td></tr>
          <tr><td>Outbound (station → boulders)</td><td>2pm – 4pm</td><td>—</td></tr>
          <tr><td>Return (boulders → station)</td><td>4:30pm – 7:30pm</td><td>—</td></tr>
          <tr><td>Outbound (station → boulders)</td><td>before 8am</td><td>+${eur(P.hors)} / group</td></tr>
          <tr><td>Return (boulders → station)</td><td>after 7:30pm</td><td>+${eur(P.tard)} / group</td></tr>
          <tr><td>Departure before 7am</td><td>on request only</td><td>to be agreed</td></tr>
        </tbody>
      </table>
      <p>There's one vehicle and one trip at a time. Popular slots (Saturday mornings, late-afternoon returns) go quickly: <strong>book as early as you can</strong>.</p>

      <h2>Shuttle + crash pad: the no-car combo</h2>
      <p>The shuttle pairs perfectly with our ${a("pilier", "crash pad rental in Fontainebleau")}. Step off the train, collect your pads, load up and head to the boulders. In the evening we drive you back to the station and you catch your train. Returning the pad is arranged with you by message, I'm flexible. Crash pad prices depend on the station: ${eur(P.melun)}/day at ${a("melun", "Melun")}, ${eur(P.bois)}/day at ${a("boisleroi", "Bois-le-Roi")}, ${eur(P.avon)}/day at ${a("avon", "Fontainebleau-Avon")}.</p>

      <h2>How to book the shuttle</h2>
      <ol>
        <li>Fill in the booking form ("Book the shuttle" button): dates, station, number of climbers, then the area and times for each shuttle day. It works out the price and prepares a WhatsApp message with a summary.</li>
        <li>Hit Send in WhatsApp.</li>
        <li>I reply personally to confirm the time and pick-up point, usually within the hour, 8am–8pm. We speak English on WhatsApp and on the phone.</li>
      </ol>
      <p>You can also call us directly on <a href="tel:${C.telLien}">${C.telInternational}</a>, 7 days a week, 8am to 8pm.</p>
    </div>
    <div>
      ${trainLine()}
      <div class="callout warn"><p><strong>Weather:</strong> if the sandstone is wet, nobody climbs. Cancellation is free, no conditions: just let me know by message. If it rains, we reschedule or cancel at no cost.</p></div>
      ${figure("sentier-sable-foret-fontainebleau", "Sandy path under pine trees in the Fontainebleau forest, leading to the boulders", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h">${mark("blue", "3")}<h2>Where the shuttle takes you</h2></div>
    ${fireNote()}
    <p>Every open area is reachable from all 3 stations: Rocher Canon, Rocher Saint-Germain, Bas Cuvier, Apremont, Franchard, Rocher des Demoiselles, Drei Zinnen, Bois Rond, Canche aux Merciers, Rocher de la Reine, 91.1${siFerme("91.1")}, 95.2${siFerme("95.2")}, Roche aux Sabots${siFerme("Roche aux Sabots")} and Cul de Chien${siFerme("Cul de Chien")} in the Trois Pignons, Beauvais, Dame Jouanne, the Elephant, Rocher Gréau, Petit Bois, Calvaire… More on our ${a("spots", "Fontainebleau bouldering")} page.</p>
    ${ctas({ label: "Book the shuttle", navette: true })}
    ${related([["contact", "Contact & booking"], ["mission", "Who runs BleauExpress?"], ["pilier", "Crash pad rental Fontainebleau"], ["spots", "Fontainebleau bouldering"], ["faq", "FAQ"], ["responsable", "Responsible climbing"], ["gSansVoiture", "Bouldering in Font without a car"], ["gPads", "How many crash pads do you need?"]])}
  </div>
</section>`
  };
};
