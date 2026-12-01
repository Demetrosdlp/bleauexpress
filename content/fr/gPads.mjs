export default ({ P, G, T, a, eur, eurDec, mark, figure, ctas, related, guideCards, dest }) => {
  const st = T.location.ordreGares;
  const row = (n) => `<tr><td>${n} pad${n > 1 ? "s" : ""}</td>${st.map((k) => `<td>${eur(n * G[k].prix)}</td>`).join("")}<td>${st.map((k) => eur(n * (G[k].prix + G[k].jourSupplementaire))).join(" / ")}</td></tr>`;
  const ap = dest("cuvier-apremont").prix["melun"];
  return {
    title: "Combien de crash pads pour grimper à Bleau ?",
    description: `1, 2 ou 3 crash pads ? Le bon nombre selon ton groupe et la hauteur des blocs à Fontainebleau, comment les placer, et le budget dès ${P.min} € par jour.`,
    h1: "Combien de crash pads pour grimper à Bleau ?",
    crumb: "Combien de crash pads ?",
    crumbs: [["guides", "Guides"]],
    article: { published: "2026-12-01" },
    body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("black", "G")} Guide · sécurité et budget</p>
      <h1>Combien de crash pads pour grimper à Bleau ?</h1>
      <p class="lead">C'est une question que beaucoup de grimpeurs se posent avant de réserver. La réponse courte : <strong>deux crash pads pour 2 ou 3 grimpeurs</strong>, un troisième pour les blocs hauts ou les réceptions irrégulières. Voici le détail, pour choisir selon ton groupe et ton programme.</p>
    </div>
    ${figure("crash-pad-pied-de-bloc-bleau", "Crash pad déplié au pied d'un bloc de grès, forêt de Fontainebleau", "", { sizes: "(min-width: 900px) 440px, 100vw", eager: true })}
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>À quoi sert un crash pad</h2>
    <p>Au bloc, on grimpe sans corde, à quelques mètres du sol. Le crash pad est un gros matelas pliable qu'on pose au pied du rocher pour amortir les chutes. Plus la zone de réception est couverte, plus la chute est sûre : un seul pad laisse vite des bords durs, des racines ou des pierres à portée de cheville.</p>
    <p>Le pad ne fait pas tout. La parade compte autant : un copain guide ta chute vers le matelas et protège ta tête et ton dos. Les deux vont ensemble.</p>

    <h2>Le bon nombre, selon ton groupe</h2>
    <ul>
      <li><strong>Seul :</strong> un pad, c'est le minimum, mais sans pareur tu dois rester sur des blocs bas et des réceptions propres. Un deuxième pad te laisse plus de marge.</li>
      <li><strong>À 2 ou 3 :</strong> deux pads, c'est confortable. On couvre bien la zone de chute et on pare à tour de rôle.</li>
      <li><strong>À 4 :</strong> deux pads suffisent sur la plupart des blocs ; prends-en un troisième si vous visez des blocs plus hauts.</li>
      <li><strong>Blocs hauts ou réceptions cabossées :</strong> ajoute un pad, quelle que soit la taille du groupe.</li>
    </ul>
    <p>On loue jusqu'à ${P.pads} crash pads au total. C'est un petit stock : pense à réserver à l'avance, surtout pour les week-ends.</p>

    <h2>Bien placer ses pads</h2>
    <ol>
      <li><strong>Repère la chute probable</strong> avant de grimper : où vas-tu tomber si le mouvement clé ne passe pas ?</li>
      <li><strong>Colle les pads</strong> les uns aux autres, sans espace entre eux : c'est dans les trous que les chevilles se tordent.</li>
      <li><strong>Vérifie le sol</strong> : racines, pierres, pente. Le pad doit être stable et à plat.</li>
      <li><strong>Déplace-les en cours de route</strong> si le passage part en traversée : le pareur suit le grimpeur.</li>
      <li><strong>Pieds propres</strong> : essuie tes chaussons avant de monter, le sable use le grès.</li>
    </ol>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Les erreurs les plus fréquentes</h2>
    <ul>
      <li><strong>Un seul pad pour tout le groupe.</strong> Ça marche sur un bloc bas à la réception propre, rarement ailleurs. Dès que le passage part en traversée ou que le rocher est plus haut, un pad seul laisse trop de zones dures.</li>
      <li><strong>Des pads mal joints.</strong> Deux pads posés côte à côte avec un espace entre eux, c'est presque pire qu'un seul : le pied tombe dans le trou. Colle-les bord à bord.</li>
      <li><strong>Un pad posé en pente ou sur une racine.</strong> Il glisse ou bascule à la réception. Prends dix secondes pour trouver un sol plat, quitte à décaler légèrement le pad.</li>
      <li><strong>Oublier de déplacer le pad.</strong> Sur une traversée, la chute ne se fait pas au départ. Le pareur suit le grimpeur et glisse le pad au bon endroit.</li>
      <li><strong>Compter sur le pad sans pareur.</strong> Le pad amortit, mais il ne dirige pas la chute. Sur les blocs un peu hauts, un copain qui pare fait toute la différence.</li>
      <li><strong>Grimper sur du grès humide parce qu'on a les pads.</strong> Le nombre de pads ne change rien à la règle : mouillé, le grès casse. On attend qu'il sèche.</li>
    </ul>

    <h2>Louer ou acheter ses crash pads ?</h2>
    <p>Un crash pad, c'est encombrant, lourd et cher. Si tu viens à Bleau quelques fois par an depuis Paris, le stocker dans un appartement et le porter dans les transports n'a pas beaucoup de sens, surtout s'il en faut deux ou trois pour le groupe. La location te permet d'avoir le bon nombre de pads le jour J, sans t'encombrer le reste de l'année : tu arrives les mains libres et tu repars les mains libres.</p>
    <p>C'est aussi la solution pour les grimpeurs de passage : tu découvres le bloc à Bleau pendant un séjour à Paris, tu n'as pas à acheter un pad que tu ne pourras pas ramener dans l'avion.</p>
  </div>
</section>

<section class="band">
  <div class="wrap narrow prose">
    <h2>Le budget, gare par gare</h2>
    <p>La ${a("pilier", "location de crash pad à Fontainebleau")} se fait à la journée, avec retrait en gare. Le prix dépend de la gare, car on vient jusqu'à toi :</p>
    <div class="topo-scroll"><table class="data">
      <thead><tr><th>Nombre</th>${st.map((k) => `<th>${G[k].nom}</th>`).join("")}<th>Week-end (2 jours)</th></tr></thead>
      <tbody>${row(1)}${row(2)}${row(3)}</tbody>
    </table></div>
    <p>Sur plusieurs jours, il n'y a qu'un retrait et un retour : chaque jour en plus coûte +${eur(P.supp_melun)} par pad à Melun, +${eur(P.supp_bois)} à Bois-le-Roi et +${eur(P.supp_avon)} à Fontainebleau-Avon. L'option brosse + topo coûte ${eur(P.option)} par jour et par réservation, pas par pad.</p>
    <p>Pour comparer les gares : ${a("melun", "location de crash pad à Melun")} (le prix le plus bas), ${a("boisleroi", "location de crash pad à Bois-le-Roi")} (en lisière de forêt) et ${a("avon", "crash pad à la gare de Fontainebleau-Avon")}.</p>

    <h2>Et pour aller jusqu'aux blocs ?</h2>
    <p>Deux ou trois pads, plus les sacs, c'est lourd à porter sur des kilomètres. La ${a("navette", "navette escalade")} transporte ton groupe (jusqu'à ${P.grimpeurs} grimpeurs) et vos pads de la gare au pied des blocs. Le prix est par groupe, aller-retour : par exemple ${eur(ap)} pour Cuvier / Apremont depuis Melun.</p>
    <p>Exemple complet : 4 grimpeurs, 2 pads retirés à Melun et la navette vers Apremont, soit 2 × ${eur(P.melun)} + ${eur(ap)} = ${eur(2 * P.melun + ap)} pour le groupe, ${eurDec((2 * P.melun + ap) / 4)} par personne. Le formulaire de réservation calcule ton total exact.</p>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>En résumé</h2>
    <ul>
      <li>2 grimpeurs ou 3 : <strong>2 pads</strong>.</li>
      <li>Blocs hauts, réceptions irrégulières : <strong>+1 pad</strong>.</li>
      <li>Toujours : pads collés, sol vérifié, un pareur, et jamais de grimpe sur grès humide.</li>
    </ul>
    <p>Tu débutes ? Lis aussi notre guide pour ${a("gDebuter", "débuter le bloc à Bleau")}, et nos règles pour ${a("responsable", "grimper responsable")}.</p>
    ${ctas({ label: "Réserver mes crash pads" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <h2 class="h-small">À lire aussi</h2>
    ${guideCards("gPads")}
    ${related([["pilier", "Location crash pad Fontainebleau"], ["navette", "Navette escalade"], ["faq", "FAQ"], ["spots", "Spots d'escalade"]])}
  </div>
</section>`
  };
};
