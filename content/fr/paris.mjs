export default ({ P, G, a, eur, mark, figure, icon, ctas, trainLine, priceTable, stationCards, related, fireNote }) => ({
  title: "Location crash pad Paris pour Bleau : récupère-le en gare",
  description: `Tu habites Paris ? Pas besoin de porter un crash pad dans le métro : ligne R depuis Gare de Lyon, pad remis à la descente du train dès ${P.min} €/jour.`,
  h1: "Location de crash pad depuis Paris",
  crumb: "Depuis Paris",
  crumbs: [["pilier", "Location crash pad Fontainebleau"]],
  schema: ["location"],
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${mark("orange", "1")} Paris → Bleau · les mains libres</p>
      <h1>Location de <em>crash pad</em> depuis Paris : récupère-le à la descente du train</h1>
      <p class="lead">Tu habites Paris et tu veux grimper à Bleau ? Pas la peine de porter un matelas dans le métro. Tu prends la ligne R à Paris Gare de Lyon, et on te remet ton crash pad à la gare d'arrivée, dès ${eur(P.min)} la journée.</p>
      ${trainLine()}
      ${ctas({ label: "Réserver mon crash pad" })}
    </div>
    <div>${priceTable({ links: true })}</div>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("blue", "2")}<h2>Pourquoi ne pas louer ton pad à Paris même ?</h2></div>
      <p>Un crash pad plié, c'est un gros matelas : large, haut et peu pratique dès qu'il y a du monde. Le louer à Paris, c'est aller le chercher, le porter dans le métro, le caser dans le train, puis refaire tout le trajet le soir, fatigué. Et recommencer pour le rendre.</p>
      <p>Avec BleauExpress, le pad ne passe jamais par Paris. <strong>On ne livre pas dans la capitale : on t'attend à la gare d'arrivée</strong>, à Melun, Bois-le-Roi ou Fontainebleau-Avon. Tu voyages avec ton sac et tes chaussons, c'est tout.</p>
      <p>Tu hésites encore ? Notre ${a("gComparatif", "comparatif entre location à Paris et retrait en gare")} passe en revue les critères qui comptent : transport, prix, caution, horaires.</p>
    </div>
    ${figure("crash-pad-bloc-gres-foret", "Crash pad posé au pied d'un bloc de grès en forêt de Fontainebleau, loin du métro parisien", "Sangle de portage incluse", { sizes: "(min-width: 900px) 440px, 100vw" })}
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-h">${mark("red", "3")}<h2>De ton appart aux blocs, en 4 étapes</h2></div>
    <div class="steps">
      <div class="step">${icon("cal")}<div><h3>1. Tu réserves</h3><p>Date, gare, nombre de pads : le formulaire calcule le prix et prépare ton message WhatsApp. Tu peux aussi appeler.</p></div></div>
      <div class="step">${icon("train")}<div><h3>2. Tu prends la ligne R</h3><p>Paris Gare de Lyon, sans changement : ≈ ${P.min_melun} min jusqu'à Melun, ≈ ${P.min_bois} min jusqu'à Bois-le-Roi, ≈ ${P.min_avon} min jusqu'à Fontainebleau-Avon.</p></div></div>
      <div class="step">${icon("pad")}<div><h3>3. On te remet le pad</h3><p>Sur présentation d'une pièce d'identité, sans caution en argent. L'heure se cale avec toi, entre 8h et 20h.</p></div></div>
    </div>
    <div class="steps" style="margin-top:14px">
      <div class="step">${icon("van")}<div><h3>4. Direction les blocs</h3><p>La ${a("navette", "navette escalade")} emmène ton groupe (jusqu'à ${P.grimpeurs} grimpeurs) avec les pads, dès ${eur(P.navette)} l'aller-retour pour tout le monde.</p></div></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Quelle gare choisir quand on vient de Paris ?</h2>
    <ul>
      <li><strong>Le budget d'abord :</strong> ${a("melun", "Melun")}, ${eur(P.melun)}/jour. C'est aussi la gare la plus rapide depuis Paris, desservie en plus par le RER D.</li>
      <li><strong>Le juste milieu :</strong> ${a("boisleroi", "Bois-le-Roi")}, ${eur(P.bois)}/jour, un village en lisière de forêt.</li>
      <li><strong>La gare de Fontainebleau :</strong> ${a("avon", "Fontainebleau-Avon")}, ${eur(P.avon)}/jour, pratique si tu dors en ville ou si tu prolonges par une visite.</li>
    </ul>
    <p>La navette part des trois gares. Pour un week-end, le pad reste avec toi : ${eur(P.we_melun)} à Melun, ${eur(P.we_bois)} à Bois-le-Roi ou ${eur(P.we_avon)} à Fontainebleau-Avon pour deux jours, avec un seul retrait et un seul retour.</p>
    ${fireNote()}

    <h2>Une envie de dernière minute ?</h2>
    <p>Regarde d'abord la météo : sur du grès mouillé, on ne grimpe pas. Notre guide ${a("gMeteo", "quand grimper à Bleau")} t'aide à choisir le bon jour. Ensuite, écris-nous : le stock est petit (${P.pads} pads), alors plus tu préviens tôt, mieux c'est. Et si le temps tourne, l'annulation est gratuite, par simple message.</p>
    <p>Pour l'organisation complète de la journée, lis le guide ${a("gSansVoiture", "grimper à Fontainebleau sans voiture")}.</p>
    ${ctas({ label: "Réserver mon crash pad" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <h2 class="h-small">Les trois gares de retrait</h2>
    ${stationCards()}
    ${related([["contact", "Contact et réservation"], ["mission", "Qui est BleauExpress ?"], ["pilier", "Location crash pad Fontainebleau"], ["navette", "Navette escalade"], ["gComparatif", "Louer à Paris ou en gare ?"], ["gPads", "Combien de crash pads prendre ?"], ["faq", "FAQ"]])}
  </div>
</section>`
});
