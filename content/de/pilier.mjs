/* Übersetzung: Begriffe zum Gegenlesen siehe seo/relecture-allemand.md (lokal) */
export default ({ P, C, a, ext, eur, eurDec, mark, figure, icon, ctas, trainLine, priceTable, usps, related, dest, CARTE_ONF }) => {
  const fr = dest("franchard").prix["bois-le-roi"];
  return {
  title: `Crashpad-Verleih Fontainebleau ab ${P.min} € am Bahnhof`,
  description: `Crashpad am Bahnhof abholen, Shuttle zu den Blöcken, keine Geldkaution, kostenlos stornierbar: Bouldern in Fontainebleau ohne Auto, ab ${P.min} € pro Tag.`,
  h1: "Crashpad-Verleih in Fontainebleau",
  crumb: "Crashpad-Verleih Fontainebleau",
  schema: ["location"],
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${mark("orange", "1")} Ohne Auto ab Paris · täglich</p>
      <h1><em>Crashpad-Verleih</em> in Fontainebleau: Abholung direkt am Bahnhof</h1>
      ${usps()}
      <p class="lead">Du willst in Fontainebleau bouldern, hast aber weder Auto noch Crashpad dabei? Nimm den Zug ab Paris: Wir übergeben dir dein Pad am Bahnhof Melun, Bois-le-Roi oder Fontainebleau-Avon, ab ${eur(P.min)} pro Tag.</p>
      ${trainLine()}
      ${ctas({ label: "Crashpad buchen" })}
    </div>
    <div>${priceTable({ links: true })}</div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h">${mark("blue", "2")}<h2>So funktioniert's</h2></div>
    <div class="steps">
      <div class="step">${icon("cal")}<div><h3>1. Buchen</h3><p>Wähle Datum, Bahnhof und Anzahl der Pads. Das Formular (auf Englisch) berechnet den Preis und bereitet deine WhatsApp-Nachricht vor. Fest ist die Buchung, sobald wir sie bestätigen.</p></div></div>
      <div class="step">${icon("train")}<div><h3>2. Aussteigen, Pad abholen</h3><p>Wir treffen uns am Bahnhof, zur vereinbarten Zeit zwischen 8 und 20 Uhr. Du zeigst einen Ausweis, eine Geldkaution brauchst du nicht.</p></div></div>
      <div class="step">${icon("boulder")}<div><h3>3. Bouldern</h3><p>Auf Wunsch bringt dich unser Shuttle zu den Blöcken. Wann und wo du das Pad zurückgibst, sprechen wir per Nachricht ab.</p></div></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("red", "3")}<h2>Preise je Bahnhof</h2></div>
      <p>Wir kommen zu dir. Je weiter der Bahnhof von uns entfernt ist, desto mehr kostet die Fahrt, und deshalb unterscheiden sich die Preise:</p>
      <ul>
        <li><strong>Melun: ${eur(P.melun)} pro Tag.</strong> Am günstigsten und am schnellsten ab Paris.</li>
        <li><strong>Bois-le-Roi: ${eur(P.bois)} pro Tag.</strong> Ein kleiner Ort direkt am Waldrand.</li>
        <li><strong>Fontainebleau-Avon: ${eur(P.avon)} pro Tag.</strong> Der Bahnhof für die Stadt und das Schloss.</li>
      </ul>
      <p>Der Tragegurt ist immer dabei. Für ${eur(P.option)} mehr pro Tag bekommst du eine weiche Bürste und einen Topo dazu.</p>
      <p><strong>Du bleibst länger?</strong> Dann behältst du das Pad die ganze Zeit. Jeder weitere Tag kostet ${eur(P.supp_melun)} (Melun), ${eur(P.supp_bois)} (Bois-le-Roi) oder ${eur(P.supp_avon)} (Fontainebleau-Avon). Ein Wochenende kommt so auf ${eur(P.we_melun)}, ${eur(P.we_bois)} oder ${eur(P.we_avon)} pro Pad. Möglich sind bis zu ${P.joursMax} Tage am Stück.</p>

      <h2>Shuttle zu den Blöcken</h2>
      <p>Viele Bouldergebiete liegen mehrere Kilometer vom Bahnhof entfernt. Unser Shuttle fährt nur für deine Gruppe, mit bis zu ${P.grimpeurs} Personen samt Pads. Hin- und Rückfahrt kosten je nach Bahnhof und Gebiet ${eur(P.navette)} bis ${eur(P.navetteMax)}, und zwar <strong>für die ganze Gruppe</strong>. Beispiel: Von Bois-le-Roi nach Franchard zahlt ihr zusammen ${eur(fr)}, zu viert also ${eurDec(fr / 4)} pro Person.</p>
      <p>Hinfahrten starten zwischen 8 und 11 Uhr oder zwischen 14 und 16 Uhr, zurück geht es zwischen 16:30 und 19:30 Uhr. Alle Preise stehen auf der Seite ${a("navette", "Bouldering shuttle (Englisch)")}.</p>

      <h2>Ohne Auto ab Paris</h2>
      <p>Die Linie R (Transilien) fährt ohne Umsteigen ab Paris Gare de Lyon. Du brauchst also weder einen Mietwagen, noch musst du ein Crashpad durch die Metro schleppen oder im Flugzeug mitnehmen. Aktuelle Fahrpläne und Tickets findest du auf ${ext("https://www.transilien.com/", "transilien.com")}. Mehr dazu in unserem Guide ${a("gTrain", "From Paris to Fontainebleau by train (Englisch)")}.</p>
    </div>
    <div>
      ${figure("crash-pad-pied-de-bloc-bleau", "Ausgeklapptes Leih-Crashpad am Fuß eines Sandsteinblocks im Wald von Fontainebleau", "Tragegurt inklusive", { cls: "tall", sizes: "(min-width: 900px) 440px, 100vw" })}
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap narrow prose">
    <h2>Gut zu wissen</h2>
    <ul>
      <li><strong>Früh buchen:</strong> Wir haben nur ${P.pads} Crashpads und ein Shuttle. Vor allem Wochenenden sind schnell voll.</li>
      <li><strong>Wie viele Pads?</strong> Für zwei bis drei Personen empfehlen wir zwei Pads, bei hohen Blöcken oder unebenem Absprunggelände eins mehr.</li>
      <li><strong>Nie auf nassem Fels:</strong> Feuchter Sandstein ist brüchig, Griffe können ausbrechen. Bei Regen verschieben oder stornieren wir kostenlos.</li>
      <li><strong>Gesperrte Gebiete:</strong> Nach den Waldbränden vom Juli 2026 sind Teile von Trois Pignons und Apremont gesperrt. Welche, zeigt die ${ext(CARTE_ONF, "Karte der Forstbehörde ONF (Französisch)")}. Ist dein Gebiet zu, suchen wir gemeinsam ein anderes, oder du stornierst kostenlos.</li>
      <li><strong>Sprache:</strong> Per WhatsApp und am Telefon sprechen wir Englisch und Französisch.</li>
    </ul>
    <p>Zum ersten Mal in „Bleau“? Lies unseren Guide ${a("gDebuter", "Bouldern in Fontainebleau für Anfänger")}.</p>
    ${ctas({ label: "Crashpad buchen" })}
    ${related([["gDebuter", "Bouldern für Anfänger"], ["navette", "Shuttle (Englisch)"], ["fermetures", "Sperrungen (Englisch)"], ["faq", "FAQ (Englisch)"], ["contact", "Kontakt (Englisch)"]], "Mehr dazu")}
  </div>
</section>`
  };
};
