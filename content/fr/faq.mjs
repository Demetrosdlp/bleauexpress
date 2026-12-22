export default (ctx) => {
  const { P, C, G, a, eur, mark, todo, ctas, related, mapsUrl, dest } = ctx;
  const rdv = ["melun", "bois-le-roi", "fontainebleau-avon"].map((k) => `<a href="${mapsUrl(k)}" rel="noopener" target="_blank">${G[k].nom}</a>`).join(" · ");
  /* exemple chiffré : 3 jours à Bois-le-Roi, 2 pads, navette 2 jours sur 3 */
  const xp = 2 * (P.bois + 2 * P.supp_bois), xn = dest("franchard").prix["bois-le-roi"] + dest("canon-saint-germain").prix["bois-le-roi"];
  const faq = [
    { q: "Combien coûte la location d'un crash pad à Fontainebleau ?",
      a: `<p>Le prix est à la journée et dépend de la gare de retrait : ${eur(P.melun)} à Melun, ${eur(P.bois)} à Bois-le-Roi et ${eur(P.avon)} à Fontainebleau-Avon. La différence couvre nos frais de déplacement. La sangle de portage est incluse. L'option brosse + topo coûte ${eur(P.option)} de plus par jour. Détails sur la page ${a("pilier", "location crash pad Fontainebleau")}.</p>` },
    { q: "Où et quand je récupère mon crash pad ?",
      a: `<p>Directement à la gare que tu as choisie : Melun, Bois-le-Roi ou Fontainebleau-Avon. Les horaires sont flexibles, entre 8h et 20h, 7j/7 : on cale l'heure ensemble à la réservation. À Melun, on se retrouve à la sortie arrière de la gare ; à Bois-le-Roi, à la sortie arrière, côté parking ; à Fontainebleau-Avon, le point de rendez-vous est précisé par message à la réservation. Sur Google Maps : ${rdv}. Le retour du pad se cale avec toi par message, je suis arrangeant.</p>` },
    { q: "Comment réserver ?",
      a: `<p>Le plus simple : le bouton « Réserver » du site. Tu choisis tes dates, la gare et le nombre de pads, tu composes ton planning jour par jour, et le prix s'affiche. Tu relis ton récap, puis il part dans un message WhatsApp pré-rempli. Tu peux aussi appeler le <a href="tel:${C.telLien}">${C.telAffiche}</a>. La réservation est confirmée par message ou par appel. Le stock est petit (${P.pads} crash pads), alors pense à réserver à l'avance.</p>` },
    { q: "Quand vais-je avoir une réponse ?",
      a: `<p>Je te réponds personnellement, en général dans l'heure, entre 8h et 20h. Les demandes envoyées le soir sont traitées dès le lendemain matin. En cas d'urgence, appelle-moi au <a href="tel:${C.telLien}">${C.telAffiche}</a>.</p>` },
    { q: "Combien de crash pads prendre pour 2 ou 3 grimpeurs ?",
      a: `<p>Pour 2 ou 3 grimpeurs, deux crash pads couvrent bien la zone de réception sur la plupart des blocs. Prends-en un troisième pour des blocs hauts ou des réceptions irrégulières. Plus il y a de pads au sol, plus la chute est sûre. On peut louer jusqu'à ${P.pads} pads au total.</p>` },
    { q: "Je débute en escalade de bloc, c'est pour moi ?",
      a: `<p>Oui ! BleauExpress s'adresse aux débutants comme aux confirmés. À Bleau, les circuits sont balisés par couleur selon la difficulté, et beaucoup de blocs sont bas, parfaits pour apprendre. Prends l'option brosse + topo pour trouver un circuit adapté, ou installe l'appli Boolder. Pense aussi à lire nos conseils pour ${a("responsable", "grimper responsable")}.</p>` },
    { q: "Il a plu, est-ce qu'on peut grimper ?",
      a: `<p>Non : on ne grimpe jamais sur du grès humide. Mouillé, le grès de Fontainebleau devient fragile et les prises cassent, et c'est irréversible. Il faut attendre que le rocher sèche. En cas de pluie, on décale ou on annule sans frais : préviens-moi simplement par message.</p>` },
    { q: "La forêt est-elle ouverte ? Et si elle ferme à cause du risque incendie ?",
      a: `<p>L'accès peut être limité quand le risque d'incendie est élevé, et certains secteurs restent fermés depuis les incendies de juillet 2026. Vérifie sur notre page ${a("fermetures", "fermetures et risque incendie")}, qui renvoie à la carte officielle. Si la forêt est fermée, on décale ou on annule sans frais.</p>` },
    { q: "Je peux annuler ?",
      a: `<p>Oui, gratuitement et sans conditions : il suffit de me prévenir par message. En cas de pluie, on décale ou on annule sans frais. C'est valable pour la location de crash pad comme pour la navette.</p>` },
    { q: "Peut-on combiner la navette et la location de crash pad ?",
      a: `<p>Oui, c'est même la formule idéale sans voiture. On te remet les pads à la gare, puis la ${a("navette", "navette escalade")} t'emmène au pied des blocs avec ton groupe, jusqu'à ${P.grimpeurs} grimpeurs. Le soir, on te ramène à la gare. La navette coûte de ${eur(P.navette)} à ${eur(P.navetteMax)} <strong>pour tout le groupe</strong>, aller-retour, selon la gare et le spot : à 4, ça revient vite moins cher par personne. Voir la grille sur la page ${a("navette", "navette escalade")}.</p>` },
    { q: "Comment venir à Fontainebleau en train depuis Paris ?",
      a: `<p>Prends la ligne R du Transilien à Paris Gare de Lyon, sans changement : Melun ≈ ${P.min_melun} min, Bois-le-Roi ≈ ${P.min_bois} min, Fontainebleau-Avon ≈ ${P.min_avon} min. Ce sont des durées indicatives. Vérifie les horaires du jour sur <a href="https://www.transilien.com/" rel="noopener" target="_blank">transilien.com</a> ou dans l'appli SNCF Connect. Melun est aussi desservie par le RER D.</p>` },
    { q: "Quels sont les horaires de la navette ?",
      a: `<p>Les départs vers les blocs se font entre 8h et 11h, puis entre 14h et 16h. Les retours vers la gare se font entre 16h30 et 19h30. Pour un départ avant 8h, compte un supplément de ${eur(P.hors)} par groupe ; pour un retour après 19h30, c'est +${eur(P.tard)} par groupe. Un départ avant 7h est possible sur demande uniquement.</p>` },
    { q: "Y a-t-il une caution ?",
      a: `<p>Pas de caution en argent. Pour les crash pads, je te demande simplement de présenter une pièce d'identité au retrait. Rien à prévoir pour la navette.</p>` },
    { q: "Je peux louer un crash pad plusieurs jours ?",
      a: `<p>Oui, jusqu'à ${P.joursMax} jours d'affilée, avec un seul retrait et un seul retour. Le premier jour est au prix de la gare, puis chaque jour supplémentaire coûte +${eur(P.supp_melun)} à Melun, +${eur(P.supp_bois)} à Bois-le-Roi et +${eur(P.supp_avon)} à Fontainebleau-Avon. Exemple pour un week-end : ${eur(P.we_melun)}, ${eur(P.we_bois)} ou ${eur(P.we_avon)} le pad. L'option brosse + topo reste à ${eur(P.option)} par jour. Choisis tes dates d'arrivée et de retour dans le formulaire de réservation.</p>` },
    { q: "Je peux réserver plusieurs jours et mélanger pads et navette ?",
      a: `<p>Oui, jusqu'à ${P.joursMax} jours d'affilée. Dans le formulaire, tu choisis pour chaque jour : pads seuls, navette seule, pads + navette ou repos. Tu gardes la même gare et les mêmes pads pendant tout le séjour : ils se paient du premier au dernier jour où tu en as besoin, jours de repos compris. La navette se paie seulement les jours où tu la prends, au prix du spot, pour tout le groupe. Exemple depuis Bois-le-Roi, 3 jours avec 2 pads, et la navette vers Franchard puis Rocher Canon : ${eur(xp)} de pads + ${eur(xn)} de navette = ${eur(xp + xn)}.</p>` },
    { q: "Où grimper avec un crash pad loué ?",
      a: `<p>Partout où l'escalade est autorisée en forêt de Fontainebleau, sur les sites balisés (COSIROC / ONF) : Bas Cuvier, Apremont, Franchard, Rocher Canon, les Trois Pignons… Tous les spots ouverts sont accessibles en navette depuis les 3 gares. Voir notre page ${a("spots", "spots d'escalade à Fontainebleau")}.</p>` }
  ];
  return {
    title: "FAQ location crash pad & navette Fontainebleau",
    description: "Prix, retrait en gare, réservation, nombre de pads, météo, accès en train depuis Paris : toutes les réponses pour louer un crash pad à Fontainebleau.",
    h1: "FAQ : location de crash pad et navette à Fontainebleau",
    crumb: "FAQ",
    faq,
    body: `
<section class="page-head">
  <div class="wrap narrow">
    <p class="kicker">${mark("blue", "?")} Questions fréquentes</p>
    <h1>FAQ : location de crash pad et navette à Fontainebleau</h1>
    <p class="lead">Tout ce qu'on nous demande avant une première sortie à Bleau : prix, retrait en gare, réservation, météo et train depuis Paris. Tu ne trouves pas ta réponse ? Écris-nous sur WhatsApp.</p>
  </div>
</section>
<section>
  <div class="wrap narrow">
    <div class="faq-list">
      ${faq.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${f.q}</summary><div class="ans">${f.a}</div></details>`).join("\n      ")}
    </div>
    ${ctas({ label: "Réserver" })}
    ${related([["pilier", "Location crash pad Fontainebleau"], ["navette", "Navette escalade"], ["spots", "Spots d'escalade"], ["contact", "Contact"], ["guides", "Guides pour grimper à Bleau"]])}
  </div>
</section>`
  };
};
