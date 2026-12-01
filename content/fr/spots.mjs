export default ({ P, a, ext, eur, mark, figure, placeholder, ctas, map, todo, related, dest, shuttleFrom, bookAttrs }) => {
  const spots = [
    ["Rocher Canon", "Au nord de la forêt, un massif apprécié pour ses circuits variés et son ambiance de pinède.", "canon-saint-germain"],
    ["Rocher Saint-Germain", "Un massif proche de la ville de Fontainebleau, pratique pour une session courte ou une demi-journée.", "canon-saint-germain"],
    ["Apremont", "Les gorges d'Apremont, près de Barbizon : un grand chaos de blocs, des circuits pour tous les niveaux et des points de vue sur la forêt.", "cuvier-apremont"],
    ["Gorges de Franchard", "Un site historique à l'ouest de Fontainebleau, avec plusieurs secteurs (Isatis, Cuisinière…) et de longs circuits sur un grès souvent très travaillé.", "franchard"],
    ["Rocher des Demoiselles", "Un site de bloc de la forêt, dans le même secteur navette que Drei Zinnen. À découvrir avec Boolder ou bleau.info.", "demoiselles-drei-zinnen"],
    ["Drei Zinnen", "Un secteur au nom de massif alpin, à découvrir avec Boolder ou bleau.info.", "demoiselles-drei-zinnen"],
    ["Bois Rond", "Au nord des Trois Pignons, un secteur ombragé et apprécié par temps chaud.", "bois-rond"],
    ["Canche aux Merciers", "Au nord des Trois Pignons, un secteur calme et boisé, idéal pour enchaîner les circuits.", "canche-aux-merciers"],
    ["Rocher de la Reine", "Un site de bloc de la forêt, à découvrir avec Boolder ou bleau.info.", "rocher-de-la-reine"],
    ["91.1", "Aux Trois Pignons, un secteur connu pour la variété de ses circuits.", "trois-pignons"],
    ["95.2", "Aux Trois Pignons, un secteur réputé pour ses circuits et son sable fin au pied des blocs.", "trois-pignons"],
    ["Cul de Chien", "Aux Trois Pignons, une grande étendue de sable blanc entourée de blocs. Une ambiance unique à Bleau.", "trois-pignons"],
    ["Roche aux Sabots", "Aux Trois Pignons, des blocs compacts et des circuits accessibles, souvent conseillés pour progresser.", "trois-pignons"],
    ["Beauvais", "Un site de bloc plus éloigné, à découvrir avec Boolder ou bleau.info.", "beauvais"],
    ["Dame Jouanne", "Près de Larchant, au sud de la forêt, un massif connu pour ses blocs parmi les plus hauts de Bleau.", "dame-jouanne-elephant"],
    ["L'Éléphant", "Près de Larchant, au sud de la forêt, ce bloc à la forme d'éléphant est l'un des plus photographiés de Bleau.", "dame-jouanne-elephant"],
    ["Rocher Gréau", "Un site plus éloigné, dans le même secteur navette que Petit Bois. À découvrir avec Boolder ou bleau.info.", "greau-petit-bois"],
    ["Petit Bois", "Dans le même secteur navette que Rocher Gréau. À découvrir avec Boolder ou bleau.info.", "greau-petit-bois"],
    ["Calvaire", "Sur les hauteurs de Fontainebleau, un site de bloc tout près de la ville.", "calvaire"]
  ];
  const SC = { 1: "black", 2: "black", 3: "black", 4: "black" };
  return {
    title: "Spots d'escalade à Fontainebleau : où grimper à Bleau ?",
    description: "Bas Cuvier, Apremont, Franchard, Rocher Canon, 95.2, Éléphant… Les meilleurs spots de bloc de Fontainebleau accessibles en navette depuis la gare.",
    h1: "Les spots d'escalade de Fontainebleau",
    crumb: "Spots d'escalade Fontainebleau",
    body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${mark("white", "5")} Bloc · grès · forêt</p>
      <h1>Les spots d'escalade de Fontainebleau</h1>
      <p class="lead">La forêt de Fontainebleau compte des centaines de sites de bloc. Voici ceux où on t'emmène, classés par secteur de navette (le prix dépend du secteur : voir la ${a("navette", "grille de la navette")}). Ils sont <strong>tous accessibles en navette depuis les 3 gares</strong> : Melun, Bois-le-Roi et Fontainebleau-Avon.</p>
      ${ctas({ label: "Réserver navette + crash pad", navette: true })}
    </div>
    ${map()}
  </div>
</section>

<section class="band" id="bas-cuvier">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("orange", "1")}<h2>Bas Cuvier, le berceau du bloc</h2></div>
      <p>Si Bleau est la capitale mondiale du bloc, le Bas Cuvier en est le cœur historique. C'est ici qu'est né, en <strong>1947</strong>, le <strong>premier circuit balisé</strong>, tracé par <strong>Fred Bernik et Pierre Mercier</strong>. L'idée d'enchaîner des blocs numérotés et repérés par une couleur a fait le tour du monde, et elle structure encore toute la grimpe à Fontainebleau.</p>
      <p>Le Bas Cuvier est aussi le site de <strong>La Marie-Rose (6A)</strong>, l'un des blocs les plus célèbres de la forêt, une référence que des générations de grimpeurs sont venues essayer.</p>
      <p class="spot-meta">Navette secteur 2 (Cuvier / Apremont) · dès ${eur(shuttleFrom("cuvier-apremont"))} par groupe, aller-retour · <a ${bookAttrs({ navette: true, dest: "cuvier-apremont" })}>Réserver →</a></p>
      <p>Le site est très fréquenté et le grès y est usé, parfois patiné. C'est une raison de plus pour y grimper avec soin : pieds propres, brosse souple, peu de magnésie. ${a("responsable", "Nos règles pour grimper responsable")}.</p>
    </div>
    ${placeholder("Bas Cuvier (bloc ou circuit reconnaissable, sans visage)")}
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-h">${mark("blue", "2")}<h2>Les autres spots où on t'emmène</h2></div>
    <ul class="spot-list">
      ${spots.map(([n, d, id]) => { const s = id ? dest(id).secteur : null; return `<li class="spot-item"><h3>${s ? mark(SC[s], s) : mark("white", "?")} ${n}</h3><p>${d}</p><p class="spot-meta">${s ? `Navette secteur ${s} · dès ${eur(shuttleFrom(id))} par groupe, aller-retour, depuis les 3 gares` : "Navette depuis les 3 gares · prix sur demande"} · <a ${bookAttrs({ navette: true, dest: id || "autre" })}>Réserver →</a></p></li>`; }).join("\n      ")}
    </ul>
    <p class="cta-alt" style="margin-top:14px">Descriptions à compléter par tes conseils perso (niveaux, ambiance, meilleure saison) : ${todo("conseil perso par spot (niveau conseillé, ambiance, saison)")}</p>
  </div>
</section>

<section class="band">
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("red", "3")}<h2>Choisir ton circuit</h2></div>
      <p>À Bleau, chaque circuit est repéré par une couleur et des numéros peints sur le rocher. En gros, les couleurs vont des circuits enfants et faciles (jaune, orange) aux plus durs (rouge, noir, blanc), avec le bleu entre les deux. Le code exact peut varier d'un site à l'autre : vérifie dans ton topo.</p>
      <p>Pour préparer ta journée, on te recommande deux outils :</p>
      <ul>
        <li>${ext("https://www.boolder.com/fr", "Boolder")} : l'appli gratuite avec les circuits, les blocs et le GPS, idéale sur place.</li>
        <li>${ext("https://bleau.info", "bleau.info")} : la base de données de référence pour tous les blocs de la forêt.</li>
      </ul>
      <p>D'autres liens utiles sont sur notre page ${a("ressources", "ressources")}.</p>
    </div>
    <div class="cards" style="grid-template-columns:1fr 1fr;margin-top:0">
      ${figure("foret-de-fontainebleau-rochers", "Rochers de grès au bord d'un chemin sablonneux en forêt de Fontainebleau", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
      ${figure("foret-de-pins-et-blocs-bleau", "Pins et blocs de grès dans la forêt de Fontainebleau", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
      ${figure("escalade-bloc-fissure-fontainebleau", "Grimpeur de profil caché par le rocher, dans une fissure de grès à Bleau", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
      ${figure("sentier-foret-fontainebleau-blocs", "Sentier et blocs moussus dans la forêt de Fontainebleau", "", { sizes: "(min-width: 900px) 260px, 50vw" })}
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <p>Pour y aller, combine la ${a("navette", "navette escalade")} et la ${a("pilier", "location de crash pad à Fontainebleau")} : retrait en gare dès ${eur(P.min)}/jour.</p>
    ${ctas({ label: "Réserver" })}
    ${related([["pilier", "Location crash pad Fontainebleau"], ["navette", "Navette escalade"], ["responsable", "Grimper responsable"], ["ressources", "Ressources"]])}
  </div>
</section>`
  };
};
