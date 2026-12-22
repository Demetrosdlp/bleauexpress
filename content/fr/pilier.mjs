export default ({ P, G, url, a, eur, mark, figure, priceTable, icon, ctas, trainLine, stationCards, map, todo, related, usps }) => ({
  title: `Location crash pad Fontainebleau dès ${P.min} € | BleauExpress`,
  description: `Location de crash pad à Fontainebleau dès ${P.min} €/jour : retrait en gare, navette jusqu'aux blocs, pas de caution en argent, annulation gratuite.`,
  h1: "Location de crash pad à Fontainebleau",
  crumb: "Location crash pad Fontainebleau",
  schema: ["location"],
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${mark("orange", "1")} Crashpad à la journée · retrait en gare · 7j/7</p>
      <h1>Location de <em>crash pad</em> à Fontainebleau : retrait en gare, dès ${eur(P.min)}/jour</h1>
      ${usps()}
      <p class="lead">Tu viens grimper à Bleau en train ? Loue ton crash pad à la journée et récupère-le directement à la gare de Melun, de Bois-le-Roi ou de Fontainebleau-Avon. Sans voiture, sans galère, avec la sangle de portage incluse.</p>
      ${trainLine()}
      ${ctas({ label: "Réserver mon crash pad" })}
    </div>
    <div>${priceTable({ links: true })}</div>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("blue", "2")}<h2>Les tarifs, gare par gare</h2></div>
      <p>La location de crash pad BleauExpress se fait <strong>à la journée</strong>, ou sur plusieurs jours d'affilée. Le prix change selon la gare de retrait, pour une raison simple : on vient jusqu'à toi, et plus la gare est loin de notre base, plus le déplacement coûte.</p>
      <ul>
        <li><strong>Gare de Melun : ${eur(P.melun)}/jour.</strong> Le tarif le plus bas, au plus près de chez nous. ${a("melun", "Tout sur la location de crash pad à Melun")}.</li>
        <li><strong>Gare de Bois-le-Roi : ${eur(P.bois)}/jour.</strong> Le village au bord de la forêt, à mi-chemin sur la ligne R. ${a("boisleroi", "Louer un crash pad à Bois-le-Roi")}.</li>
        <li><strong>Gare de Fontainebleau-Avon : ${eur(P.avon)}/jour.</strong> La gare de Fontainebleau, la plus connue des visiteurs. ${a("avon", "Crash pad à la gare de Fontainebleau-Avon")}.</li>
      </ul>
      <p><strong>Toujours inclus :</strong> la sangle de portage, pour porter ton pad sur le dos jusqu'aux blocs sans jamais le traîner.<br>
      <strong>En option, +${eur(P.option)}/jour :</strong> une brosse et un topo. La brosse sert à nettoyer les prises en douceur, et le topo te guide vers ton circuit.</p>
      <p><strong>Plusieurs jours ?</strong> Un seul retrait et un seul retour : le premier jour au prix de la gare, puis +${eur(P.supp_melun)} par jour supplémentaire à Melun, +${eur(P.supp_bois)} à Bois-le-Roi et +${eur(P.supp_avon)} à Fontainebleau-Avon. Un week-end revient à ${eur(P.we_melun)}, ${eur(P.we_bois)} ou ${eur(P.we_avon)}.</p>
      <p><strong>Caution :</strong> pas de caution en argent, juste une pièce d'identité à présenter au retrait.</p>
    </div>
    <div>
      ${figure("crash-pad-pied-de-bloc-bleau", "Crash pad de location déplié au pied d'un bloc de grès, forêt de Fontainebleau", "Sangle de portage incluse", { cls: "tall", sizes: "(min-width: 900px) 440px, 100vw" })}
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-h">${mark("red", "3")}<h2>Comment se passe une location</h2></div>
    <div class="steps">
      <div class="step">${icon("pad")}<div><h3>1. Tu réserves</h3><p>Par WhatsApp ou par téléphone, au ${"06 83 57 74 33"}. Indique la date, la gare et le nombre de pads. Le formulaire du site calcule le prix et prépare ton message.</p></div></div>
      <div class="step">${icon("train")}<div><h3>2. Retrait en gare</h3><p>On se retrouve à la gare choisie, à l'heure qui t'arrange, tôt le matin ou plus tard. On s'organise ensemble pour l'horaire.</p></div></div>
      <div class="step">${icon("clock")}<div><h3>3. Retour du pad</h3><p>Le retour du pad se cale avec toi par message, je suis arrangeant. Annulation gratuite et sans conditions : il suffit de me prévenir par message. En cas de pluie, on décale ou on annule sans frais.</p></div></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("black", "4")}<h2>Pourquoi louer plutôt qu'acheter ?</h2></div>
      <p>Un crash pad, c'est encombrant, lourd et cher. Si tu habites Paris et que tu viens à Bleau quelques fois par an, le stocker dans ton appart et le trimballer dans le RER n'a pas beaucoup de sens. La location de crashpad à Fontainebleau te permet de grimper en sécurité sans t'encombrer : tu arrives les mains libres et tu repars les mains libres. Le détail est sur la page ${a("paris", "location de crash pad depuis Paris")}, et notre ${a("gComparatif", "comparatif des façons de louer un pad")} t'aide à choisir.</p>
      <p>C'est aussi la solution pour les grimpeurs de passage et les touristes. Tu découvres le bloc à Bleau pendant un séjour à Paris ? Tu n'as pas à acheter un pad que tu ne pourras pas ramener dans l'avion.</p>
      <h2>Combien de pads prendre ?</h2>
      <p>Au bloc, plus il y a de pads au sol, mieux la zone de réception est couverte. Pour 2 ou 3 grimpeurs, deux pads, c'est confortable pour couvrir la chute et parer à tour de rôle. Sur les blocs hauts ou avec des réceptions cabossées, prends-en un de plus. Comme on a un petit stock de ${P.pads} crash pads au total, <strong>pense à réserver à l'avance</strong>, surtout pour les week-ends et les vacances.</p>
      <h2>Et si je n'ai pas de voiture pour aller aux blocs ?</h2>
      <p>Certaines gares sont proches de la forêt, d'autres moins, et les plus beaux spots peuvent être à plusieurs kilomètres. Ajoute la ${a("navette", "navette escalade")} à ta location : on te dépose au pied des blocs avec tes pads, jusqu'à ${P.grimpeurs} grimpeurs, dès ${eur(P.navette)}. La navette dessert tous les ${a("spots", "spots d'escalade de Fontainebleau")} depuis les trois gares.</p>
      <h2>Avant de partir</h2>
      <p>Regarde la météo. Le grès de Fontainebleau est fragile quand il est mouillé : après la pluie, on attend qu'il sèche, sinon les prises cassent. Pas de grimpe sur grès humide, c'est la règle numéro un. Lis aussi nos conseils pour ${a("responsable", "grimper responsable à Bleau")}, et passe par la ${a("faq", "FAQ")} si tu as un doute.</p>
    </div>
    <div>
      ${map()}
      ${figure("location-crashpad-bleau-sentier", "Crash pad posé sur le sable d'un sentier de la forêt de Fontainebleau, à côté d'un bloc", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h">${mark("orange", "5")}<h2>Choisis ta gare</h2></div>
    ${stationCards()}
    ${ctas({ label: "Réserver mon crash pad" })}
    ${related([["navette", "Navette escalade Fontainebleau"], ["spots", "Spots d'escalade"], ["faq", "FAQ location crash pad"], ["responsable", "Grimper responsable"], ["contact", "Contact"], ["gPads", "Combien de crash pads prendre ?"], ["gSansVoiture", "Grimper à Fontainebleau sans voiture"]])}
  </div>
</section>`
});
