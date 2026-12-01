export default ({ C, todo }) => ({
  title: "Legal notice | BleauExpress",
  description: "Legal notice of the BleauExpress website: publisher, hosting, intellectual property and personal data.",
  h1: "Legal notice",
  crumb: "Legal notice",
  body: `
<section class="page-head"><div class="wrap narrow"><h1>Legal notice</h1><p class="lead">The French version of this page is the legally binding one.</p></div></section>
<section><div class="wrap narrow prose">
  <h2>Publisher</h2>
  <p>BleauExpress, ${C.adresse.rue}, ${C.adresse.cp} ${C.adresse.ville}, France.<br>SIRET: ${C.siret}.<br>Phone: ${C.telInternational} · Email: ${C.email}</p>
  <p>${todo("legal form, publication manager, VAT number (translate from the French page)")}</p>
  <h2>Hosting</h2>
  <p>GitHub Pages, GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA.</p>
  <h2>Intellectual property</h2>
  <p>${todo("intellectual property text")}</p>
  <h2>Personal data</h2>
  <p>This website sets no cookies and uses no analytics. The booking form stores nothing: it prepares a WhatsApp message that you send yourself.</p>
  <p>${todo("GDPR text: data collected during bookings, retention, rights")}</p>
  <h2>Credits</h2>
  <p>Photos: BleauExpress, and Pixabay (Pixabay licence) for some forest views. Fonts: Alegreya, Source Sans 3 and Courier Prime (SIL Open Font License).</p>
</div></section>`
});
