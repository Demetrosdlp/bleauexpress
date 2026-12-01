export default ({ a, mark, figure, ctas, related }) => ({
  title: "Our mission: bouldering in Font without a car",
  description: "BleauExpress started from a climber's problem: getting to Fontainebleau without a car or a crash pad. Here's why we exist and how we help.",
  h1: "Our mission",
  crumb: "Our mission",
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("orange", "♥")} The BleauExpress story</p>
      <h1>Our mission: Fontainebleau without a car</h1>
      <p class="lead">I'm a climber and I live near Melun station. The Fontainebleau forest is right on my doorstep, yet getting there without a car and without a crash pad was a headache for a long time.</p>
      <p>Carrying a pad on the train, figuring out how to reach an area from the station, giving up on a spot because it's too far to walk… Many climbers from Paris and abroad know the feeling. Some never come, or come without a pad and climb without protection.</p>
      <p>That's how BleauExpress was born: <strong>bring the crash pad to the station</strong> and <strong>take climbers to the boulders</strong>, so anyone can come bouldering in Font by train.</p>
    </div>
    ${figure("grimpeur-de-dos-bloc-fontainebleau", "Climber seen from behind facing a sandstone boulder in the Fontainebleau forest", "", { cls: "tall", sizes: "(min-width: 900px) 440px, 100vw" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="steps">
      <div class="step"><div><h3>${mark("orange", "1")} For everyone</h3><p>Beginners trying bouldering, experienced climbers ticking circuits, visitors passing through Paris: the forest belongs to all.</p></div></div>
      <div class="step"><div><h3>${mark("blue", "2")} No car</h3><p>Train to Melun, Bois-le-Roi or Fontainebleau-Avon, then the pad and the shuttle. Fewer cars in the forest is better for everyone.</p></div></div>
      <div class="step"><div><h3>${mark("red", "3")} Respect for Font</h3><p>Fragile sandstone, shy wildlife, local ethics: we share the good habits with every rental. ${a("responsable", "Responsible climbing")}.</p></div></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap prose">
    <h2>What we do</h2>
    <p>Two simple services that work together:</p>
    <ul>
      <li>${a("pilier", "crash pad rental in Fontainebleau")}, by the day, with station pick-up;</li>
      <li>the ${a("navette", "bouldering shuttle")}, from the station to the boulders, just for your group.</li>
    </ul>
    <p>BleauExpress is a small operation: one climber, a few crash pads and one shuttle. That's why we ask you to book ahead, and it's also what makes real contact possible, with area tips and a day that fits you.</p>
    <p>We also support local producers: BleauExpress sells products from ${a("verger", "Le Verger d'Ulysse")}, an organic orchard in Samois-sur-Seine.</p>
    ${ctas({ label: "Book now" })}
    ${related([["pilier", "Crash pad rental Fontainebleau"], ["navette", "Shuttle"], ["verger", "Le Verger d'Ulysse"], ["contact", "Contact"]])}
  </div>
</section>`
});
