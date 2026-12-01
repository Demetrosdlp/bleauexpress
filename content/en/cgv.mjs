export default ({ todo, P, eur, a }) => ({
  title: "Terms and conditions | BleauExpress",
  description: "Terms and conditions of BleauExpress: crash pad rental and bouldering shuttle in Fontainebleau, booking, payment and cancellation.",
  h1: "Terms and conditions",
  crumb: "Terms",
  body: `
<section class="page-head"><div class="wrap narrow"><h1>Terms and conditions</h1><p class="lead">Crash pad rental and bouldering shuttle in Fontainebleau. The <a href="/cgv/" hreflang="fr">French version</a> is the legally binding one.</p></div></section>
<section><div class="wrap narrow prose">
  <h2>1. Purpose</h2><p>${todo("Terms: purpose (translate from the French version)")}</p>
  <h2>2. Services and prices</h2>
  <p>Daily crash pad rental, station pick-up: Melun ${eur(P.melun)}, Bois-le-Roi ${eur(P.bois)}, Fontainebleau-Avon ${eur(P.avon)}. Brush + guidebook option: +${eur(P.option)}/day. Shuttle: ${eur(P.navette)} to ${eur(P.navetteMax)} per group, return trip, depending on the departure station and the area (see the price grid on the shuttle page).</p>
  <p>${todo("Terms: price details, VAT, supplements")}</p>
  <h2>3. Booking</h2><p>${todo("Terms: booking and confirmation")}</p>
  <h2>4. Payment</h2><p>${todo("Terms: payment methods and timing")}</p>
  <h2>5. Deposit</h2><p>${todo("Terms: deposit")}</p>
  <h2>6. Cancellation, weather, late return</h2><p>${todo("Terms: cancellation by the customer, weather cancellation (wet sandstone), late return")}</p>
  <h2>7. Liability and use of the equipment</h2><p>${todo("Terms: liability, use of the crash pad, damage, loss")}</p>
  <h2>8. Shuttle</h2><p>${todo("Terms: shuttle conditions (waiting time, times, items carried)")}</p>
  <h2>9. Disputes and mediation</h2><p>${todo("Terms: applicable law, consumer mediator")}</p>
</div></section>`
});
