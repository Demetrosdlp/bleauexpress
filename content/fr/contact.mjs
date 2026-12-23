export default ({ C, P, a, mark, eur, bookingForm, waBtn, ICON_PHONE, related }) => ({
  title: "Contact BleauExpress : réserver crash pad ou navette",
  description: "Appelle, écris sur WhatsApp ou par mail pour réserver ton crash pad ou ta navette à Fontainebleau. Ouvert 7j/7 de 8h à 20h. 06 83 57 74 33.",
  h1: "Contact et réservation",
  crumb: "Contact",
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${mark("orange", "☎")} 7j/7 · 8h–20h</p>
      <h1>Contact et réservation</h1>
      <p class="lead">Pour réserver un crash pad ou la navette, le plus rapide est WhatsApp ou le téléphone. Le stock est petit (${P.pads} pads, une seule navette) : réserve à l'avance.</p>
      <div class="cta"><a class="btn btn-main" href="tel:${C.telLien}">${ICON_PHONE}Appeler le ${C.telAffiche}</a>${waBtn("WhatsApp")}</div>
      <ul class="facts" style="margin-top:22px">
        <li><span>Téléphone</span><b><a href="tel:${C.telLien}">${C.telAffiche}</a></b></li>
        <li><span>Email</span><b><a href="mailto:${C.email}">${C.email}</a></b></li>
        <li><span>Horaires</span><b>7j/7 · 8h–20h</b></li>
        <li><span>Basé à</span><b>${C.adresse.ville} (77)</b></li>
        <li><span>Retrait en gare</span><b>Melun · Bois-le-Roi · Fontainebleau-Avon</b></li>
        <li><span>Réseaux</span><b><a href="${C.instagram}" rel="noopener" target="_blank">Instagram</a> · <a href="${C.facebook}" rel="noopener" target="_blank">Facebook</a></b></li>
      </ul>
      <p class="cta-alt">Pas de boutique : les crash pads se retirent directement en gare.</p>
      <p style="margin-top:14px"><a class="btn btn-ghost" href="${C.avisGoogle}" rel="noopener" target="_blank">★ Laisser un avis Google</a></p>
    </div>
    <div id="reserver" class="bk-inline">
      <div class="bk-head"><h2 class="bk-title">Réserver en 1 minute</h2></div>
      ${bookingForm()}
    </div>
  </div>
</section>
<section class="band">
  <div class="wrap narrow prose">
    <h2>Qui te répond ?</h2>
    <p>Moi, Matteo. Je suis grimpeur, j'habite près de la gare de Melun et je m'occupe de BleauExpress de bout en bout : c'est la même personne qui lit ton message, t'apporte le pad à la gare et conduit la navette. Je réponds en général dans l'heure, entre 8h et 20h. Une demande envoyée le soir est traitée le lendemain matin. ${a("mission", "Pourquoi j'ai lancé BleauExpress")}.</p>

    <h2>Une location, du message WhatsApp au retour des pads</h2>
    <ol>
      <li><strong>Tu envoies ta demande.</strong> Le formulaire de cette page calcule le prix et prépare le message : dates, gare, nombre de pads, navette si tu en veux une. Tu le relis, puis tu appuies sur Envoyer dans WhatsApp. Tu préfères parler ? Appelle.</li>
      <li><strong>Je confirme.</strong> Je vérifie que les pads et la navette sont libres, et on cale l'heure et le point de rendez-vous. Ta réservation est ferme à partir de ce message.</li>
      <li><strong>On se retrouve à la gare.</strong> Tu montres une pièce d'identité, je te remets les pads avec leur sangle. Pas de caution en argent.</li>
      <li><strong>Tu grimpes.</strong> Avec la navette, je te dépose au pied des blocs et je te ramène à la gare le soir. Sans navette, le pad est à toi pour la journée.</li>
      <li><strong>Tu rends les pads.</strong> Le lieu et l'heure se calent par message, je suis arrangeant. Pour un séjour de plusieurs jours, il n'y a qu'un retrait et qu'un retour.</li>
    </ol>
    <p>Un empêchement, de la pluie ? L'annulation est gratuite : un message suffit.</p>

    <h2>Zone desservie et horaires</h2>
    <p>Les crash pads se retirent dans trois gares de la ligne R : ${a("melun", "Melun")} (${eur(P.melun)}/jour), ${a("boisleroi", "Bois-le-Roi")} (${eur(P.bois)}/jour) et ${a("avon", "Fontainebleau-Avon")} (${eur(P.avon)}/jour). La ${a("navette", "navette")} part de ces mêmes gares vers les spots ouverts de la forêt de Fontainebleau.</p>
    <p>Retraits et appels : tous les jours, de 8h à 20h. Navette : départs entre 8h et 11h ou entre 14h et 16h, retours entre 16h30 et 19h30. En dehors de ces créneaux, demande-moi.</p>

    <h2>Pour une réponse plus rapide</h2>
    <p>Dis-moi la date, la gare, l'heure de ton train, combien vous êtes et votre niveau. Si tu hésites sur le spot, précise-le : on en choisit un ouvert ensemble. Les questions les plus courantes ont déjà leur réponse dans la ${a("faq", "FAQ")}.</p>
  </div>
</section>
<section>
  <div class="wrap">${related([["mission", "Notre mission"], ["guides", "Guides pour grimper à Bleau"], ["pilier", "Location crash pad Fontainebleau"], ["navette", "Navette escalade"], ["faq", "FAQ"]])}</div>
</section>`
});
