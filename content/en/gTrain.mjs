export default ({ P, G, a, ext, eur, mark, figure, ctas, trainLine, related, guideCards, rdvLink }) => ({
  title: "From Paris to Fontainebleau by train (bouldering)",
  description: `Which train, which station, which ticket: Paris to Fontainebleau by train for boulderers, with a crash pad at the station from €${P.min}/day and a shuttle.`,
  h1: "From Paris to Fontainebleau by train: a boulderer's guide",
  crumb: "Paris to Fontainebleau by train",
  crumbs: [["guides", "Guides"]],
  article: { published: "2026-12-22" },
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("black", "G")} Guide · trains, stations, tickets</p>
      <h1>From Paris to Fontainebleau by train: a boulderer's guide</h1>
      <p class="lead">One train line, no change, and about ${P.min_melun} to ${P.min_avon} minutes from central Paris. Here's which train to look for, where to get off and what to do about tickets, plus how to get from the platform to the boulders.</p>
      ${trainLine()}
    </div>
    ${figure("sentier-foret-fontainebleau-blocs", "Path between mossy boulders in the Fontainebleau forest, a short train ride from Paris", "", { sizes: "(min-width: 900px) 440px, 100vw", eager: true })}
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>The train: line R from Paris Gare de Lyon</h2>
    <p>You want <strong>Transilien line R</strong>, a suburban line, from <strong>Paris Gare de Lyon</strong>. It's not a TGV and you don't need a seat reservation. Gare de Lyon is on metro lines 1 and 14 and RER lines A and D.</p>
    <ul>
      <li><strong>Find your platform:</strong> it's shown on the departure boards shortly before the train leaves. Allow a few extra minutes, it's a big station.</li>
      <li><strong>Check the stops:</strong> not every train stops everywhere. Make sure your station is on the list before you get on, especially for Bois-le-Roi.</li>
      <li><strong>Check the day's timetable</strong> on ${ext("https://www.transilien.com/", "transilien.com")} or in the SNCF Connect app. Engineering works can change it, especially at weekends.</li>
      <li><strong>Look up your return train too,</strong> before you lose signal among the boulders.</li>
    </ul>

    <h2>Tickets</h2>
    <p>All three stations are in the Paris region (Île-de-France), so you use regional tickets, not a long-distance one. Buy from the machines at the station or in an official app. If you already have a Navigo weekly or monthly pass covering all zones, it's valid for the trip.</p>
    <p>Fares and ticket types change, so we don't list them here: see ${ext("https://www.transilien.com/", "transilien.com")} for today's price. Two habits that help: sort out your return ticket in the morning, and keep your ticket until you've left the station.</p>
  </div>
</section>

<section class="band">
  <div class="wrap narrow prose">
    <h2>Which station should I get off at?</h2>
    <div class="topo-scroll"><table class="data">
      <thead><tr><th>Station</th><th>From Paris</th><th>Crash pad</th><th>Good to know</th></tr></thead>
      <tbody>
        <tr><th scope="row">${a("melun", "Melun")}</th><td>≈ ${P.min_melun} min</td><td>${eur(P.melun)}/day</td><td>Quickest and cheapest. Also on RER D.</td></tr>
        <tr><th scope="row">${a("boisleroi", "Bois-le-Roi")}</th><td>≈ ${P.min_bois} min</td><td>${eur(P.bois)}/day</td><td>Small village station on the edge of the forest.</td></tr>
        <tr><th scope="row">${a("avon", "Fontainebleau-Avon")}</th><td>≈ ${P.min_avon} min</td><td>${eur(P.avon)}/day</td><td>The station for the town and the château.</td></tr>
      </tbody>
    </table></div>
    <p>Our shuttle leaves from all three, so your choice comes down to budget and where you're sleeping.</p>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>On the platform: your crash pad is waiting</h2>
    <p>There's no need to take a crash pad on the train. With our ${a("paris", "crash pad hire from Paris")}, we meet you at the station at the time we've agreed, between 8am and 8pm. Show an ID, no cash deposit, and the pad is yours for the day.</p>
    <ul>
      <li><strong>Melun:</strong> rear exit of the station. ${rdvLink("melun")}</li>
      <li><strong>Bois-le-Roi:</strong> rear exit, car park side. ${rdvLink("bois-le-roi")}</li>
      <li><strong>Fontainebleau-Avon:</strong> meeting point confirmed by message when you book.</li>
    </ul>
    <p>Train delayed or missed? Message us on WhatsApp and we'll adjust the pick-up time as best we can.</p>

    <h2>From the station to the boulders</h2>
    <p>Most bouldering areas are several kilometres from the stations. The ${a("navette", "BleauExpress shuttle")} takes your group of up to ${P.grimpeurs} climbers, pads included, from ${eur(P.navette)} return for the whole group. Outbound rides run 8–11am or 2–4pm, and returns 4:30–7:30pm, so pick a train that fits.</p>
    <p>Some areas are still closed after the July 2026 fires: check ${a("fermetures", "closures and fire risk")} before you settle on one.</p>

    <h2>A quick checklist</h2>
    <ol>
      <li>Check the weather, and never plan to climb on wet rock: see the ${a("gMeteo", "best time to climb in Font")}.</li>
      <li>Book your pad and shuttle, and tell us which train you're aiming for.</li>
      <li>Buy your tickets, there and back.</li>
      <li>Pack climbing shoes, chalk, water and lunch: there are no shops at the boulders.</li>
    </ol>
    <p>This guide covers the train. For a full sample day with costs for a group, read ${a("gSansVoiture", "bouldering in Fontainebleau without a car")}.</p>
    ${ctas({ label: "Book my crash pad" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <h2 class="h-small">Read also</h2>
    ${guideCards("gTrain")}
    ${related([["paris", "Crash pad hire from Paris"], ["pilier", "Crash pad rental Fontainebleau"], ["navette", "Bouldering shuttle"], ["faq", "FAQ"]])}
  </div>
</section>`
});
