export default ({ todo, P, eur, a }) => ({
  title: "Terms and conditions | BleauExpress",
  description: "Terms and conditions of BleauExpress: crash pad rental and bouldering shuttle in Fontainebleau, booking, payment and cancellation.",
  h1: "Terms and conditions",
  crumb: "Terms",
  body: `
<section class="page-head"><div class="wrap narrow"><h1>Terms and conditions</h1><p class="lead">Crash pad rental and bouldering shuttle in Fontainebleau. The <a href="/cgv/" hreflang="fr">French version</a> is the legally binding one.</p></div></section>
<section><div class="wrap narrow prose">
  <h2>Services and prices</h2>
  <p>Daily crash pad rental, station pick-up: Melun ${eur(P.melun)}, Bois-le-Roi ${eur(P.bois)}, Fontainebleau-Avon ${eur(P.avon)}. Brush + guidebook option: +${eur(P.option)}/day. Shuttle: from ${eur(P.navette)}.</p>
  <p>${todo("English translation of the terms (once the French version is final)")}</p>
</div></section>`
});
