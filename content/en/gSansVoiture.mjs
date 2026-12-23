export default ({ P, G, a, eur, eurDec, mark, figure, ctas, trainLine, priceTable, related, guideCards, dest }) => {
  const fr = dest("franchard").prix["bois-le-roi"], cn = dest("canon-saint-germain").prix["melun"];
  return {
    title: "Bouldering in Fontainebleau without a car",
    description: `Train from Paris Gare de Lyon, crash pad waiting at the station from €${P.min}, shuttle to the boulders: how to go bouldering in Font without a car.`,
    h1: "Bouldering in Fontainebleau without a car: from Paris by train",
    crumb: "Without a car",
    crumbs: [["guides", "Guides"]],
    article: { published: "2026-12-01" },
    body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("black", "G")} Guide · train + crash pad + shuttle</p>
      <h1>Bouldering in Fontainebleau without a car: from Paris by train</h1>
      <p class="lead">Staying in Paris and no car? You can still have a great day in Font. Take the train, pick up a crash pad at the station, and let a shuttle drop you at the boulders. Here's how to plan it, step by step.</p>
    </div>
    ${figure("sentier-sable-foret-fontainebleau", "Sandy path under pine trees in the Fontainebleau forest, leading to the boulders", "", { sizes: "(min-width: 900px) 440px, 100vw", eager: true })}
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>The real problem: the last few kilometres</h2>
    <p>The Fontainebleau forest is easy to reach from Paris by train. The tricky part is the last few kilometres. Bouldering areas are spread across the forest, often several kilometres from the stations, and a crash pad is bulky. Carrying one through the Paris metro, then a long way to the rocks, quickly spoils the day.</p>
    <p>That's why many visitors think you need a car to climb in Font. In fact, you just need to split the problem in three: the train, the gear, and the ride to the boulders.</p>

    <h2>1. The train from Paris Gare de Lyon</h2>
    <p>Transilien line R leaves from Paris Gare de Lyon and stops, with no change, at the three stations where we hand over your crash pad:</p>
    ${trainLine()}
    <p>These are approximate journey times: always check same-day timetables on transilien.com or in the SNCF Connect app, in case of engineering works or disruption. You can buy tickets in the app or at the station machines. Melun is also served by RER D, a useful back-up if line R is disrupted. More on platforms, tickets and stations in ${a("gTrain", "from Paris to Fontainebleau by train")}.</p>
    <p>Which station? Mostly a question of crash pad budget and the area you want to climb. ${a("melun", "Melun")} is the closest to Paris and the cheapest for rental. ${a("boisleroi", "Bois-le-Roi")} is a village on the edge of the forest, halfway along the line. ${a("avon", "Fontainebleau-Avon")} is the station for the town of Fontainebleau, the one most visitors know.</p>

    <h2>2. The crash pad: picked up at the station</h2>
    <p>No need to buy a pad or bring one from home: see ${a("paris", "crash pad hire from Paris")}. With our ${a("pilier", "crash pad rental in Fontainebleau")}, we meet you at your chosen station at a time that suits you, between 8am and 8pm. Prices are per day and depend on the station:</p>
    ${priceTable({ links: true, navette: false })}
    <p>A carry strap is included. A brush and a guidebook are available for ${eur(P.option)} extra per day. Staying a few days? One pick-up, one return, and a small charge per extra day: a weekend comes to ${eur(P.we_melun)} at Melun, ${eur(P.we_bois)} at Bois-le-Roi or ${eur(P.we_avon)} at Fontainebleau-Avon. No cash deposit: just show an ID at pick-up.</p>
    <p>Our stock is small (${P.pads} crash pads in total), so book ahead, especially for weekends.</p>

    <h2>3. The shuttle: from the station to the boulders</h2>
    <p>Our ${a("navette", "bouldering shuttle")} solves the last few kilometres. Each ride is private for your group, up to ${P.grimpeurs} climbers with their pads, from all three stations to every open area. Our ${a("spots", "Fontainebleau bouldering")} page describes them.</p>
    <p>Prices are <strong>per group</strong>, return trip, depending on station and area: from ${eur(P.navette)} to ${eur(P.navetteMax)}. Shared, it gets cheap fast: Franchard from Bois-le-Roi is ${eur(fr)} for the group, or ${eurDec(fr / 4)} each for 4. Rocher Canon from Melun for 4 is ${eurDec(cn / 4)} per person.</p>
    <p>Outbound rides run 8–11am or 2–4pm, returns 4:30–7:30pm. Before 8am, add ${eur(P.hors)} per group; after 7:30pm, ${eur(P.tard)}.</p>
  </div>
</section>

<section class="band">
  <div class="wrap narrow prose">
    <h2>A typical car-free day</h2>
    <ol>
      <li><strong>Beforehand:</strong> book with the form on this site (station, number of pads, shuttle, area). You see the price, and a pre-filled WhatsApp message goes to BleauExpress. I usually confirm within the hour, 8am–8pm.</li>
      <li><strong>Morning:</strong> line R from Paris Gare de Lyon.</li>
      <li><strong>At the station:</strong> we meet at the meeting point (rear exit at Melun and Bois-le-Roi, confirmed by message at Fontainebleau-Avon) and you pick up your pads.</li>
      <li><strong>To the boulders:</strong> the shuttle drops you at your chosen area.</li>
      <li><strong>Evening:</strong> shuttle back to the station, then the train to Paris. Returning the pad is arranged with you by message, I'm flexible.</li>
    </ol>
    <p>Rain? Nobody climbs on wet sandstone: it's fragile when wet and holds break. Just message me and we'll reschedule or cancel at no cost. Cancellation is free, no conditions. To choose your day, read the ${a("gMeteo", "best time to climb in Fontainebleau")}.</p>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>What to pack</h2>
    <ul>
      <li>Climbing shoes and chalk, used sparingly.</li>
      <li>A soft brush to clean the holds after you (or take our brush + guidebook option).</li>
      <li>Water and food: there are no shops at the foot of the boulders.</li>
      <li>A warm layer: in the shade of the rocks and trees, you cool down fast between attempts.</li>
      <li>A bag to take your rubbish home.</li>
      <li>The Boolder app installed, or bleau.info checked before you go, to find your circuit.</li>
    </ul>
    <p>Before your first session, read our ${a("responsable", "responsible climbing rules")}: stay on the paths, clean feet on the rock, no fires, no climbing on wet sandstone.</p>

    <h2>How much does it cost in total?</h2>
    <p>A group of 4 from Bois-le-Roi to Franchard with 2 crash pads: 2 × ${eur(P.bois)} for the pads plus ${eur(fr)} for the shuttle, so ${eur(2 * P.bois + fr)} for the group, ${eurDec((2 * P.bois + fr) / 4)} per person (train tickets not included). The booking form works out the exact total for your station, area and times.</p>
    <p>Read next: ${a("gPads", "how many crash pads you need")} for your group, and our guide to ${a("gDebuter", "your first time bouldering in Fontainebleau")}.</p>
    ${ctas({ label: "Book crash pad + shuttle", navette: true })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <h2 class="h-small">Read also</h2>
    ${guideCards("gSansVoiture")}
    ${related([["contact", "Contact & booking"], ["mission", "Who runs BleauExpress?"], ["pilier", "Crash pad rental Fontainebleau"], ["navette", "Bouldering shuttle Fontainebleau"], ["boisleroi", "Crash pad rental Bois-le-Roi"], ["melun", "Crash pad rental Melun"]])}
  </div>
</section>`
  };
};
