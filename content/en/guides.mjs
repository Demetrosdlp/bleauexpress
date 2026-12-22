export default ({ a, mark, guideCards, ctas, related, P, eur, url, versLangue }) => ({
  title: "Fontainebleau bouldering guides | BleauExpress",
  description: `Guides to bouldering in Fontainebleau: trains from Paris, the best season, your first time in Font, and how many crash pads to bring.`,
  h1: "Fontainebleau bouldering guides",
  crumb: "Guides",
  body: `
<section class="page-head">
  <div class="wrap narrow prose">
    <p class="kicker">${mark("black", "G")} Tips · Font without a car</p>
    <h1>Fontainebleau bouldering guides</h1>
    <p class="lead">Short, practical guides to plan your bouldering trip to Fontainebleau: how to get there from Paris without a car, where to start on your first visit, and how many crash pads to bring.</p>
    <p>They're based on what we do every day at BleauExpress: ${a("pilier", "crash pad rental in Fontainebleau")} with pick-up at the station (from ${eur(P.min)}/day) and our ${a("navette", "bouldering shuttle")} between the stations and the boulders. We speak English on WhatsApp and on the phone.</p>
  </div>
</section>
<section class="band">
  <div class="wrap">
    ${guideCards()}
    <h2 class="h-small" style="margin-top:28px">Practical pages</h2>
    <div class="cards cards-3">
      <a class="card" href="${url("paris")}"><span class="card-top">${mark("orange", "P")}</span><span class="card-t">Crash pad hire from Paris</span><span class="card-s">Travel hands free: your pad is waiting as you step off the train.</span></a>
      <a class="card" href="${url("fermetures")}"><span class="card-top">${mark("red", "!")}</span><span class="card-t">Closures and fire risk</span><span class="card-s">Is the forest open? Where to check, and what happens to your booking.</span></a>
    </div>
    <p style="margin-top:18px">Auf Deutsch: ${versLangue("pilier", "de", "Crashpad-Verleih in Fontainebleau")} · ${versLangue("gDebuter", "de", "Bouldern in Fontainebleau für Anfänger")}</p>
  </div>
</section>
<section>
  <div class="wrap narrow prose">
    <h2>Before you go</h2>
    <p>Three habits for every trip: check the weather (never climb on wet sandstone), plan your circuit with Boolder or bleau.info, and read our ${a("responsable", "responsible climbing rules")}. For practical questions, see the ${a("faq", "FAQ")}.</p>
    ${ctas({ label: "Book a crash pad" })}
    ${related([["pilier", "Crash pad rental Fontainebleau"], ["navette", "Bouldering shuttle Fontainebleau"], ["spots", "Bouldering areas"], ["faq", "FAQ"]])}
  </div>
</section>`
});
