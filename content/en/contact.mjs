export default ({ C, P, a, eur, mark, bookingForm, waBtn, ICON_PHONE, related }) => ({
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
<section class="band">
  <div class="wrap narrow prose">
    <h2>Who will answer you?</h2>
    <p>Me, Matteo. I'm a climber, I live near Melun station and I run BleauExpress from start to finish: the person who reads your message is the one who brings the pad to the station and drives the shuttle. I usually reply within the hour, 8am to 8pm. Requests sent in the evening are handled the next morning. English is fine, in writing or on the phone. ${a("mission", "Why I started BleauExpress")}.</p>

    <h2>A rental, from the WhatsApp message to the return</h2>
    <ol>
      <li><strong>You send your request.</strong> The form on this page works out the price and writes the message: dates, station, number of pads, and the shuttle if you want it. Read it through, then hit Send in WhatsApp. Rather talk? Call me.</li>
      <li><strong>I confirm.</strong> I check that the pads and the shuttle are free, and we agree on the time and meeting point. Your booking is firm from that message on.</li>
      <li><strong>We meet at the station.</strong> You show an ID and I hand over the pads with their straps. No cash deposit.</li>
      <li><strong>You climb.</strong> With the shuttle, I drop you at the boulders and bring you back to the station in the evening. Without it, the pad is yours for the day.</li>
      <li><strong>You return the pads.</strong> We agree on where and when by message, I'm flexible. For a longer stay, there's just one pick-up and one return.</li>
    </ol>
    <p>Change of plans, or rain? Cancellation is free: a message is enough.</p>

    <h2>Where and when we operate</h2>
    <p>Crash pads are picked up at three stations on line R: ${a("melun", "Melun")} (${eur(P.melun)}/day), ${a("boisleroi", "Bois-le-Roi")} (${eur(P.bois)}/day) and ${a("avon", "Fontainebleau-Avon")} (${eur(P.avon)}/day). The ${a("navette", "shuttle")} leaves from the same stations for the open areas described in our ${a("spots", "Fontainebleau bouldering")} guide.</p>
    <p>Pick-ups and calls: every day, 8am to 8pm. Shuttle: outbound 8–11am or 2–4pm, returns 4:30–7:30pm. Need another time? Ask me.</p>

    <h2>How to get a faster answer</h2>
    <p>Tell me the date, the station, your train time, how many of you there are and your level. Not sure which area to pick? Say so, and we'll choose an open one together. The most common questions are already answered in the ${a("faq", "FAQ")}.</p>
  </div>
</section>
<section>
  <div class="wrap">${related([["mission", "Our mission"], ["spots", "Fontainebleau bouldering"], ["pilier", "Crash pad rental Fontainebleau"], ["navette", "Bouldering shuttle"], ["faq", "FAQ"]])}</div>
</section>`
});
