export default ({ todo, P, eur, a }) => ({
  title: "Terms and conditions | BleauExpress",
  description: "Terms and conditions of BleauExpress: crash pad rental and bouldering shuttle in Fontainebleau, booking, payment and cancellation.",
  h1: "Terms and conditions",
  crumb: "Terms",
  body: `
<section class="page-head"><div class="wrap narrow"><h1>Terms and conditions</h1><p class="lead">Crash pad rental and bouldering shuttle in Fontainebleau. BleauExpress, Matteo Delaportas, sole trader. This is a translation: the <a href="/cgv/" hreflang="fr">French version</a> is the legally binding one.</p></div></section>
<section><div class="wrap narrow prose">
  <h2>1. Purpose</h2>
  <p>These terms cover the daily rental of crash pads with pick-up at the station (Melun, Bois-le-Roi, Fontainebleau-Avon) and the shuttle between these stations and the bouldering areas of the Fontainebleau forest, provided by BleauExpress.</p>

  <h2>2. Prices</h2>
  <p>The applicable prices are those shown on the website on the day of booking, in euros. VAT not applicable, article 293 B of the French General Tax Code (CGI).</p>
  <ul>
    <li><strong>Crash pad</strong> (${a("pilier", "see prices")}): first day ${eur(P.melun)} at Melun, ${eur(P.bois)} at Bois-le-Roi, ${eur(P.avon)} at Fontainebleau-Avon; extra day +${eur(P.supp_melun)}, +${eur(P.supp_bois)} or +${eur(P.supp_avon)}. Brush + guidebook option: +${eur(P.option)} per day.</li>
    <li><strong>Shuttle</strong> (${a("navette", "see the price grid")}): price per group (1 to ${P.grimpeurs} people), return trip, depending on the station and the area, from ${eur(P.navette)} to ${eur(P.navetteMax)}, plus the time supplements shown (departure before 8am: +${eur(P.hors)}; return after 7:30pm: +${eur(P.tard)}; departure before 7am: on request).</li>
  </ul>

  <h2>3. Booking</h2>
  <p>Bookings are made through the website form (WhatsApp message) or by phone. A booking is only firm once BleauExpress has confirmed it by message or phone, subject to available stock.</p>

  <h2>4. Payment</h2>
  <p>Payment is made when you pick up the equipment or at the start of the shuttle ride, in cash or by mobile payment / instant bank transfer.</p>

  <h2>5. Crash pad rental</h2>
  <p>The crash pad is handed over at the station on presentation of an ID. The renter uses the equipment for its intended purpose, carries it without dragging it, does not use it on wet sandstone and returns it in the condition in which it was received. The return place and time are agreed by message.</p>
  <p>In case of loss or damage beyond normal wear and tear, the cost of repair or replacement may be charged.</p>

  <h2>6. Shuttle</h2>
  <p>The ride is private for the booked group, up to ${P.grimpeurs} people with their pads, at the agreed times. If you are significantly late at the meeting point, BleauExpress will do its best but cannot guarantee to keep the slot.</p>

  <h2>7. Cancellation</h2>
  <p>Cancellation is free at any time, by sending a message. In case of rain or wet sandstone, the service is rescheduled or cancelled at no cost. If BleauExpress has to cancel, any amount already paid is refunded in full.</p>

  <h2>8. Safety and liability</h2>
  <p>Bouldering is a risky activity that customers practise at their own risk. A crash pad reduces the risk but does not remove it. Customers follow the forest rules (areas marked by COSIROC / ONF, no climbing on wet sandstone, etc.: see ${a("responsable", "responsible climbing")}). BleauExpress cannot be held liable for accidents related to climbing.</p>

  <h2>9. Right of withdrawal</h2>
  <p>The right of withdrawal does not apply to leisure services provided on a specific date (article L221-28 12° of the French Consumer Code). The free cancellation in article 7 does apply.</p>

  <h2>10. Mediation</h2>
  <p>${todo("consumer mediator (to be appointed)")}</p>

  <h2>11. Personal data</h2>
  <p>See the ${a("mentions", "legal notice")}.</p>

  <h2>12. Applicable law</h2>
  <p>These terms are governed by French law.</p>
</div></section>`
});
