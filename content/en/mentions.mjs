export default ({ C, a, goatcounter, copie }) => {
  const siret = C.siret.replace(/(\d{3})(\d{3})(\d{3})(\d{5})/, "$1 $2 $3 $4");
  return {
    title: "Legal notice | BleauExpress",
    description: "Legal notice of the BleauExpress website: publisher, hosting, intellectual property and personal data.",
    h1: "Legal notice",
    crumb: "Legal notice",
    body: `
<section class="page-head"><div class="wrap narrow"><h1>Legal notice</h1><p class="lead">This is a translation. The <a href="/mentions-legales/" hreflang="fr">French version</a> is the legally binding one.</p></div></section>
<section><div class="wrap narrow prose">
  <h2>Publisher</h2>
  <p>Matteo Delaportas, sole trader (entrepreneur individuel), trading as <strong>BleauExpress</strong>.<br>
  SIRET: ${siret}<br>
  Address: ${C.adresse.rue}, ${C.adresse.cp} ${C.adresse.ville}, France<br>
  Phone: <a href="tel:${C.telLien}">${C.telInternational}</a><br>
  Email: <a href="mailto:${C.email}">${C.email}</a></p>
  <p>Publication director: Matteo Delaportas.<br>
  VAT not applicable, article 293 B of the French General Tax Code (CGI).</p>

  <h2>Hosting</h2>
  <p>GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA (<a href="https://pages.github.com/" rel="noopener" target="_blank">pages.github.com</a>).</p>

  <h2>Intellectual property</h2>
  <p>Texts and photos on this website are © BleauExpress, except photos from Pixabay, used under the Pixabay licence. The Alegreya, Source Sans 3 and Courier Prime fonts are distributed under a free licence (SIL Open Font License).</p>

  <h2>Personal data</h2>
  ${copie ? `<p>When you click “Send on WhatsApp”, a copy of your request (first name, number of climbers, dates and times, station, pads, brush and guidebook, shuttle, total, language) is saved in a private Google sheet, then in BleauExpress's booking tool. It is only used to handle your booking. It is deleted from the sheet after 30 days, and from the tool 12 months after the rental ends.</p>
  <p lang="de"><strong>Auf Deutsch:</strong> Wenn du auf „Send on WhatsApp“ klickst, wird eine Kopie deiner Anfrage (Vorname, Anzahl der Kletterer, Daten und Uhrzeiten, Bahnhof, Pads, Bürste und Kletterführer, Shuttle, Gesamtpreis, Sprache) in einer privaten Google-Tabelle und danach im Buchungstool von BleauExpress gespeichert. Sie dient nur der Bearbeitung deiner Buchung. In der Tabelle wird sie nach 30 Tagen gelöscht, im Tool 12 Monate nach Ende der Miete.</p>` : "<p>This website does not collect any data through a stored form: the booking form simply prepares a WhatsApp message that you send yourself. Bookings are made via WhatsApp or by phone.</p>"}
  <p>Your first name and phone number are only used to manage your booking. They are never sold or passed on.</p>
  <p>You can ask to access or delete your data by email: <a href="mailto:${C.email}">${C.email}</a>.</p>
  <p>This website sets no cookies.${goatcounter ? ` Traffic is measured with <a href="https://www.goatcounter.com/" rel="noopener" target="_blank">GoatCounter</a>, without cookies: pages viewed, referring site, country, browser type and screen size. IP addresses are not stored.` : " It uses no audience measurement tool."}</p>
  <p>See also our ${a("cgv", "terms and conditions")}. For questions or bookings, see our ${a("contact", "contact")} page. Our services: ${a("pilier", "crash pad rental in Fontainebleau")} and our ${a("navette", "bouldering shuttle")}.</p>
</div></section>`
  };
};
