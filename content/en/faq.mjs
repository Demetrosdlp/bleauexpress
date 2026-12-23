export default (ctx) => {
  const { P, C, G, a, eur, mark, todo, ctas, related, mapsUrl, dest } = ctx;
  const rdv = ["melun", "bois-le-roi", "fontainebleau-avon"].map((k) => `<a href="${mapsUrl(k)}" rel="noopener" target="_blank">${G[k].nom}</a>`).join(" · ");
  /* worked example: 3 days at Bois-le-Roi, 2 pads, shuttle on 2 days out of 3 */
  const xp = 2 * (P.bois + 2 * P.supp_bois), xn = dest("franchard").prix["bois-le-roi"] + dest("canon-saint-germain").prix["bois-le-roi"];
  const faq = [
    { q: "How much does crash pad hire cost in Fontainebleau?",
      a: `<p>Prices are per day and depend on the pick-up station: ${eur(P.melun)} at Melun, ${eur(P.bois)} at Bois-le-Roi and ${eur(P.avon)} at Fontainebleau-Avon. The difference covers our travel costs. A carry strap is included, and the brush + guidebook option is ${eur(P.option)} extra per day. Details on our ${a("pilier", "crash pad rental Fontainebleau")} page.</p>` },
    { q: "Where and when do I pick up my crash pad?",
      a: `<p>Right at your chosen station: Melun, Bois-le-Roi or Fontainebleau-Avon. Times are flexible, between 8am and 8pm, 7 days a week: we agree on the time when you book. At Melun, we meet at the rear exit of the station; at Bois-le-Roi, at the rear exit, car park side; at Fontainebleau-Avon, the meeting point is confirmed by message when you book. On Google Maps: ${rdv}. Returning the pad is arranged with you by message, I'm flexible.</p>` },
    { q: "How do I book?",
      a: `<p>The easiest way is the "Book" button on this site. Choose your dates, station and number of pads, plan each day and see the price. Check your summary, then send it as a pre-filled WhatsApp message. You can also call <a href="tel:${C.telLien}">${C.telInternational}</a>. Your booking is confirmed by message or phone. Our stock is small (${P.pads} crash pads), so book ahead.</p>` },
    { q: "When will I get an answer?",
      a: `<p>I reply personally, usually within the hour, between 8am and 8pm. Requests sent in the evening are handled first thing the next morning. If it's urgent, call me on <a href="tel:${C.telLien}">${C.telInternational}</a>. We speak English on WhatsApp and on the phone.</p>` },
    { q: "Is crash mat hire the same as crash pad rental?",
      a: `<p>Yes. Crash mat, crash pad or bouldering mat: they're all names for the thick folding mat you put under a boulder to cushion falls. Crash mat hire at BleauExpress includes the carry strap, and you collect it at the station. Coming from the city? See ${a("paris", "crash pad hire from Paris")}.</p>` },
    { q: "How many crash pads do 2 or 3 climbers need?",
      a: `<p>For 2 or 3 climbers, two crash pads cover the landing zone well on most boulders. Take a third for high boulders or uneven landings. The more pads on the ground, the safer your falls. We can rent up to ${P.pads} pads in total.</p>` },
    { q: "I'm new to bouldering. Is this for me?",
      a: `<p>Yes! BleauExpress is for beginners and experienced climbers alike. In Font, circuits are colour-coded by difficulty and many boulders are low, perfect for learning. Take the brush + guidebook option to find a suitable circuit, or install the Boolder app. Please also read our tips on ${a("responsable", "responsible climbing")}.</p>` },
    { q: "It rained. Can we still climb?",
      a: `<p>No: never climb on wet sandstone. When wet, Fontainebleau sandstone becomes fragile and holds break, which can't be undone. Wait for the rock to dry. If it rains, we reschedule or cancel at no cost: just send me a message. More in our guide to the ${a("gMeteo", "best time to climb in Fontainebleau")}.</p>` },
    { q: "Is the forest open? What if it's closed because of the fire risk?",
      a: `<p>Access can be restricted when the fire risk is high, and some areas are still closed after the July 2026 fires. Check our ${a("fermetures", "closures and fire risk")} page, which links to the official map. If the forest is closed, we reschedule or cancel at no cost.</p>` },
    { q: "Can I cancel?",
      a: `<p>Yes, free of charge and with no conditions: just let me know by message. If it rains, we reschedule or cancel at no cost. This applies to both crash pad rental and the shuttle.</p>` },
    { q: "Can I combine the shuttle and a crash pad rental?",
      a: `<p>Yes, that's the ideal no-car combo. We hand you the pads at the station, then the ${a("navette", "bouldering shuttle")} takes you and your group (up to ${P.grimpeurs} climbers) to the boulders. In the evening, we drive you back to the station. The shuttle costs ${eur(P.navette)} to ${eur(P.navetteMax)} <strong>for the whole group</strong>, return trip, depending on station and area: split between 4, it gets cheap fast. See the price grid on the ${a("navette", "bouldering shuttle")} page.</p>` },
    { q: "How do I get to Fontainebleau from Paris by train?",
      a: `<p>Take Transilien line R from Paris Gare de Lyon, no change: Melun ≈ ${P.min_melun} min, Bois-le-Roi ≈ ${P.min_bois} min, Fontainebleau-Avon ≈ ${P.min_avon} min. These are approximate. Check same-day timetables on <a href="https://www.transilien.com/" rel="noopener" target="_blank">transilien.com</a> or in the SNCF Connect app. Melun is also served by RER D.</p>` },
    { q: "What are the shuttle times?",
      a: `<p>Outbound departures to the boulders run 8–11am and 2–4pm. Returns to the station run 4:30–7:30pm. A departure before 8am is ${eur(P.hors)} extra per group, and a return after 7:30pm is ${eur(P.tard)} extra per group. Departures before 7am are on request only.</p>` },
    { q: "Is there a deposit?",
      a: `<p>No cash deposit. For crash pads, I just ask you to show an ID when you pick them up. Nothing needed for the shuttle.</p>` },
    { q: "Can I rent a crash pad for several days?",
      a: `<p>Yes, up to ${P.joursMax} days in a row, with one pick-up and one return. The first day is at the station price, then each extra day is +${eur(P.supp_melun)} at Melun, +${eur(P.supp_bois)} at Bois-le-Roi and +${eur(P.supp_avon)} at Fontainebleau-Avon. For a weekend, that's ${eur(P.we_melun)}, ${eur(P.we_bois)} or ${eur(P.we_avon)} per pad. The brush + guidebook option stays at ${eur(P.option)} per day. Pick your arrival and return dates in the booking form.</p>` },
    { q: "Can I book several days and mix pads and shuttle?",
      a: `<p>Yes, up to ${P.joursMax} days in a row. In the booking form, you choose for each day: pads only, shuttle only, pads + shuttle, or a rest day. You keep the same station and the same pads for the whole stay: pads are charged from the first to the last day you need them, rest days included. The shuttle is only charged on the days you take it, at the price for that area, for the whole group. Example from Bois-le-Roi, 3 days with 2 pads, and the shuttle to Franchard then Rocher Canon: ${eur(xp)} for pads + ${eur(xn)} for the shuttle = ${eur(xp + xn)}.</p>` },
    { q: "Where can I climb with a rented pad?",
      a: `<p>Anywhere climbing is allowed in the Fontainebleau forest, on the marked areas maintained by COSIROC and the ONF: Bas Cuvier, Apremont, Franchard, Rocher Canon, the Trois Pignons… Every open area is reachable by shuttle from all 3 stations. See our ${a("spots", "Fontainebleau bouldering")} page.</p>` }
  ];
  return {
    title: "FAQ crash pad rental & shuttle Fontainebleau",
    description: "Prices, station pick-up, booking, how many pads, weather, getting there by train from Paris: everything about renting a crash pad in Fontainebleau.",
    h1: "FAQ: crash pad rental & shuttle in Fontainebleau",
    crumb: "FAQ",
    faq,
    body: `
<section class="page-head">
  <div class="wrap narrow">
    <p class="kicker">${mark("blue", "?")} Frequently asked questions</p>
    <h1>FAQ: crash pad rental & shuttle in Fontainebleau</h1>
    <p class="lead">Everything people ask us before their first trip to Font: prices, station pick-up, booking, weather and trains from Paris. Can't find your answer? Message us on WhatsApp.</p>
  </div>
</section>
<section>
  <div class="wrap narrow">
    <div class="faq-list">
      ${faq.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${f.q}</summary><div class="ans">${f.a}</div></details>`).join("\n      ")}
    </div>
    ${ctas({ label: "Book now" })}
    ${related([["pilier", "Crash pad rental Fontainebleau"], ["navette", "Bouldering shuttle"], ["spots", "Fontainebleau bouldering"], ["contact", "Contact"], ["guides", "Fontainebleau bouldering guides"]])}
  </div>
</section>`
  };
};
