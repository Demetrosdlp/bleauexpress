export default ({ P, a, ext, eur, mark, figure, ctas, related, guideCards, shuttlePriceText, fireNote, versLangue, siFerme, spotFerme, lienFerme }) => ({
  title: "Débuter le bloc à Bleau : secteurs et matériel",
  description: "Première fois à Fontainebleau ? Les circuits de couleur, comment choisir un secteur, le matériel à prévoir et les règles du grès, expliqués simplement.",
  h1: "Débuter le bloc à Bleau : quel secteur choisir et quel matériel",
  crumb: "Débuter le bloc à Bleau",
  crumbs: [["guides", "Guides"]],
  article: { published: "2026-12-01" },
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("black", "G")} Guide · premiers pas à Bleau</p>
      <h1>Débuter le bloc à Bleau : quel secteur choisir et quel matériel</h1>
      <p class="lead">La forêt de Fontainebleau est l'un des meilleurs endroits au monde pour découvrir l'escalade de bloc. Les blocs sont nombreux, souvent bas, et balisés en circuits. Encore faut-il savoir lire ces circuits, choisir un secteur et venir avec le bon matériel.</p>
    </div>
    ${figure("chaussons-escalade-crash-pad", "Chaussons d'escalade posés sur un crash pad au pied d'un bloc, forêt de Fontainebleau", "", { sizes: "(min-width: 900px) 440px, 100vw", eager: true })}
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Le bloc à Bleau, en deux mots</h2>
    <p>Le bloc, c'est de l'escalade sans corde, sur des rochers de quelques mètres de haut. On grimpe un « problème » (un passage), on redescend, on recommence. La sécurité repose sur le crash pad posé au sol et sur la parade des copains, qui guident la chute vers le pad.</p>
    <p>Le grès de Fontainebleau a une particularité : il est très adhérent quand il est sec, et fragile quand il est mouillé. D'où la règle numéro un, à ne jamais oublier : <strong>on ne grimpe pas sur du grès humide</strong>. Après la pluie, on attend que le rocher sèche, sinon les prises cassent et c'est irréversible.</p>

    <h2>Comprendre les circuits de couleur</h2>
    <p>Bleau a inventé un système qui a fait le tour du monde : les circuits. Ce sont des enchaînements de blocs repérés par une couleur et des numéros peints sur le rocher. Le premier circuit balisé a été tracé en 1947 au Bas Cuvier. On suit les numéros dans l'ordre, un bloc après l'autre, comme un parcours.</p>
    <p>La couleur donne une idée de la difficulté. En gros, on va des circuits enfants et faciles (jaune, orange) aux plus durs (rouge, noir, blanc), avec le bleu entre les deux. Le code exact peut varier d'un site à l'autre : vérifie toujours dans ton topo ou dans l'appli.</p>
    <p>Pour une première sortie, l'idéal est de commencer par un circuit facile, de prendre le temps de bien chuter sur le pad, et de ne pas hésiter à sauter des blocs trop durs. Le circuit est un fil conducteur, pas une obligation.</p>

    <h2>Les bons outils pour choisir</h2>
    <ul>
      <li>${ext("https://www.boolder.com/fr", "Boolder")} : l'appli gratuite avec les circuits, les blocs et le GPS. Sur place, elle t'aide à retrouver le départ d'un circuit et à filtrer par niveau.</li>
      <li>${ext("https://bleau.info", "bleau.info")} : la base de données de référence, avec les blocs, les photos et les commentaires des grimpeurs.</li>
      <li>Un topo papier : c'est ce que contient l'option brosse + topo (+${eur(P.option)} par jour), si tu préfères un guide en main.</li>
    </ul>
    <p>D'autres liens utiles sont réunis sur notre page ${a("ressources", "ressources pour grimper à Fontainebleau")}.</p>
  </div>
</section>

<section class="band">
  <div class="wrap narrow prose">
    <h2>Quel secteur choisir pour débuter ?</h2>
    <p>Presque tous les grands secteurs de Bleau ont des circuits faciles. Le choix dépend surtout de l'ambiance que tu cherches et du budget navette pour ton groupe. Quelques repères parmi les secteurs où on emmène souvent des grimpeurs :</p>
    <ul>
      <li><strong>Roche aux Sabots</strong> (Trois Pignons) : des blocs compacts et des circuits accessibles, souvent conseillés pour progresser. ${spotFerme("Roche aux Sabots") ? lienFerme() : `Navette : ${shuttlePriceText("trois-pignons")}`}.</li>
      <li><strong>Apremont</strong> : un grand chaos de blocs près de Barbizon, avec des circuits pour tous les niveaux. Navette : ${shuttlePriceText("cuvier-apremont")}.</li>
      <li><strong>Rocher Canon</strong> : un massif au nord de la forêt, apprécié pour ses circuits variés et son ambiance de pinède. Navette : ${shuttlePriceText("canon-saint-germain")}.</li>
      <li><strong>Bas Cuvier</strong> : le berceau historique du bloc, très fréquenté et au grès parfois patiné. À voir au moins une fois, avec soin. Navette : ${shuttlePriceText("cuvier-apremont")}.</li>
    </ul>
    ${fireNote()}
    <p>Ces repères ne remplacent pas un topo : le niveau d'un circuit se vérifie dans Boolder ou sur bleau.info. Tous ces secteurs, et bien d'autres, sont détaillés sur notre page ${a("spots", "spots d'escalade à Fontainebleau")}, et tous sont accessibles en ${a("navette", "navette escalade")} depuis les trois gares.</p>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Le matériel à prévoir</h2>
    <ul>
      <li><strong>Des chaussons d'escalade.</strong> Ce sont eux qui te permettent de tenir sur les petites prises du grès.</li>
      <li><strong>Un crash pad</strong>, idéalement deux pour un petit groupe. Inutile d'en acheter un pour débuter : la ${a("pilier", "location de crash pad à Fontainebleau")} se fait à la journée, avec retrait en gare, dès ${eur(P.min)}. Pour savoir combien en prendre, lis notre guide ${a("gPads", "combien de crash pads pour grimper à Bleau")}.</li>
      <li><strong>Une brosse souple</strong>, pour nettoyer les prises après ton passage, sans abîmer le grès.</li>
      <li><strong>De la magnésie</strong>, avec modération : on brosse les traces en partant.</li>
      <li><strong>Un petit tapis ou une serviette</strong> pour avoir les pieds propres avant de monter : le sable sous les chaussons use le rocher.</li>
      <li>De l'eau, de quoi manger, une couche chaude et un sac pour tes déchets.</li>
    </ul>

    <h2>Chuter et parer : les bases de la sécurité</h2>
    <p>Au bloc, on tombe souvent, et c'est normal. Place le crash pad sous la zone de chute probable, vérifie qu'il n'y a pas de racine ou de pierre à côté, et déplace-le si le passage part en traversée. Celui qui pare ne rattrape pas le grimpeur : il guide sa chute vers le pad et protège sa tête et son dos. Sur un bloc plus haut, ou si la réception est irrégulière, ajoute un pad.</p>
    <p>Un crash pad réduit le risque mais ne le supprime pas : grimpe à ton niveau et monte progressivement en difficulté.</p>

    <h2>Les règles de la forêt</h2>
    <p>Bleau est une forêt fragile et très fréquentée. Reste sur les sentiers, ne grimpe jamais sur du grès mouillé, n'allume pas de feu, remporte tes déchets et brosse tes traces de magnésie. Tout est résumé sur notre page ${a("responsable", "grimper responsable à Bleau")}.</p>

    <h2>Venir sans voiture</h2>
    <p>Pas de voiture ? Ce n'est pas un problème. Train depuis Paris Gare de Lyon, crash pad récupéré en gare, navette jusqu'au pied des blocs : tout est expliqué dans notre guide pour ${a("gSansVoiture", "grimper à Fontainebleau sans voiture")}.</p>
    ${ctas({ label: "Réserver mon crash pad" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <h2 class="h-small">À lire aussi</h2>
    ${guideCards("gDebuter")}
    ${related([["pilier", "Location crash pad Fontainebleau"], ["spots", "Spots d'escalade"], ["navette", "Navette escalade"], ["faq", "FAQ"]])}
  </div>
</section>`
});
