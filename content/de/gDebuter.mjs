/* Übersetzung: Begriffe zum Gegenlesen siehe seo/relecture-allemand.md (lokal) */
export default ({ P, a, ext, eur, mark, figure, ctas, related, CARTE_ONF }) => ({
  title: "Bouldern in Fontainebleau für Anfänger",
  description: "Zum ersten Mal in Fontainebleau? So funktionieren die farbigen Parcours, das brauchst du an Ausrüstung und diese Regeln gelten auf dem Sandstein.",
  h1: "Bouldern in Fontainebleau für Anfänger",
  crumb: "Bouldern für Anfänger",
  crumbs: [["pilier", "Crashpad-Verleih Fontainebleau"]],
  article: { published: "2026-12-22" },
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("black", "G")} Guide · dein erstes Mal in Bleau</p>
      <h1>Bouldern in Fontainebleau für Anfänger</h1>
      <p class="lead">Fontainebleau, kurz „Bleau“ oder „Font“, ist eines der bekanntesten Bouldergebiete der Welt und trotzdem ideal für Einsteiger: viele niedrige Blöcke, sandiger Boden und markierte Parcours in allen Schwierigkeiten. Das solltest du vor dem ersten Tag wissen.</p>
    </div>
    ${figure("chaussons-escalade-crash-pad", "Kletterschuhe auf einem Crashpad am Fuß eines Boulders im Wald von Fontainebleau", "", { sizes: "(min-width: 900px) 440px, 100vw", eager: true })}
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Anders als in der Halle</h2>
    <p>Wenn du bisher nur in der Halle gebouldert hast, wird dich der Sandstein überraschen. Statt bunter Griffe gibt es runde Kanten, kleine Leisten und viel Reibung. Oft zählen saubere Füße und Gleichgewicht mehr als Kraft. Fang deshalb ruhig ein paar Stufen leichter an als gewohnt.</p>
    <p>Auch der Abstieg gehört dazu: Schau dir vor dem Einstieg an, wie du vom Block wieder herunterkommst.</p>

    <h2>Die farbigen Parcours</h2>
    <p>Typisch für Bleau sind die „Circuits“: Folgen von Bouldern, die mit Farbe und Nummern auf dem Fels markiert sind. Der erste entstand 1947 am Bas Cuvier. Du kletterst die Nummern der Reihe nach und bekommst so einen abwechslungsreichen Tag, ohne lange zu suchen.</p>
    <p>Die Farbe gibt einen Anhaltspunkt für die Schwierigkeit: Gelb und Orange sind meist leicht, Blau liegt in der Mitte, Rot, Schwarz und Weiß sind schwer. Das kann von Gebiet zu Gebiet abweichen, schau also immer im Topo oder in der App nach. Und wenn dir ein Boulder zu schwer oder zu hoch ist, lass ihn einfach aus.</p>

    <h2>Ein Gebiet auswählen</h2>
    <ul>
      <li>${ext("https://www.boolder.com/en", "Boolder")} (Englisch): kostenlose App mit Karte, Parcours und Bouldern, die du nach Niveau filtern kannst.</li>
      <li>${ext("https://bleau.info", "bleau.info")}: die umfassende Datenbank mit Fotos und Kommentaren. Hier siehst du auch, welche Gebiete gesperrt sind.</li>
    </ul>
    <p>Für den Einstieg eignet sich zum Beispiel <strong>Rocher Canon</strong> im Norden des Waldes mit seinen abwechslungsreichen Parcours. Wer die Geschichte des Boulderns sehen will, besucht den <strong>Bas Cuvier</strong>; dort ist der Fels stellenweise schon recht poliert.</p>
    <div class="callout warn"><p><strong>Achtung, Sperrungen:</strong> Nach den Waldbränden vom Juli 2026 sind Teile von Trois Pignons und Apremont gesperrt. Prüfe vor der Anreise die ${ext(CARTE_ONF, "Karte der Forstbehörde ONF (Französisch)")}.</p></div>
  </div>
</section>

<section class="band">
  <div class="wrap narrow prose">
    <h2>Das gehört in den Rucksack</h2>
    <ul>
      <li><strong>Kletterschuhe</strong> und ein kleines Tuch, um die Sohlen vor jedem Versuch abzuwischen. Sand unter den Schuhen schleift den Fels ab.</li>
      <li><strong>Crashpads:</strong> für zwei bis drei Personen am besten zwei. Du musst keins mitbringen: Beim ${a("pilier", "Crashpad-Verleih am Bahnhof")} bekommst du eins ab ${eur(P.min)} pro Tag.</li>
      <li><strong>Chalk</strong>, sparsam verwendet, und eine <strong>weiche Bürste</strong>, um die Spuren danach zu entfernen.</li>
      <li><strong>Wasser, Essen und eine warme Schicht:</strong> An den Blöcken gibt es keine Läden, und im Schatten kühlst du schnell aus.</li>
      <li><strong>Eine Tüte</strong> für deinen Müll.</li>
    </ul>

    <h2>Sicher fallen, richtig spotten</h2>
    <p>Beim Bouldern fällst du oft, das ist normal. Leg das Pad dorthin, wo du voraussichtlich landest, und achte auf Wurzeln und Steine daneben. Mehrere Pads liegen lückenlos aneinander. Quert der Boulder, wandert das Pad mit.</p>
    <p>Wer spottet, fängt niemanden auf, sondern lenkt den Sturz auf das Pad und schützt Kopf und Rücken. Ein Crashpad verringert das Risiko, nimmt es dir aber nicht ab.</p>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Die wichtigsten Regeln</h2>
    <ol>
      <li><strong>Nie auf nassem Sandstein klettern.</strong> Feuchter Fels ist brüchig, und ein ausgebrochener Griff ist für immer verloren. Nach Regen heißt es warten, bis der Block wirklich trocken ist.</li>
      <li><strong>Keine Drahtbürsten,</strong> nur weiche Borsten.</li>
      <li><strong>Auf den Wegen bleiben</strong> und Absperrungen respektieren.</li>
      <li><strong>Kein Feuer</strong> und kein Übernachten im Wald.</li>
      <li><strong>Pad tragen, nicht ziehen,</strong> und allen Müll wieder mitnehmen.</li>
    </ol>
    <p>Ausführlicher steht das auf unserer Seite ${a("responsable", "Responsible climbing (Englisch)")}.</p>

    <h2>Die beste Zeit</h2>
    <p>Frühling und Herbst sind ideal: Es ist kühl, und die Reibung ist gut. Im Winter gibt es herrliche kalte, sonnige Tage, aber der Fels trocknet langsam. Im Sommer kletterst du am besten früh morgens oder im Schatten. Mehr dazu: ${a("gMeteo", "Best time to climb in Fontainebleau (Englisch)")}.</p>

    <h2>Anreise ohne Auto</h2>
    <p>Ab Paris Gare de Lyon bringt dich die Linie R ohne Umsteigen nach Melun (≈ ${P.min_melun} Min.), Bois-le-Roi (≈ ${P.min_bois} Min.) oder Fontainebleau-Avon (≈ ${P.min_avon} Min.). Dort übergeben wir dir dein Crashpad, und unser ${a("navette", "Shuttle (Englisch)")} fährt deine Gruppe zu den Blöcken, ab ${eur(P.navette)} hin und zurück für bis zu ${P.grimpeurs} Personen.</p>
    ${ctas({ label: "Crashpad buchen" })}
    ${related([["pilier", "Crashpad-Verleih Fontainebleau"], ["navette", "Shuttle (Englisch)"], ["spots", "Bouldergebiete (Englisch)"], ["fermetures", "Sperrungen (Englisch)"], ["faq", "FAQ (Englisch)"]], "Mehr dazu")}
  </div>
</section>`
});
