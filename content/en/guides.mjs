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
    <div class="prose">
      <h2>Which guide answers your question?</h2>
      <p><strong>${a("spots", "Fontainebleau bouldering")}.</strong> The big picture, and the best place to start: what makes Font special, which areas are open, the seasons, the train and the rules.</p>
      <p><strong>${a("gTrain", "From Paris to Fontainebleau by train")}.</strong> Which train to look for at Gare de Lyon, where to get off, what to do about tickets, and where we meet you on arrival.</p>
      <p><strong>${a("gSansVoiture", "Bouldering in Fontainebleau without a car")}.</strong> The whole day from morning train to evening return, with a sample budget for a group.</p>
      <p><strong>${a("gDebuter", "First time bouldering in Fontainebleau")}.</strong> For a first outdoor session: reading the colour circuits, choosing an area, falling and spotting, and what to pack.</p>
      <p><strong>${a("gPads", "How many crash pads do you need?")}</strong> One, two or three? It depends on your group, the height of the boulders and the landings. Also covers how to place them and what they cost at each station.</p>
      <p><strong>${a("gMeteo", "Best time to climb in Fontainebleau")}.</strong> The seasons one by one, drying times after rain, and how to tell when sandstone is still damp. Read it before you fix a date.</p>
    </div>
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
    <h2>Where should you start?</h2>
    <p>First trip to Font: read the main bouldering page, then "First time". Already know the forest and just need a date? Go straight to the weather guide. Planning a group trip? Look at the number of pads first, then the ${a("navette", "shuttle price grid")}. Prices quoted in the guides are the site's own, updated everywhere at once.</p>
    <h2>Before you go</h2>
    <p>Three habits for every trip: check the weather (never climb on wet sandstone), plan your circuit with Boolder or bleau.info, and read our ${a("responsable", "responsible climbing rules")}. For practical questions, see the ${a("faq", "FAQ")}.</p>
    ${ctas({ label: "Book a crash pad" })}
    ${related([["contact", "Contact & booking"], ["mission", "Who runs BleauExpress?"], ["pilier", "Crash pad rental Fontainebleau"], ["navette", "Bouldering shuttle Fontainebleau"], ["spots", "Fontainebleau bouldering"], ["faq", "FAQ"]])}
  </div>
</section>`
});
