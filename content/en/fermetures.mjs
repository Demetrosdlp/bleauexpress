export default ({ a, ext, mark, ctas, related, foretDate, FORET, CARTE_ONF, FERMES, listeFermes, jourLong }) => ({
  title: "Fontainebleau closures and fire risk | BleauExpress",
  description: "Is the Fontainebleau forest open? Where to find the official ONF map, and what happens to your booking: rescheduled or cancelled free of charge.",
  h1: "Fontainebleau forest closures and fire risk",
  crumb: "Closures and fire risk",
  body: `
<section class="page-head">
  <div class="wrap narrow prose">
    <p class="kicker">${mark("red", "!")} Forest access · check before you travel</p>
    <h1>Fontainebleau forest closures and fire risk</h1>
    <p class="lead">When the fire risk is high, access to the forest can be restricted or banned. It happened in summer 2026. Take a minute to check before every trip. If the forest is closed, we reschedule or cancel your booking at no cost.</p>
    <p class="mono"><strong>Updated on <time datetime="${FORET.miseAJour}">${foretDate}</time></strong></p>
    <div class="callout warn"><p><strong>Current situation:</strong> ${(FERMES.length ? FORET.situation : FORET.situationOuverte).en}${FERMES.length ? ` Order <strong>no. ${FORET.arrete.numero} of ${jourLong(FORET.arrete.date)}</strong> (Seine-et-Marne prefecture): the closure runs <strong>until ${jourLong(FORET.arrete.fin)}</strong>.` : ""}</p></div>
    <p><a class="btn btn-main" href="${CARTE_ONF}" rel="noopener" target="_blank">See the official ONF map (in French)</a></p>
    <p class="small">This page is a pointer, not a live status. Only the ONF map, the prefect's orders and the signs on site are authoritative. Before you go, check ${ext(CARTE_ONF, "the ONF page")} (the French national forestry office).</p>
  </div>
</section>

<section class="band">
  <div class="wrap narrow prose">
    <h2>What happened in summer 2026</h2>
    <p>According to the ${ext("https://www.onf.fr/vivre-la-foret/+/2d66::feux-foret-fontainebleau-faisons-le-point.html", "ONF")}, fires broke out on 12 and 13 July 2026 in the Trois-Pignons and Fontainebleau forests and affected 1,960 hectares. The whole forest was closed for several weeks, and most of it reopened on 22 August.</p>
    ${FERMES.length ? `<p>The burnt areas and their surroundings are off limits under the prefect's order no. ${FORET.arrete.numero} of ${jourLong(FORET.arrete.date)}, until ${jourLong(FORET.arrete.fin)}. The reason is simple: the fire destroyed the roots, and trees that look healthy can fall without warning long after the flames are out.</p>` : ""}

    <h2>Which bouldering areas are affected?</h2>
    ${FERMES.length ? `<p>Among the areas our shuttle serves, these are closed and can't be booked:</p>
    <ul>${listeFermes().map((x) => `<li>${x}</li>`).join("")}</ul>
    <p>Other sectors in the Trois Pignons are closed too.</p>` : "<p>None of the areas our shuttle serves is reported closed.</p>"}
    ${FORET.rouverts.length ? `<p><strong>Already reopened:</strong> ${FORET.rouverts.join(", ")}, in the Trois Pignons.</p>` : ""}
    <p>The list changes as work progresses. To check a specific area:</p>
    <ul>
      <li>the ONF's ${ext(CARTE_ONF, "map of open and closed sectors")} (red means closed);</li>
      <li>the areas page on ${ext("https://bleau.info/areas_by_region", "bleau.info")}, which flags closed climbing areas.</li>
    </ul>
    <p>Many other areas are still accessible. Have a look at our ${a("spots", "Fontainebleau bouldering")} page, tell us what you're after, and we'll pick an open one together.</p>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Forest closed: what about my booking?</h2>
    <p><strong>We reschedule or cancel, free of charge.</strong> That goes for ${a("pilier", "crash pad rental")} and for the ${a("navette", "shuttle")}. Send us a message and we'll find another date or cancel. If only your chosen area is closed, we can also take you to a different one.</p>

    <h2>When the forest is dry</h2>
    <ul>
      <li><strong>No fires,</strong> no camping stoves, no barbecues, and no smoking in the forest.</li>
      <li><strong>Stay on the paths</strong> and never cross a barrier or a closure sign.</li>
      <li><strong>Take all your rubbish home,</strong> cigarette ends included.</li>
      <li><strong>See smoke?</strong> Move away and call 112 (or 18, the French fire service), giving your location as precisely as you can.</li>
    </ul>
    <p>To choose your dates, read the ${a("gMeteo", "best time to climb in Fontainebleau")}. For everyday good habits, see ${a("responsable", "responsible climbing")}.</p>
    ${ctas({ label: "Book now" })}
    ${related([["spots", "Fontainebleau bouldering"], ["gMeteo", "Best time to climb"], ["responsable", "Responsible climbing"], ["navette", "Bouldering shuttle"], ["faq", "FAQ"]])}
  </div>
</section>`
});
