export default ({ C, P, mark, eur, bookingForm, waBtn, ICON_PHONE, related }) => ({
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
<section>
  <div class="wrap">${related([["pilier", "Location crash pad Fontainebleau"], ["navette", "Navette escalade"], ["faq", "FAQ"]])}</div>
</section>`
});
