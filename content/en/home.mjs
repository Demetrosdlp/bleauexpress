export default ({ P, C, url, a, eur, mark, img, figure, priceTable, icon, ctas, trainLine, stationCards, map, bookBtn, usps, siFerme }) => ({
  title: "Crash pad rental & bouldering shuttle Fontainebleau",
  description: `Crash pad at the station, shuttle to the boulders, no cash deposit, free cancellation. Bouldering in Fontainebleau without a car, from €${P.min}/day.`,
  schema: ["location", "navette"],
  preload: `<link rel="preload" as="image" type="image/webp" imagesrcset="/assets/img/location-crash-pad-fontainebleau-bloc-gres-480.webp 480w, /assets/img/location-crash-pad-fontainebleau-bloc-gres-800.webp 800w, /assets/img/location-crash-pad-fontainebleau-bloc-gres-1200.webp 1200w" imagesizes="(min-width: 900px) 50vw, 100vw" fetchpriority="high">\n`,
  body: `
<section class="hero" style="padding:0">
  <div class="wrap">
    <figure class="hero-photo grain">
      ${img("location-crash-pad-fontainebleau-bloc-gres", "BleauExpress crash pad at the foot of a sandstone boulder in the Fontainebleau forest, among pine trees and ferns", { eager: true, sizes: "(min-width: 900px) 50vw, 100vw" })}
      <figcaption>Fontainebleau forest</figcaption>
    </figure>
    <div class="hero-txt">
      <p class="kicker">${mark("orange", "1")} No car needed · 30-40 min from Paris · 7 days a week</p>
      <h1><em>Crash pad rental</em> & bouldering shuttle in Fontainebleau</h1>
      ${usps()}
      ${trainLine()}
      ${priceTable({ links: true })}
      ${ctas({ label: "Book my crash pad" })}
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h">${mark("blue", "2")}<h2>How it works</h2></div>
    <div class="steps">
      <div class="step">${icon("pad")}<div><h3>Book</h3><p>Send a WhatsApp message or call us: pick your station, your date and how many crash pads you need. Our stock is small (${P.pads} pads), so book ahead.</p></div></div>
      <div class="step">${icon("train")}<div><h3>Hop off the train</h3><p>We hand you the crash pad right at the station, with a carry strap. Pick-up times are flexible, morning or evening.</p></div></div>
      <div class="step">${icon("boulder")}<div><h3>Climb</h3><p>Our shuttle takes you to the boulders. Returning the pad is arranged with you by message, I'm flexible.</p></div></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("red", "3")}<h2>Your crash pad is waiting at the station</h2></div>
      <p>Fontainebleau, or "Bleau" or "Font" as climbers call it, is the world's most famous bouldering forest, and it's only a short train ride from Paris. The hard part has always been getting there without a car, and without dragging a huge crash pad through the metro. BleauExpress fixes that. Take the train from Paris Gare de Lyon, get off at Melun, Bois-le-Roi or Fontainebleau-Avon, and your crash pad is there. Starting from the city? See ${a("paris", "crash pad hire from Paris")}.</p>
      <p>Our ${a("pilier", "crash pad rental in Fontainebleau")} works by the day, with pick-up at the station. The price depends on the station, because we come to you: ${eur(P.melun)}/day at Melun, closest to our base, ${eur(P.bois)}/day at Bois-le-Roi and ${eur(P.avon)}/day at Fontainebleau-Avon. A carry strap is always included. For ${eur(P.option)} more per day, add a brush and a guidebook so you can clean holds gently and find your circuit straight away.</p>
      <p>Each station has its own page with directions, price and a sample day: ${a("melun", "crash pad rental in Melun")}, ${a("boisleroi", "crash pad rental in Bois-le-Roi")} and ${a("avon", "crash pad rental at Fontainebleau-Avon")}.</p>
    </div>
    ${map()}
  </div>
  <div class="wrap">${stationCards()}</div>
</section>

<section class="band-forest">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("black", "4")}<h2>The shuttle: from the station to the boulders</h2></div>
      <p>The Fontainebleau forest is huge, and the best areas are often several kilometres from any station. With the ${a("navette", "BleauExpress bouldering shuttle")}, we pick you up at Melun, Bois-le-Roi or Fontainebleau-Avon station and drop you right at the boulders, crash pads in the boot.</p>
      <p>Each ride is private, for you and your crew of up to ${P.grimpeurs} climbers. Return trips run 7 days a week from ${eur(P.navette)} for the whole group, and we can arrange a snack for lunch. There's only one shuttle, so weekend slots go fast: book early.</p>
      <div class="cta">${bookBtn("Book the shuttle", { navette: true })}<a class="btn btn-ghost" href="${url("navette")}">Times & extras</a></div>
    </div>
    <ul class="facts">
      <li><span>Price (per group, return)</span><b>from ${eur(P.navette)}</b></li>
      <li><span>Departures</span><b>8–11am · 2–4pm</b></li>
      <li><span>Returns</span><b>4:30–7:30pm</b></li>
      <li><span>Before 8am / after 7:30pm</span><b>+${eur(P.hors)} / +${eur(P.tard)} per group</b></li>
      <li><span>Group</span><b>1 to ${P.grimpeurs} climbers + pads</b></li>
    </ul>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-h">${mark("white", "5")}<h2>Where to boulder in Font?</h2></div>
    <div class="two">
      <div class="prose">
        <p>Bas Cuvier, the birthplace of bouldering, where the first marked circuit was created in 1947. The Apremont and Franchard gorges, Rocher Canon, Rocher Saint-Germain, Calvaire. Further out, the Trois Pignons with 95.2${siFerme("95.2")}, Cul de Chien${siFerme("Cul de Chien")}, Roche aux Sabots${siFerme("Roche aux Sabots")}, Canche aux Merciers and Bois Rond, plus the famous Elephant boulder. Every open area is reachable by shuttle from all three stations. Start with our guide to ${a("spots", "Fontainebleau bouldering")}.</p>
        <p>New to bouldering? You'll find easy circuits and low boulders to learn how to fall safely on a pad. Experienced? There's enough here for a lifetime of trips. We recommend the Boolder app and bleau.info to choose a circuit, and our ${a("gDebuter", "first-timer's guide")} to get started. To pick the right day, read the ${a("gMeteo", "best time to climb in Fontainebleau")} and check the ${a("fermetures", "closed areas")}.</p>
        <p>Fontainebleau sandstone is fragile. Before your first session, take two minutes to read our tips on ${a("responsable", "responsible bouldering in Fontainebleau")}: no climbing on wet rock, carry your pad and never drag it, go easy on chalk, and leave no trace.</p>
      </div>
      <div class="cards" style="grid-template-columns:1fr 1fr;margin-top:0">
        ${figure("chaos-de-blocs-fontainebleau", "Jumble of sandstone boulders under pine trees in the Fontainebleau forest", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
        ${figure("grimpeur-devers-gres-fontainebleau", "Climber seen from behind on an overhanging sandstone boulder in Fontainebleau, crash pad below", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
      </div>
    </div>
  </div>
</section>

<section>
  <div class="wrap narrow avis">
    <div class="sec-h">${mark("orange", "★")}<h2>What climbers say</h2></div>
    <p class="rating"><span class="stars" aria-hidden="true">★★★★★</span> <strong>Rated 5/5 on Google</strong></p>
    <p>Rented a crash pad or took the shuttle? Your review helps other climbers find BleauExpress, and it always makes my day.</p>
    <p><a class="btn btn-ghost" href="${C.avisGoogle}" rel="noopener" target="_blank">★ Leave a Google review</a></p>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("orange", "6")}<h2>A local climber, not a platform</h2></div>
      <p>I'm a climber and I live near Melun station. I know how tricky it is to get to Font without a car or a crash pad. That's why I started BleauExpress: to make the forest accessible by train to beginners, experienced climbers and visitors alike, while respecting the forest and the local climbing ethic. ${a("mission", "Read our mission")}.</p>
      <p>BleauExpress also sells products from ${a("verger", "Le Verger d'Ulysse")}, an organic orchard in Samois-sur-Seine: apples, pears, juices and compotes, on the shuttle or to order.</p>
      <p>Questions about prices, pick-up or the weather? Our ${a("faq", "crash pad rental & shuttle FAQ")} covers the basics. Otherwise, message us on WhatsApp: we reply 7 days a week, 8am to 8pm.</p>
    </div>
    <div>
      ${ctas({ label: "Book now" })}
    </div>
  </div>
</section>`
});
