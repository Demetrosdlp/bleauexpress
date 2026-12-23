export default ({ a, mark, related, C, P }) => ({
  title: "Le Verger d'Ulysse, partenaire de BleauExpress",
  description: "Pommes, poires, jus et compotes en agrobiologie de Samois-sur-Seine : BleauExpress est relais de vente du Verger d'Ulysse, en navette ou sur commande.",
  h1: "Le Verger d'Ulysse",
  crumbs: [],
  crumb: "Le Verger d'Ulysse",
  body: `
<section class="page-head">
  <div class="wrap narrow">
    <div class="prose">
      <p class="kicker">${mark("blue", "P")} Partenaire · Samois-sur-Seine</p>
      <h1>Le Verger d'Ulysse, notre partenaire à Samois-sur-Seine</h1>
      <p class="lead">Stéphane Delaportas est arboriculteur à Samois-sur-Seine depuis 2020. Il cultive des pommes et des poires en agrobiologie, et fabrique sur place ses jus et ses compotes.</p>
      <p>Samois-sur-Seine est un village en bord de Seine, à la lisière de la forêt de Fontainebleau. Les fruits du Verger d'Ulysse poussent donc à quelques kilomètres des blocs où tu grimpes.</p>
    </div>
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
      <h2>Pommes, poires, jus et compotes</h2>
      <p>La gamme est courte, et tout part des mêmes arbres : les pommes et les poires se croquent telles quelles, le reste devient du jus ou de la compote, préparés sur place à Samois. Comme c'est une production fermière, le choix change avec les récoltes. Je te dis ce qui est disponible, et à quel prix, quand tu passes commande.</p>
      <p>L'agrobiologie, c'est une façon de cultiver qui s'appuie sur la vie du sol et les équilibres naturels plutôt que sur la chimie de synthèse. À quelques kilomètres d'une forêt aussi fréquentée et aussi fragile que Bleau, ça nous parle.</p>

      <h2>Un encas qui va bien avec une journée de bloc</h2>
      <p>Il n'y a pas de commerce au pied des blocs : ce que tu manges le midi, tu l'apportes. Un fruit, une compote ou un jus se glissent facilement dans le sac, à côté des chaussons et de la magnésie, et se partagent entre deux essais.</p>
      <p>Une seule consigne, la même que pour le reste : tout ce qui entre en forêt en ressort. Bouteilles, pots et trognons repartent avec toi. Nos autres bons gestes sont sur la page ${a("responsable", "grimper responsable")}.</p>
    </div>
    <div>
      <div class="callout info"><p><strong>Envie de goûter ?</strong> Écris-nous sur <a href="${C.whatsapp}" rel="noopener">WhatsApp</a> ou appelle le <a href="tel:${C.telLien}">${C.telAffiche}</a>.</p></div>
      ${related([["navette", "Navette escalade"], ["mission", "Notre mission"], ["contact", "Contact et réservation"]])}
    </div>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Comment commander</h2>
    <ol>
      <li><strong>Tu réserves ta journée</strong> comme d'habitude : ${a("pilier", "crash pad")}, ${a("navette", "navette")} ou les deux.</li>
      <li><strong>Tu ajoutes un mot dans le message WhatsApp</strong> : « des jus pour quatre », « quelques pommes », « des compotes pour le midi ».</li>
      <li><strong>Je te réponds</strong> avec ce qui est disponible et le prix, puis on cale la remise ensemble, par exemple à la gare avec ton pad ou dans la navette.</li>
    </ol>
    <p>Tu ne grimpes pas ce jour-là ? Tu peux quand même passer commande : envoie un message et on s'organise pour la livraison ou le retrait. Préviens-nous quelques jours avant si tu prévois une quantité pour un groupe.</p>

    <h2>Pourquoi ce partenariat</h2>
    <p>BleauExpress aide les grimpeurs à venir en forêt sans voiture. Le Verger d'Ulysse fait vivre un verger dans un village voisin de cette même forêt. Vendre ses produits, c'est une manière simple de faire profiter le coin des grimpeurs de passage, et de leur faire goûter autre chose qu'un sandwich de gare. Pour en savoir plus sur le projet, lis ${a("mission", "notre mission")}.</p>
  </div>
</section>`
});
