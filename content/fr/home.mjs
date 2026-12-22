export default ({ P, G, C, url, a, eur, mark, img, figure, priceTable, icon, ctas, trainLine, stationCards, map, bookBtn, waBtn, related, usps, siFerme }) => ({
  title: "Location crash pad & navette escalade Fontainebleau",
  description: `Crash pad remis en gare, navette jusqu'aux blocs, pas de caution en argent, annulation gratuite. Grimpe à Bleau sans voiture, dès ${P.min} €/jour.`,
  schema: ["location", "navette"],
  preload: `<link rel="preload" as="image" type="image/webp" imagesrcset="/assets/img/location-crash-pad-fontainebleau-bloc-gres-480.webp 480w, /assets/img/location-crash-pad-fontainebleau-bloc-gres-800.webp 800w, /assets/img/location-crash-pad-fontainebleau-bloc-gres-1200.webp 1200w" imagesizes="(min-width: 900px) 50vw, 100vw" fetchpriority="high">\n`,
  body: `
<section class="hero" style="padding:0">
  <div class="wrap">
    <figure class="hero-photo grain">
      ${img("location-crash-pad-fontainebleau-bloc-gres", "Crash pad BleauExpress posé au pied d'un bloc de grès dans la forêt de Fontainebleau, entre les pins et les fougères", { eager: true, sizes: "(min-width: 900px) 50vw, 100vw" })}
      <figcaption>Forêt de Fontainebleau</figcaption>
    </figure>
    <div class="hero-txt">
      <p class="kicker">${mark("orange", "1")} Bleau sans voiture · à 30-40 min de Paris · 7j/7</p>
      <h1>Location <em>crash pad</em> & navette escalade à Fontainebleau</h1>
      ${usps()}
      ${trainLine()}
      ${priceTable({ links: true })}
      ${ctas({ label: "Réserver mon crash pad" })}
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h">${mark("blue", "2")}<h2>Comment ça marche</h2></div>
    <div class="steps">
      <div class="step">${icon("pad")}<div><h3>Tu réserves</h3><p>Un message WhatsApp ou un appel : tu choisis ta gare, ta date et le nombre de crash pads. Le stock est petit (${P.pads} pads), alors pense à réserver à l'avance.</p></div></div>
      <div class="step">${icon("train")}<div><h3>Tu descends du train</h3><p>On te remet le crash pad directement en gare, sangle de portage incluse. Les horaires sont flexibles, le matin comme le soir.</p></div></div>
      <div class="step">${icon("boulder")}<div><h3>Tu grimpes</h3><p>La navette t'emmène jusqu'au pied des blocs. Le retour du pad se cale avec toi par message, je suis arrangeant.</p></div></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("red", "3")}<h2>Le crash pad t'attend à la gare</h2></div>
      <p>Grimper à Bleau quand on n'a ni voiture ni crash pad, c'est souvent le casse-tête : porter un pad dans le métro, rater le bus, finir par grimper au mauvais endroit. BleauExpress règle ça simplement. Tu prends le train à Paris Gare de Lyon, tu descends à Melun, Bois-le-Roi ou Fontainebleau-Avon, et ton crash pad est là. Tu pars de la capitale ? Tout est sur la page ${a("paris", "location de crash pad depuis Paris")}.</p>
      <p>La ${a("pilier", "location de crash pad à Fontainebleau")} se fait à la journée, avec retrait en gare. Le prix dépend de la gare parce qu'on vient jusqu'à toi. C'est ${eur(P.melun)} par jour à Melun, au plus près de notre base, ${eur(P.bois)} à Bois-le-Roi et ${eur(P.avon)} à Fontainebleau-Avon. La sangle de portage est toujours incluse. Pour ${eur(P.option)} de plus par jour, tu ajoutes une brosse et un topo : de quoi nettoyer les prises proprement et trouver ton circuit sans tourner en rond.</p>
      <p>Chaque gare a sa page avec l'accès, le tarif et l'organisation de ta journée : ${a("melun", "location de crash pad à Melun")}, ${a("boisleroi", "location de crash pad à Bois-le-Roi")} et ${a("avon", "crash pad à la gare de Fontainebleau-Avon")}.</p>
    </div>
    ${map()}
  </div>
  <div class="wrap">${stationCards()}</div>
</section>

<section class="band-forest">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("black", "4")}<h2>La navette, de la gare au pied des blocs</h2></div>
      <p>La forêt de Fontainebleau est immense et les meilleurs blocs ne sont pas toujours au bout de la rue. Avec la ${a("navette", "navette escalade BleauExpress")}, on vient te chercher à la gare de Melun, de Bois-le-Roi ou de Fontainebleau-Avon, et on te dépose au pied des blocs avec tes crash pads dans le coffre.</p>
      <p>Le trajet est privatisé pour toi et ta bande, jusqu'à ${P.grimpeurs} grimpeurs. L'aller-retour tourne 7j/7, dès ${eur(P.navette)} pour tout le groupe, et on peut prévoir un encas le midi. Comme il n'y a qu'une navette, les créneaux partent vite le week-end : réserve tôt.</p>
      <div class="cta">${bookBtn("Réserver la navette", { navette: true })}<a class="btn btn-ghost" href="${url("navette")}">Horaires & suppléments</a></div>
    </div>
    <ul class="facts">
      <li><span>Tarif (par groupe, A/R)</span><b>dès ${eur(P.navette)}</b></li>
      <li><span>Départs</span><b>8h–11h · 14h–16h</b></li>
      <li><span>Retours</span><b>16h30–19h30</b></li>
      <li><span>Avant 8h / après 19h30</span><b>+${eur(P.hors)} / +${eur(P.tard)} par groupe</b></li>
      <li><span>Groupe</span><b>1 à ${P.grimpeurs} grimpeurs + pads</b></li>
    </ul>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-h">${mark("white", "5")}<h2>Où grimper à Bleau ?</h2></div>
    <div class="two">
      <div class="prose">
        <p>Bas Cuvier, berceau du bloc où le premier circuit balisé est né en 1947. Les gorges d'Apremont et de Franchard, le Rocher Canon, le Rocher Saint-Germain, le Calvaire. Et plus loin, les Trois Pignons avec le 95.2${siFerme("95.2")}, Cul de Chien${siFerme("Cul de Chien")}, la Roche aux Sabots${siFerme("Roche aux Sabots")}, la Canche aux Merciers ou Bois Rond, sans oublier L'Éléphant. Tous les spots ouverts sont accessibles en navette depuis les trois gares.</p>
        <p>Débutant, tu trouveras des circuits faciles et des blocs bas pour apprendre à chuter sur un pad. Confirmé, tu as de quoi remplir des années de week-ends. On te conseille l'appli Boolder et le site bleau.info pour choisir ton circuit, et notre page ${a("spots", "spots d'escalade à Fontainebleau")} pour une première idée. Pour choisir le bon jour, lis ${a("gMeteo", "quand grimper à Bleau")} et vérifie les ${a("fermetures", "secteurs fermés")}.</p>
        <p>Bleau est une forêt fragile. Avant ta première session, prends deux minutes pour lire nos conseils pour ${a("responsable", "grimper responsable à Bleau")} : pas de grimpe sur grès humide, un pad porté et jamais traîné, peu de magnésie, et on repart avec ses déchets.</p>
      </div>
      <div class="cards" style="grid-template-columns:1fr 1fr;margin-top:0">
        ${figure("chaos-de-blocs-fontainebleau", "Chaos de blocs de grès sous les pins dans la forêt de Fontainebleau", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
        ${figure("grimpeur-devers-gres-fontainebleau", "Grimpeur de dos dans un dévers de grès à Bleau, crash pad au sol", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
      </div>
    </div>
  </div>
</section>

<section>
  <div class="wrap narrow avis">
    <div class="sec-h">${mark("orange", "★")}<h2>Les avis des grimpeurs</h2></div>
    <p class="rating"><span class="stars" aria-hidden="true">★★★★★</span> <strong>5/5 sur Google</strong></p>
    <p>Tu as loué un crash pad ou pris la navette ? Ton avis aide d'autres grimpeurs à trouver BleauExpress, et ça me fait toujours plaisir.</p>
    <p><a class="btn btn-ghost" href="${C.avisGoogle}" rel="noopener" target="_blank">★ Laisser un avis Google</a></p>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("orange", "6")}<h2>Un grimpeur, pas une plateforme</h2></div>
      <p>Je suis grimpeur et j'habite près de la gare de Melun. Venir à Bleau sans voiture ni crash pad, je connais. C'est pour ça que j'ai lancé BleauExpress : rendre la forêt accessible aux débutants, aux confirmés et aux grimpeurs de passage, en train, dans le respect de la forêt et de l'esprit bleausard. ${a("mission", "Lire notre mission")}.</p>
      <p>BleauExpress est aussi relais de vente du ${a("verger", "Verger d'Ulysse")}, un arboriculteur de Samois-sur-Seine : pommes, poires, jus et compotes en agrobiologie, à emporter en navette ou sur commande.</p>
      <p>Une question sur les tarifs, le retrait ou la météo ? La ${a("faq", "FAQ location crash pad et navette")} répond à l'essentiel. Sinon, écris-nous sur WhatsApp, on répond 7j/7 de 8h à 20h.</p>
    </div>
    <div>
      ${ctas({ label: "Réserver" })}
    </div>
  </div>
</section>`
});
