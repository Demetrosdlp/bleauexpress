export default ({ a, ext, mark, ctas, related, foretDate, FORET, CARTE_ONF, FERMES, listeFermes, jourLong }) => ({
  title: "Fontainebleau : fermetures et risque incendie",
  description: "Forêt de Fontainebleau fermée ou ouverte ? Où trouver l'info officielle de l'ONF, et ce qui se passe pour ta réservation : décalée ou annulée sans frais.",
  h1: "Fermetures et risque incendie en forêt de Fontainebleau",
  crumb: "Fermetures et risque incendie",
  body: `
<section class="page-head">
  <div class="wrap narrow prose">
    <p class="kicker">${mark("red", "!")} Accès à la forêt · à vérifier avant de partir</p>
    <h1>Fermetures et risque incendie en forêt de Fontainebleau</h1>
    <p class="lead">Quand le risque d'incendie est élevé, l'accès à la forêt peut être limité ou interdit. C'est arrivé à l'été 2026. Avant chaque sortie, prends une minute pour vérifier, et si c'est fermé, ta réservation se décale ou s'annule sans frais.</p>
    <p class="mono"><strong>Mise à jour le <time datetime="${FORET.miseAJour}">${foretDate}</time></strong></p>
    <div class="callout warn"><p><strong>La situation :</strong> ${(FERMES.length ? FORET.situation : FORET.situationOuverte).fr}${FERMES.length ? ` Arrêté <strong>n°${FORET.arrete.numero} du ${jourLong(FORET.arrete.date)}</strong> (préfecture de Seine-et-Marne) : la fermeture court <strong>jusqu'au ${jourLong(FORET.arrete.fin)}</strong>.` : ""}</p></div>
    <p><a class="btn btn-main" href="${CARTE_ONF}" rel="noopener" target="_blank">Voir la carte officielle de l'ONF</a></p>
    <p class="small">Cette page donne un repère, pas l'état en temps réel. Seules la carte de l'ONF, les arrêtés de la préfecture et la signalisation sur place font foi. La source à consulter avant de partir : ${ext(CARTE_ONF, "la page de l'ONF")}.</p>
  </div>
</section>

<section class="band">
  <div class="wrap narrow prose">
    <h2>Ce qui s'est passé à l'été 2026</h2>
    <p>D'après l'${ext("https://www.onf.fr/vivre-la-foret/+/2d66::feux-foret-fontainebleau-faisons-le-point.html", "Office national des forêts")}, des incendies se sont déclarés les 12 et 13 juillet 2026 dans les forêts des Trois-Pignons et de Fontainebleau. Ils ont touché 1 960 hectares. Le massif a été fermé pendant plusieurs semaines, puis a rouvert en grande partie le 22 août.</p>
    ${FERMES.length ? `<p>Les zones brûlées et leurs abords sont interdits par l'arrêté préfectoral n°${FORET.arrete.numero} du ${jourLong(FORET.arrete.date)}, jusqu'au ${jourLong(FORET.arrete.fin)}. La raison est simple : le feu a détruit les racines, et des arbres qui semblent intacts peuvent tomber sans prévenir, longtemps après l'incendie.</p>` : ""}

    <h2>Quels secteurs d'escalade sont concernés ?</h2>
    ${FERMES.length ? `<p>Parmi les spots de notre navette, ceux-ci sont fermés et ne peuvent pas être réservés :</p>
    <ul>${listeFermes().map((x) => `<li>${x}</li>`).join("")}</ul>
    <p>D'autres secteurs des Trois Pignons sont fermés eux aussi.</p>` : "<p>Aucun spot de notre navette n'est signalé fermé.</p>"}
    ${FORET.rouverts.length ? `<p><strong>Déjà rouvert :</strong> ${FORET.rouverts.join(", ")}, aux Trois Pignons.</p>` : ""}
    <p>La liste évolue au fil des travaux. Pour savoir si un secteur précis est ouvert :</p>
    <ul>
      <li>la ${ext(CARTE_ONF, "carte des secteurs ouverts et fermés")} de l'ONF ;</li>
      <li>la page « Secteurs » de ${ext("https://bleau.info/areas_by_region", "bleau.info")}, qui signale les sites d'escalade fermés.</li>
    </ul>
    <p>Beaucoup d'autres sites de la forêt restent accessibles. Notre page ${a("spots", "spots d'escalade")} te donne des idées ; dis-nous ce que tu cherches et on choisit ensemble un secteur ouvert.</p>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Forêt fermée : que devient ta réservation ?</h2>
    <p><strong>On décale ou on annule, sans frais.</strong> C'est valable pour la ${a("pilier", "location de crash pad")} comme pour la ${a("navette", "navette")}. Préviens-nous par message, on trouve une autre date ou on annule. Si seul ton secteur est fermé, on peut aussi t'emmener ailleurs.</p>

    <h2>Les bons gestes quand la forêt est sèche</h2>
    <ul>
      <li><strong>Aucun feu,</strong> aucun réchaud, aucun barbecue, et pas de cigarette en forêt.</li>
      <li><strong>Reste sur les chemins</strong> et ne franchis jamais une barrière ou un panneau d'interdiction.</li>
      <li><strong>Remporte tous tes déchets,</strong> mégots compris.</li>
      <li><strong>Tu vois de la fumée ?</strong> Éloigne-toi et appelle le 18 ou le 112, en donnant l'endroit le plus précisément possible.</li>
    </ul>
    <p>Pour choisir ta période, lis aussi ${a("gMeteo", "quand grimper à Bleau")}. Pour les gestes du quotidien, c'est sur la page ${a("responsable", "grimper responsable")}.</p>
    ${ctas({ label: "Réserver" })}
    ${related([["spots", "Spots d'escalade"], ["gMeteo", "Quand grimper à Bleau"], ["responsable", "Grimper responsable"], ["navette", "Navette escalade"], ["faq", "FAQ"]])}
  </div>
</section>`
});
