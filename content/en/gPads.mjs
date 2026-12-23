export default ({ P, G, T, a, eur, eurDec, mark, figure, ctas, related, guideCards, dest }) => {
  const st = T.location.ordreGares;
  const row = (n) => `<tr><td>${n} pad${n > 1 ? "s" : ""}</td>${st.map((k) => `<td>${eur(n * G[k].prix)}</td>`).join("")}<td>${st.map((k) => eur(n * (G[k].prix + G[k].jourSupplementaire))).join(" / ")}</td></tr>`;
  const ap = dest("cuvier-apremont").prix["melun"];
  return {
    title: "How many crash pads do you need in Fontainebleau?",
    description: `1, 2 or 3 crash pads? The right number for your group and the boulders in Font, how to place them, and the budget from €${P.min} a day.`,
    h1: "How many crash pads do you need in Fontainebleau?",
    crumb: "How many crash pads?",
    crumbs: [["guides", "Guides"]],
    article: { published: "2026-12-01" },
    body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("black", "G")} Guide · safety and budget</p>
      <h1>How many crash pads do you need in Fontainebleau?</h1>
      <p class="lead">It's a question many climbers ask before booking. The short answer: <strong>two crash pads for 2 or 3 climbers</strong>, and a third one for high boulders or uneven landings. Here are the details, so you can choose for your group and your plans.</p>
    </div>
    ${figure("crash-pad-pied-de-bloc-bleau", "Crash pad unfolded at the foot of a sandstone boulder, Fontainebleau forest", "", { sizes: "(min-width: 900px) 440px, 100vw", eager: true })}
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>What a crash pad is for</h2>
    <p>Bouldering means climbing without a rope, a few metres off the ground. A crash pad is a big folding mattress you put at the foot of the rock to absorb falls. The better the landing zone is covered, the safer the fall: a single pad soon leaves hard edges, roots or stones within reach of your ankles.</p>
    <p>The pad isn't everything. Spotting matters just as much: a friend guides your fall onto the mattress and protects your head and back. The two go together.</p>

    <h2>The right number for your group</h2>
    <ul>
      <li><strong>On your own:</strong> one pad is the minimum, but without a spotter stick to low boulders with clean landings. A second pad gives you more margin.</li>
      <li><strong>2 or 3 climbers:</strong> two pads are comfortable. You cover the landing zone well and take turns spotting.</li>
      <li><strong>4 climbers:</strong> two pads are enough on most boulders; take a third if you're aiming for higher ones.</li>
      <li><strong>High boulders or bumpy landings:</strong> add a pad, whatever the size of your group.</li>
    </ul>
    <p>We rent up to ${P.pads} crash pads in total. It's a small stock: book ahead, especially for weekends.</p>

    <h2>Placing your pads</h2>
    <ol>
      <li><strong>Spot the likely fall</strong> before you climb: where will you land if the crux move doesn't go?</li>
      <li><strong>Butt the pads together</strong>, no gaps: gaps are where ankles get twisted.</li>
      <li><strong>Check the ground</strong>: roots, stones, slope. The pad should be stable and flat.</li>
      <li><strong>Move them as you go</strong> if the problem traverses: the spotter follows the climber.</li>
      <li><strong>Clean feet</strong>: wipe your shoes before stepping on, sand wears the sandstone.</li>
    </ol>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>The most common mistakes</h2>
    <ul>
      <li><strong>One pad for the whole group.</strong> It works on a low boulder with a clean landing, rarely anywhere else. As soon as the problem traverses or the rock gets higher, a single pad leaves too many hard spots.</li>
      <li><strong>Gaps between pads.</strong> Two pads side by side with a gap is almost worse than one: your foot lands in the hole. Butt them edge to edge.</li>
      <li><strong>A pad on a slope or on a root.</strong> It slides or tips when you land. Take ten seconds to find flat ground, even if it means shifting the pad a little.</li>
      <li><strong>Forgetting to move the pad.</strong> On a traverse, you don't fall at the start. The spotter follows the climber and slides the pad to the right place.</li>
      <li><strong>Relying on the pad without a spotter.</strong> The pad cushions, but it doesn't steer your fall. On slightly higher boulders, a friend spotting makes all the difference.</li>
      <li><strong>Climbing on wet sandstone because you have pads.</strong> The number of pads doesn't change the rule: wet sandstone breaks. Wait for it to dry.</li>
    </ul>

    <h2>Rent or buy your crash pads?</h2>
    <p>A crash pad is bulky, heavy and expensive. If you come to Font a few times a year, storing one in a flat and carrying it on public transport makes little sense, especially when your group needs two or three. Renting gives you the right number of pads on the day, without the hassle the rest of the year: you arrive hands-free and leave hands-free.</p>
    <p>It's also the answer for travelling climbers: discovering Font during a trip to Paris, you don't want to buy a pad you can't take home on the plane. We speak English on WhatsApp and on the phone, so booking is easy from abroad.</p>
  </div>
</section>

<section class="band">
  <div class="wrap narrow prose">
    <h2>The budget, station by station</h2>
    <p>Our ${a("pilier", "crash pad rental in Fontainebleau")} works by the day, with pick-up at the station. The price depends on the station, because we come to you:</p>
    <div class="topo-scroll"><table class="data">
      <thead><tr><th>Pads</th>${st.map((k) => `<th>${G[k].nom}</th>`).join("")}<th>Weekend (2 days)</th></tr></thead>
      <tbody>${row(1)}${row(2)}${row(3)}</tbody>
    </table></div>
    <p>For several days, there's one pick-up and one return: each extra day is +${eur(P.supp_melun)} per pad at Melun, +${eur(P.supp_bois)} at Bois-le-Roi and +${eur(P.supp_avon)} at Fontainebleau-Avon. The brush + guidebook option is ${eur(P.option)} per day and per booking, not per pad.</p>
    <p>Compare the stations: ${a("melun", "crash pad rental in Melun")} (lowest price), ${a("boisleroi", "crash pad rental in Bois-le-Roi")} (on the edge of the forest) and ${a("avon", "crash pad at Fontainebleau-Avon station")}.</p>

    <h2>And getting to the boulders?</h2>
    <p>Two or three pads plus bags are heavy to carry for kilometres. Our ${a("navette", "bouldering shuttle")} takes your group (up to ${P.grimpeurs} climbers) and your pads from the station to the boulders. Prices are per group, return trip: for example ${eur(ap)} for Cuvier / Apremont from Melun.</p>
    <p>A full example: 4 climbers, 2 pads picked up at Melun and the shuttle to Apremont: 2 × ${eur(P.melun)} + ${eur(ap)} = ${eur(2 * P.melun + ap)} for the group, ${eurDec((2 * P.melun + ap) / 4)} per person. The booking form works out your exact total.</p>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>In short</h2>
    <ul>
      <li>2 or 3 climbers: <strong>2 pads</strong>.</li>
      <li>High boulders, uneven landings: <strong>+1 pad</strong>.</li>
      <li>Always: pads butted together, ground checked, a spotter, and never climbing on wet sandstone.</li>
    </ul>
    <p>New to bouldering? Read our guide to ${a("gDebuter", "your first time bouldering in Fontainebleau")}, and our ${a("responsable", "responsible climbing")} rules.</p>
    ${ctas({ label: "Book my crash pads" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <h2 class="h-small">Read also</h2>
    ${guideCards("gPads")}
    ${related([["pilier", "Crash pad rental Fontainebleau"], ["navette", "Bouldering shuttle"], ["faq", "FAQ"], ["spots", "Fontainebleau bouldering"]])}
  </div>
</section>`
  };
};
