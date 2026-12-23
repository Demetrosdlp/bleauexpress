export default ({ P, C, url, a, eur, mark, figure, priceTable, icon, ctas, trainLine, stationCards, map, todo, related, usps, versLangue }) => ({
  title: `Crash pad rental Fontainebleau from €${P.min} | BleauExpress`,
  description: `Crash pad hire in Fontainebleau from €${P.min}/day: station pick-up, shuttle to the boulders, no cash deposit, free cancellation. Open every day.`,
  h1: "Crash pad rental in Fontainebleau",
  crumb: "Crash pad rental Fontainebleau",
  schema: ["location"],
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${mark("orange", "1")} Daily rental · station pick-up · 7 days a week</p>
      <h1><em>Crash pad rental</em> in Fontainebleau: station pick-up from ${eur(P.min)}/day</h1>
      ${usps()}
      <p class="lead">Coming to Font by train? Rent a crash pad for the day and collect it right at Melun, Bois-le-Roi or Fontainebleau-Avon station. No car, no hassle, carry strap included. Call it crash pad hire or crash mat hire: it's the same thick folding mat, ready when you get off the train.</p>
      ${trainLine()}
      ${ctas({ label: "Book my crash pad" })}
    </div>
    <div>${priceTable({ links: true })}</div>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("blue", "2")}<h2>Prices by station</h2></div>
      <p>BleauExpress crash pads are rented <strong>by the day</strong>, or for several days in a row. The price depends on the pick-up station for a simple reason: we bring the pad to you, and the further the station is from our base, the more the trip costs.</p>
      <ul>
        <li><strong>Melun station: ${eur(P.melun)}/day.</strong> Our lowest price, closest to our base. ${a("melun", "Crash pad rental in Melun")}.</li>
        <li><strong>Bois-le-Roi station: ${eur(P.bois)}/day.</strong> A village on the edge of the forest, halfway along line R. ${a("boisleroi", "Crash pad rental in Bois-le-Roi")}.</li>
        <li><strong>Fontainebleau-Avon station: ${eur(P.avon)}/day.</strong> The Fontainebleau town station, the one most visitors know. ${a("avon", "Crash pad at Fontainebleau-Avon station")}.</li>
      </ul>
      <p><strong>Always included:</strong> a carry strap, so you can carry the pad on your back to the boulders instead of dragging it.<br>
      <strong>Optional, +${eur(P.option)}/day:</strong> a brush and a guidebook. The soft brush cleans holds gently, and the guidebook gets you to your circuit.</p>
      <p><strong>Several days?</strong> One pick-up and one return: the first day at the station price, then +${eur(P.supp_melun)} per extra day at Melun, +${eur(P.supp_bois)} at Bois-le-Roi and +${eur(P.supp_avon)} at Fontainebleau-Avon. A weekend comes to ${eur(P.we_melun)}, ${eur(P.we_bois)} or ${eur(P.we_avon)}.</p>
      <p><strong>Deposit:</strong> no cash deposit, just show an ID when you pick up the pad.</p>
    </div>
    <div>
      ${figure("crash-pad-pied-de-bloc-bleau", "Rental crash pad unfolded at the foot of a sandstone boulder, Fontainebleau forest", "Carry strap included", { cls: "tall", sizes: "(min-width: 900px) 440px, 100vw" })}
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-h">${mark("red", "3")}<h2>How a rental works</h2></div>
    <div class="steps">
      <div class="step">${icon("pad")}<div><h3>1. Book</h3><p>On WhatsApp or by phone at ${C.telInternational}. Give us the date, the station and the number of pads. The booking form on this site works out the price and writes the message for you.</p></div></div>
      <div class="step">${icon("train")}<div><h3>2. Station pick-up</h3><p>We meet at your chosen station at a time that suits you, early in the morning or later on. We agree on the time together.</p></div></div>
      <div class="step">${icon("clock")}<div><h3>3. Returning the pad</h3><p>Returning the pad is arranged with you by message, I'm flexible. Cancellation is free, no conditions: just let me know by message. If it rains, we reschedule or cancel at no cost.</p></div></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("black", "4")}<h2>Why rent instead of buying or bringing one?</h2></div>
      <p>Crash pads are bulky, heavy and expensive, and they're a nightmare on planes and on the Paris metro. If you're visiting Paris, or you only come to Font a few times a year, renting a crash pad in Fontainebleau means you can climb safely without lugging gear around. You arrive empty-handed and leave empty-handed. Staying in the capital? Here's how ${a("paris", "crash pad hire from Paris")} works.</p>
      <p>It's the go-to option for international climbers on a Paris trip, students, and anyone who wants to try bouldering in Fontainebleau without a car.</p>
      <h2>How many pads do I need?</h2>
      <p>In bouldering, the more pads on the ground, the better your landing zone is covered. For 2 or 3 climbers, two pads are comfortable: enough to cover falls while you take turns spotting. For higher boulders or uneven landings, take one more. We only have ${P.pads} crash pads in total, so <strong>book ahead</strong>, especially for weekends and holidays.</p>
      <h2>No car to reach the boulders?</h2>
      <p>Some stations are close to the forest, others aren't, and the best areas can be several kilometres away. Add the ${a("navette", "bouldering shuttle")} to your rental: we drop you at the boulders with your pads, up to ${P.grimpeurs} climbers, from ${eur(P.navette)}. The shuttle serves every open area from all three stations: see our ${a("spots", "Fontainebleau bouldering")} guide.</p>
      <h2>Before you go</h2>
      <p>Check the weather. Fontainebleau sandstone is fragile when wet: after rain, wait for it to dry or holds will break. Never climb on wet rock. Read our guide to ${a("responsable", "responsible bouldering in Fontainebleau")}, and check the ${a("faq", "FAQ")} if in doubt.</p>
    </div>
    <div>
      ${map()}
      ${figure("location-crashpad-bleau-sentier", "Crash pad lying on a sandy path in the Fontainebleau forest next to a boulder", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h">${mark("orange", "5")}<h2>Choose your station</h2></div>
    ${stationCards()}
    ${ctas({ label: "Book my crash pad" })}
    <p style="margin-top:14px">${versLangue("pilier", "de", "Auf Deutsch: Crashpad-Verleih in Fontainebleau")}</p>
    ${related([["navette", "Bouldering shuttle Fontainebleau"], ["spots", "Fontainebleau bouldering"], ["faq", "Crash pad rental FAQ"], ["responsable", "Responsible climbing"], ["contact", "Contact"], ["gPads", "How many crash pads do you need?"], ["gSansVoiture", "Bouldering in Font without a car"]])}
  </div>
</section>`
});
