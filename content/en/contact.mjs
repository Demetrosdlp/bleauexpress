export default ({ C, P, mark, bookingForm, waBtn, ICON_PHONE, related }) => ({
  title: "Contact BleauExpress: book a crash pad or shuttle",
  description: "Call, WhatsApp or email us to book your crash pad or shuttle in Fontainebleau. Open 7 days a week, 8am-8pm. +33 6 83 57 74 33.",
  h1: "Contact & booking",
  crumb: "Contact",
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${mark("orange", "☎")} 7 days a week · 8am–8pm</p>
      <h1>Contact & booking</h1>
      <p class="lead">To book a crash pad or the shuttle, WhatsApp or phone is fastest (we speak English). Stock is small (${P.pads} pads, one shuttle), so book ahead.</p>
      <div class="cta"><a class="btn btn-main" href="tel:${C.telLien}">${ICON_PHONE}Call ${C.telInternational}</a>${waBtn("WhatsApp")}</div>
      <ul class="facts" style="margin-top:22px">
        <li><span>Phone</span><b><a href="tel:${C.telLien}">${C.telInternational}</a></b></li>
        <li><span>Email</span><b><a href="mailto:${C.email}">${C.email}</a></b></li>
        <li><span>Hours</span><b>7 days · 8am–8pm</b></li>
        <li><span>Based in</span><b>${C.adresse.ville} (77), France</b></li>
        <li><span>Station pick-up</span><b>Melun · Bois-le-Roi · Fontainebleau-Avon</b></li>
        <li><span>Social</span><b><a href="${C.instagram}" rel="noopener" target="_blank">Instagram</a> · <a href="${C.facebook}" rel="noopener" target="_blank">Facebook</a></b></li>
      </ul>
      <p class="cta-alt">No shop: crash pads are picked up right at the station. We speak English on WhatsApp and on the phone.</p>
      <p style="margin-top:14px"><a class="btn btn-ghost" href="${C.avisGoogle}" rel="noopener" target="_blank">★ Leave a Google review</a></p>
    </div>
    <div id="reserver" class="bk-inline">
      <div class="bk-head"><h2 class="bk-title">Book in 1 minute</h2></div>
      ${bookingForm()}
    </div>
  </div>
</section>
<section>
  <div class="wrap">${related([["pilier", "Crash pad rental Fontainebleau"], ["navette", "Bouldering shuttle"], ["faq", "FAQ"]])}</div>
</section>`
});
