export default ({ a, mark, related, C }) => ({
  title: "Le Verger d'Ulysse, local organic orchard partner",
  description: "Apples, pears, juices and compotes grown organically in Samois-sur-Seine: BleauExpress sells Le Verger d'Ulysse products on the shuttle and to order.",
  h1: "Le Verger d'Ulysse",
  crumb: "Le Verger d'Ulysse",
  body: `
<section class="page-head">
  <div class="wrap narrow">
    <div class="prose">
      <p class="kicker">${mark("blue", "P")} Partner · Samois-sur-Seine</p>
      <h1>Le Verger d'Ulysse, our partner in Samois-sur-Seine</h1>
      <p class="lead">Stéphane Delaportas has been growing fruit in Samois-sur-Seine since 2020. He grows apples and pears organically and makes his own juices and compotes on site.</p>
      <p>Samois-sur-Seine is a riverside village on the edge of the Fontainebleau forest, so Le Verger d'Ulysse fruit grows just a few kilometres from the boulders you climb.</p>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <h2>Buy through BleauExpress</h2>
      <p>BleauExpress is a sales point for Le Verger d'Ulysse products. Three ways to enjoy them:</p>
      <ul>
        <li><strong>On the shuttle</strong>: a juice or a compote for a lunchtime snack at the boulders.</li>
        <li><strong>At events</strong>: we bring them to events BleauExpress takes part in.</li>
        <li><strong>To order</strong>: ask us and we'll arrange delivery or pick-up.</li>
      </ul>
      <h2>Apples, pears, juices and compotes</h2>
      <p>It's a short range, and everything comes from the same trees. Apples and pears are eaten as they are, and the rest is turned into juice or compote on site in Samois. This is farm produce, so the choice changes with the harvest. I'll tell you what's available, and the price, when you order.</p>
      <p>New to French compote? It's simply cooked, puréed fruit, eaten with a spoon. It's a staple of French lunchboxes, and it works just as well on a crash pad.</p>

      <h2>A snack that suits a day of bouldering</h2>
      <p>There are no shops at the boulders, so lunch is whatever you bring. A piece of fruit, a compote or a bottle of juice fits easily in your bag next to your shoes and chalk, and it's easy to share between attempts.</p>
      <p>One request, the same as for everything else: whatever goes into the forest comes back out. Take bottles, jars and apple cores home with you. Our other good habits are on the ${a("responsable", "responsible climbing")} page.</p>
    </div>
    <div>
      <div class="callout info"><p><strong>Fancy a taste?</strong> Message us on <a href="${C.whatsapp}" rel="noopener">WhatsApp</a> or call <a href="tel:${C.telLien}">${C.telInternational}</a>.</p></div>
      ${related([["navette", "Bouldering shuttle"], ["mission", "Our mission"], ["contact", "Contact & booking"]])}
    </div>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>How to order</h2>
    <ol>
      <li><strong>Book your day</strong> as usual: a ${a("pilier", "crash pad")}, the ${a("navette", "shuttle")}, or both.</li>
      <li><strong>Add a line to your WhatsApp message</strong>: "juice for four", "a few apples", "compotes for lunch".</li>
      <li><strong>I reply</strong> with what's available and the price, and we agree on the handover, for example at the station with your pad or in the shuttle.</li>
    </ol>
    <p>Not climbing that day? You can still order: send a message and we'll arrange delivery or pick-up. If you'd like enough for a group, let us know a few days ahead.</p>

    <h2>Why we work together</h2>
    <p>BleauExpress helps climbers reach the forest without a car. Le Verger d'Ulysse keeps an orchard going in a village next to that same forest. Selling its fruit is a simple way for visiting climbers to support the area, and to taste something better than a station sandwich. Read more about ${a("mission", "our mission")}, or see where you'll be eating that apple in our ${a("spots", "Fontainebleau bouldering")} guide.</p>
  </div>
</section>`
});
