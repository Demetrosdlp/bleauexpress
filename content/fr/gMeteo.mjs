export default ({ P, a, ext, eur, mark, figure, ctas, related, guideCards }) => ({
  title: "Quand grimper à Bleau : météo, saisons, grès sec",
  description: "Automne, hiver, printemps ou été : quand grimper à Fontainebleau, comment savoir si le grès est sec et pourquoi on ne grimpe jamais sur un bloc mouillé.",
  h1: "Quand grimper à Bleau : météo, saisons, grès sec",
  crumb: "Quand grimper à Bleau",
  crumbs: [["guides", "Guides"]],
  article: { published: "2026-12-22" },
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("black", "G")} Guide · météo et saisons</p>
      <h1>Quand grimper à Bleau : météo, saisons, grès sec</h1>
      <p class="lead">On grimpe à Fontainebleau toute l'année, à une condition : que le rocher soit sec. Le printemps et l'automne sont les saisons les plus sûres, l'hiver réserve de très belles journées, et l'été se joue tôt le matin ou à l'ombre.</p>
    </div>
    ${figure("foret-de-fontainebleau-rochers", "Rochers de grès secs au bord d'un chemin de sable en forêt de Fontainebleau", "", { sizes: "(min-width: 900px) 440px, 100vw", eager: true })}
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>La règle numéro un : jamais sur du grès mouillé</h2>
    <p>Le grès de Bleau est une roche poreuse : il boit l'eau. Mouillé, il perd une partie de sa solidité, et une prise peut casser sous un simple appui. Un bloc abîmé l'est pour toujours, pour toi comme pour tous ceux qui viendront après.</p>
    <div class="callout warn"><p><strong>Dans le doute, on ne grimpe pas.</strong> Un rocher sec en surface peut encore être humide à l'intérieur. Attendre coûte une journée, une prise cassée ne se répare pas.</p></div>

    <h2>Combien de temps faut-il attendre après la pluie ?</h2>
    <p>Il n'y a pas de délai unique. Tout dépend de la quantité de pluie, du vent, du soleil, de la température et de l'endroit. Quelques repères :</p>
    <ul>
      <li><strong>Sèchent plus vite :</strong> les blocs dégagés, exposés au soleil et au vent.</li>
      <li><strong>Sèchent lentement :</strong> les blocs sous les arbres, au fond d'un creux, orientés au nord ou couverts de mousse.</li>
      <li><strong>En hiver,</strong> l'air froid et humide ralentit tout : le rocher peut rester mouillé des jours, même sans nouvelle pluie.</li>
      <li><strong>Un surplomb à l'abri</strong> n'est pas forcément sec : l'eau peut remonter ou suinter dans la roche.</li>
    </ul>

    <h2>Comment vérifier que le grès est sec</h2>
    <ol>
      <li><strong>Regarde la couleur.</strong> Un grès humide est plus foncé qu'un grès sec.</li>
      <li><strong>Touche plusieurs prises,</strong> y compris au fond des trous et sous les arêtes. Si c'est frais et moite, on attend.</li>
      <li><strong>Regarde le sol.</strong> Si le sable est trempé au pied du bloc, sois méfiant.</li>
      <li><strong>Change de bloc ou de secteur</strong> si celui que tu visais est encore humide, ou reporte la séance.</li>
    </ol>
  </div>
</section>

<section class="band">
  <div class="wrap narrow prose">
    <h2>Bleau, saison par saison</h2>
    <h3>Automne</h3>
    <p>Une grande saison : l'air se rafraîchit et l'adhérence devient excellente. Les jours raccourcissent, alors pars tôt. Avec les premières longues pluies, le séchage devient plus lent sous les arbres.</p>
    <h3>Hiver</h3>
    <p>Par temps froid, sec et ensoleillé, le grès colle comme jamais. Mais ces journées se méritent : la nuit tombe tôt et le rocher sèche mal. Vise les blocs au soleil, prends une doudoune et une boisson chaude.</p>
    <h3>Printemps</h3>
    <p>L'autre belle saison : températures douces et journées qui s'allongent. C'est aussi une période très demandée le week-end, donc pense à réserver ton pad à l'avance.</p>
    <h3>Été</h3>
    <p>Avec la chaleur, les mains transpirent et l'adhérence baisse. Grimpe tôt le matin ou en fin de journée, choisis des secteurs ombragés et prends beaucoup d'eau. Surveille les orages. En période sèche, l'accès à la forêt peut être limité ou interdit à cause du risque incendie : regarde notre page ${a("fermetures", "fermetures et risque incendie")} avant de partir.</p>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Où regarder avant de partir</h2>
    <ul>
      <li>${ext("https://meteofrance.com/previsions-meteo-france/fontainebleau/77300", "Météo-France, prévisions pour Fontainebleau")} : regarde la pluie du jour, mais aussi celle des jours précédents.</li>
      <li>${ext("https://bleau.info", "bleau.info")} : la base des secteurs et des blocs, pour repérer un site dégagé ou ombragé, et savoir s'il est fermé.</li>
    </ul>
    <p>On ne publie pas de prévisions nous-mêmes : la météo change trop vite, et seule une source à jour fait foi.</p>

    <h2>Et si la météo tourne après ta réservation ?</h2>
    <p>Pas de stress. Avec BleauExpress, en cas de pluie ou de grès humide, on décale ou on annule sans frais, pour la ${a("pilier", "location de crash pad")} comme pour la ${a("navette", "navette")}. Un message suffit. Tu peux donc réserver ton week-end à l'avance (dès ${eur(P.min)}/jour) et décider la veille.</p>
    <p>Pour le reste des bons gestes, lis nos règles pour ${a("responsable", "grimper responsable à Bleau")}.</p>
    ${ctas({ label: "Réserver mon crash pad" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <h2 class="h-small">À lire aussi</h2>
    ${guideCards("gMeteo")}
    ${related([["fermetures", "Fermetures et risque incendie"], ["responsable", "Grimper responsable"], ["spots", "Spots d'escalade"], ["faq", "FAQ"]])}
  </div>
</section>`
});
