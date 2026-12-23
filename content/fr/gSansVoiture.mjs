export default ({ P, G, a, eur, eurDec, mark, figure, ctas, trainLine, priceTable, related, guideCards, dest }) => {
  const fr = dest("franchard").prix["bois-le-roi"], cn = dest("canon-saint-germain").prix["melun"];
  return {
    title: "Grimper à Fontainebleau sans voiture depuis Paris",
    description: `Train depuis Paris Gare de Lyon, crash pad récupéré en gare dès ${P.min} €, navette jusqu'aux blocs : le guide pour grimper à Bleau sans voiture.`,
    h1: "Grimper à Fontainebleau sans voiture : le guide depuis Paris",
    crumb: "Grimper sans voiture",
    crumbs: [["guides", "Guides"]],
    article: { published: "2026-12-01" },
    body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("black", "G")} Guide · train + crash pad + navette</p>
      <h1>Grimper à Fontainebleau sans voiture : le guide depuis Paris</h1>
      <p class="lead">Bleau sans voiture, c'est possible et même confortable. Tu prends le train à Paris, tu récupères ton crash pad à la gare, et une navette t'emmène au pied des blocs. Voici comment organiser ta journée, étape par étape.</p>
    </div>
    ${figure("sentier-sable-foret-fontainebleau", "Chemin de sable sous les pins dans la forêt de Fontainebleau, menant aux blocs", "", { sizes: "(min-width: 900px) 440px, 100vw", eager: true })}
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Le vrai problème : les derniers kilomètres</h2>
    <p>Depuis Paris, la forêt de Fontainebleau est facile à rejoindre en train. Ce qui coince, ce sont les derniers kilomètres. Les sites de bloc sont dispersés dans la forêt, souvent à plusieurs kilomètres des gares, et un crash pad est encombrant. Le porter sur le dos dans le RER, puis sur une longue distance jusqu'aux rochers, gâche vite la journée.</p>
    <p>C'est pour ça que beaucoup de grimpeurs parisiens pensent qu'il faut une voiture pour grimper à Bleau. En réalité, il suffit de séparer le problème en trois : le train, le matériel et le trajet jusqu'aux blocs.</p>

    <h2>1. Le train depuis Paris Gare de Lyon</h2>
    <p>La ligne R du Transilien part de Paris Gare de Lyon et dessert, sans changement, les trois gares où l'on te remet ton crash pad :</p>
    ${trainLine()}
    <p>Ce sont des durées indicatives : vérifie toujours les horaires du jour sur transilien.com ou dans l'appli SNCF Connect, en cas de travaux ou de perturbation sur la ligne. Melun est aussi desservie par le RER D, ce qui donne une option de plus si la ligne R est perturbée.</p>
    <p>Quelle gare choisir ? Ça dépend surtout de ton budget pour le crash pad et du spot visé. ${a("melun", "Melun")} est la gare la plus proche de Paris et la moins chère pour la location. ${a("boisleroi", "Bois-le-Roi")} est un village en lisière de forêt, à mi-chemin. ${a("avon", "Fontainebleau-Avon")} est la gare de la ville de Fontainebleau, la plus connue des visiteurs.</p>

    <h2>2. Le crash pad : récupéré directement en gare</h2>
    <p>Pas besoin d'acheter un pad ni de le transporter : la ${a("paris", "location de crash pad depuis Paris")} se fait à la descente du train. Avec la ${a("pilier", "location de crash pad à Fontainebleau")}, on se retrouve à la gare choisie, à l'heure qui t'arrange entre 8h et 20h. Le prix est à la journée et dépend de la gare :</p>
    ${priceTable({ links: true, navette: false })}
    <p>La sangle de portage est incluse. En option, une brosse et un topo pour ${eur(P.option)} de plus par jour. Tu viens plusieurs jours ? Un seul retrait et un seul retour, avec un supplément par jour : un week-end revient à ${eur(P.we_melun)} à Melun, ${eur(P.we_bois)} à Bois-le-Roi ou ${eur(P.we_avon)} à Fontainebleau-Avon. Pas de caution en argent : une pièce d'identité suffit au retrait.</p>
    <p>Le stock est petit (${P.pads} crash pads au total), alors réserve à l'avance, surtout pour les week-ends.</p>

    <h2>3. La navette : de la gare au pied des blocs</h2>
    <p>La ${a("navette", "navette escalade")} règle la question des derniers kilomètres. Le trajet est privatisé pour ton groupe, jusqu'à ${P.grimpeurs} grimpeurs avec leurs pads, au départ des trois gares et vers tous les ${a("spots", "spots d'escalade de Fontainebleau")}.</p>
    <p>Le prix est <strong>par groupe</strong>, aller-retour, selon la gare et le secteur : de ${eur(P.navette)} à ${eur(P.navetteMax)}. À plusieurs, ça revient vite peu cher : Franchard depuis Bois-le-Roi coûte ${eur(fr)} pour le groupe, soit ${eurDec(fr / 4)} chacun à 4. Rocher Canon depuis Melun à 4, c'est ${eurDec(cn / 4)} par personne.</p>
    <p>Les départs vers les blocs se font entre 8h et 11h ou entre 14h et 16h, les retours entre 16h30 et 19h30. Avant 8h, compte +${eur(P.hors)} par groupe ; après 19h30, +${eur(P.tard)}.</p>
  </div>
</section>

<section class="band">
  <div class="wrap narrow prose">
    <h2>La journée type, sans voiture</h2>
    <ol>
      <li><strong>La veille ou avant :</strong> tu réserves avec le formulaire du site (gare, nombre de pads, navette, spot). Le prix s'affiche et un message WhatsApp pré-rempli part vers BleauExpress. Je te confirme en général dans l'heure, entre 8h et 20h.</li>
      <li><strong>Le matin :</strong> train à Paris Gare de Lyon, ligne R.</li>
      <li><strong>À la gare :</strong> on se retrouve au point de rendez-vous (sortie arrière à Melun et à Bois-le-Roi, point précisé par message à Fontainebleau-Avon). Tu récupères tes pads.</li>
      <li><strong>Direction les blocs :</strong> la navette vous dépose au pied du secteur choisi.</li>
      <li><strong>Le soir :</strong> retour navette vers la gare, puis train pour Paris. Le retour du pad se cale avec toi par message, je suis arrangeant.</li>
    </ol>
    <p>Il a plu ? On ne grimpe pas sur du grès humide : il est fragile mouillé et les prises cassent. Préviens-moi par message, on décale ou on annule sans frais. L'annulation est gratuite et sans conditions. Pour choisir ton jour, lis ${a("gMeteo", "quand grimper à Bleau")}.</p>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Ce qu'il faut prendre dans ton sac</h2>
    <ul>
      <li>Tes chaussons d'escalade et de la magnésie, à utiliser avec modération.</li>
      <li>Une brosse souple pour nettoyer les prises après ton passage (ou l'option brosse + topo).</li>
      <li>De l'eau et de quoi manger : en forêt, il n'y a pas de commerces au pied des blocs.</li>
      <li>Une couche chaude : à l'ombre des rochers et des arbres, on se refroidit vite entre deux essais.</li>
      <li>Un sac pour remporter tes déchets.</li>
      <li>L'appli Boolder installée, ou bleau.info consulté avant de partir, pour repérer ton circuit.</li>
    </ul>
    <p>Et avant ta première sortie, lis nos règles pour ${a("responsable", "grimper responsable à Bleau")} : rester sur les sentiers, pieds propres sur le rocher, pas de feu, pas de grimpe sur grès mouillé.</p>

    <h2>Combien ça coûte, au total ?</h2>
    <p>Pour un groupe de 4 qui part de Bois-le-Roi vers Franchard avec 2 crash pads : 2 × ${eur(P.bois)} pour les pads, plus ${eur(fr)} pour la navette, soit ${eur(2 * P.bois + fr)} pour le groupe, ${eurDec((2 * P.bois + fr) / 4)} par personne (hors billets de train). Le formulaire de réservation calcule le total exact selon ta gare, ton spot et tes horaires.</p>
    <p>Pour aller plus loin : ${a("gPads", "combien de crash pads prendre")} selon ton groupe, et notre guide pour ${a("gDebuter", "débuter le bloc à Bleau")}.</p>
    ${ctas({ label: "Réserver crash pad + navette", navette: true })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <h2 class="h-small">À lire aussi</h2>
    ${guideCards("gSansVoiture")}
    ${related([["contact", "Contact et réservation"], ["mission", "Qui est BleauExpress ?"], ["pilier", "Location crash pad Fontainebleau"], ["navette", "Navette escalade Fontainebleau"], ["boisleroi", "Location crash pad Bois-le-Roi"], ["melun", "Location crash pad Melun"]])}
  </div>
</section>`
  };
};
