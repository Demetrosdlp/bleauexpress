export default ({ mark, placeholder, todo, related, C }) => ({
  title: "Le Verger d'Ulysse, local organic orchard partner",
  description: "Apples, pears, juices and compotes grown organically in Samois-sur-Seine: BleauExpress sells Le Verger d'Ulysse products on the shuttle and to order.",
  h1: "Le Verger d'Ulysse",
  crumb: "Le Verger d'Ulysse",
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("blue", "P")} Partner · Samois-sur-Seine</p>
      <h1>Le Verger d'Ulysse, our partner in Samois-sur-Seine</h1>
      <p class="lead">Stéphane Delaportas has been growing fruit in Samois-sur-Seine since 2020. He grows apples and pears organically and makes his own juices and compotes on site.</p>
      <p>Samois-sur-Seine is a riverside village on the edge of the Fontainebleau forest, so Le Verger d'Ulysse fruit grows just a few kilometres from the boulders you climb.</p>
    </div>
    ${placeholder("Le Verger d'Ulysse: orchard, fruit or juice bottles")}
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
      <p><strong>Le Verger online:</strong> ${todo("Le Verger d'Ulysse website / Instagram / address")}</p>
    </div>
    <div>
      <div class="callout info"><p>To order, message us on <a href="${C.whatsapp}" rel="noopener">WhatsApp</a> or call <a href="tel:${C.telLien}">${C.telInternational}</a>.</p></div>
      ${related([["navette", "Bouldering shuttle"], ["mission", "Our mission"], ["contact", "Contact"]])}
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <h2>The products</h2>
      <table class="data">
        <thead><tr><th>Product</th><th>Size</th><th>Price</th></tr></thead>
        <tbody><tr><td colspan="3">${todo("Le Verger d'Ulysse product list, sizes and prices")}</td></tr></tbody>
      </table>
      <h2>The orchard season</h2>
      <p>${todo("2-3 lines: which fruit, which season, how they're grown")}</p>
    </div>
    <div class="prose">
      <h2>Why we partner with them</h2>
      <p>${todo("2-3 lines by Matteo: why BleauExpress partners with Le Verger d'Ulysse")}</p>
      <h2>Where to find the products</h2>
      <p>${todo("places and times: orchard shop, markets, events")}</p>
    </div>
  </div>
</section>`
});
