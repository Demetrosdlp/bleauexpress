export default ({ a, mark, placeholder, todo, ctas, related, C }) => ({
  title: "Le Verger d'Ulysse, partenaire de BleauExpress",
  description: "Pommes, poires, jus et compotes en agrobiologie de Samois-sur-Seine : BleauExpress est relais de vente du Verger d'Ulysse, en navette ou sur commande.",
  h1: "Le Verger d'Ulysse",
  crumbs: [],
  crumb: "Le Verger d'Ulysse",
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("blue", "P")} Partenaire · Samois-sur-Seine</p>
      <h1>Le Verger d'Ulysse, notre partenaire à Samois-sur-Seine</h1>
      <p class="lead">Stéphane Delaportas est arboriculteur à Samois-sur-Seine depuis 2020. Il cultive des pommes et des poires en agrobiologie, et fabrique sur place ses jus et ses compotes.</p>
      <p>Samois-sur-Seine est un village en bord de Seine, à la lisière de la forêt de Fontainebleau. Les fruits du Verger d'Ulysse poussent donc à quelques kilomètres des blocs où tu grimpes.</p>
    </div>
    ${placeholder("Le Verger d'Ulysse : vergers, fruits ou bouteilles de jus")}
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <h2>BleauExpress, relais de vente</h2>
      <p>BleauExpress est relais de vente des produits du Verger d'Ulysse. Tu peux en profiter de trois façons :</p>
      <ul>
        <li><strong>En navette</strong> : un jus ou une compote pour l'encas du midi au pied des blocs.</li>
        <li><strong>En événement</strong> : on les propose lors des événements où BleauExpress est présent.</li>
        <li><strong>Sur commande</strong> : demande-nous et on s'organise pour la livraison ou le retrait.</li>
      </ul>
      <p><strong>Le Verger en ligne :</strong> ${todo("site web / Instagram / adresse du Verger d'Ulysse")}</p>
    </div>
    <div>
      <div class="callout info"><p>Pour commander, écris-nous sur <a href="${C.whatsapp}" rel="noopener">WhatsApp</a> ou appelle le <a href="tel:${C.telLien}">${C.telAffiche}</a>.</p></div>
      ${related([["navette", "Navette escalade"], ["mission", "Notre mission"], ["contact", "Contact"]])}
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <h2>Les produits</h2>
      <table class="data">
        <thead><tr><th>Produit</th><th>Format</th><th>Prix</th></tr></thead>
        <tbody><tr><td colspan="3">${todo("liste des produits du Verger d'Ulysse, formats et prix")}</td></tr></tbody>
      </table>
      <h2>La saison au verger</h2>
      <p>${todo("2-3 lignes : quels fruits, quelle saison, comment ils sont cultivés")}</p>
    </div>
    <div class="prose">
      <h2>Pourquoi ce partenariat</h2>
      <p>${todo("2-3 lignes par Matteo : pourquoi BleauExpress s'associe au Verger d'Ulysse")}</p>
      <h2>Où trouver les produits</h2>
      <p>${todo("lieux et moments : vente au verger, marchés, événements")}</p>
    </div>
  </div>
</section>`
});
