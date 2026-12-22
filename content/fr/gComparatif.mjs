export default ({ P, a, eur, mark, figure, ctas, related, guideCards }) => ({
  title: "Louer un crash pad à Paris ou en gare : comparatif",
  description: "Magasin de sport, salle d'escalade, loueur sur place ou retrait en gare : transport, prix, caution, horaires, les critères pour louer ton crash pad.",
  h1: "Louer un crash pad à Paris ou en gare : comparatif",
  crumb: "Paris ou en gare ?",
  crumbs: [["guides", "Guides"]],
  article: { published: "2026-12-22" },
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("black", "G")} Guide · bien choisir sa location</p>
      <h1>Louer un crash pad à Paris ou en gare : comparatif</h1>
      <p class="lead">Pour grimper à Bleau avec un pad de location, il y a en gros quatre solutions. Aucune n'est la meilleure pour tout le monde : tout dépend de ton moyen de transport, de tes horaires et de la durée de ton séjour. Voici comment trancher.</p>
      <p><strong>Pour être transparent :</strong> BleauExpress loue des pads avec retrait en gare, c'est l'une des quatre options. On te dit aussi quand une autre te conviendra mieux.</p>
    </div>
    ${figure("crash-pad-pied-de-bloc-bleau", "Crash pad de location déplié au pied d'un bloc de grès à Fontainebleau", "", { sizes: "(min-width: 900px) 440px, 100vw", eager: true })}
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Les quatre options</h2>
    <h3>1. Le magasin de sport</h3>
    <p>Certains magasins proposent du matériel à la location. L'intérêt : tu vois le pad, et tu peux compléter ton équipement au passage. Le point à surveiller : les horaires d'ouverture. Pour grimper le dimanche, il faut souvent s'organiser dès la veille, et le retour doit lui aussi tomber sur un jour ouvré.</p>
    <h3>2. La salle d'escalade parisienne</h3>
    <p>Pratique si tu y grimpes déjà : demande à l'accueil si la location de crash pads pour l'extérieur existe, et à quelles conditions. Mais le pad part de Paris, et c'est toi qui le portes.</p>
    <h3>3. Le loueur sur place, près de la forêt</h3>
    <p>Une bonne solution si tu viens en voiture ou si tu dors dans le coin. Sans voiture, vérifie la distance entre la gare et le point de retrait, puis entre le point de retrait et les blocs.</p>
    <h3>4. Le retrait en gare</h3>
    <p>Le pad t'attend à la descente du train. C'est ce que fait BleauExpress à Melun, Bois-le-Roi et Fontainebleau-Avon. Le revers : c'est uniquement sur réservation, avec un petit stock de ${P.pads} pads.</p>

    <h2>Le tableau pour comparer</h2>
    <div class="topo-scroll"><table class="data">
      <thead><tr><th>Option</th><th>Transport du pad</th><th>À vérifier</th><th>Idéal si…</th></tr></thead>
      <tbody>
        <tr><th scope="row">Magasin de sport</th><td>À ta charge depuis le magasin</td><td>Horaires, jour de retour, caution</td><td>Tu as une voiture et tu t'équipes</td></tr>
        <tr><th scope="row">Salle parisienne</th><td>À ta charge depuis Paris</td><td>Location possible en extérieur, durée, caution</td><td>Tu y grimpes déjà et tu pars en voiture</td></tr>
        <tr><th scope="row">Loueur sur place</th><td>À ta charge depuis le point de retrait</td><td>Distance à la gare et aux blocs</td><td>Tu es en voiture ou tu dors près de la forêt</td></tr>
        <tr><th scope="row">Retrait en gare</th><td>Aucun avant la gare d'arrivée</td><td>Disponibilité, heure du rendez-vous</td><td>Tu viens en train</td></tr>
      </tbody>
    </table></div>
  </div>
</section>

<section class="band">
  <div class="wrap narrow prose">
    <h2>Les quatre critères qui comptent</h2>
    <h3>Le transport</h3>
    <p>C'est le critère que tout le monde oublie. Un pad plié reste encombrant : dans une voiture, aucun souci ; dans un métro bondé, c'est une autre histoire, surtout s'il en faut deux ou trois. Compte aussi le trajet du soir et celui du retour.</p>
    <h3>Le prix, au complet</h3>
    <p>Compare le coût total, pas seulement le tarif affiché : durée minimale, jour de retrait et de retour comptés ou non, sangle comprise ou en plus. Chez nous, la première journée coûte ${eur(P.melun)} à Melun, ${eur(P.bois)} à Bois-le-Roi et ${eur(P.avon)} à Fontainebleau-Avon, sangle incluse ; chaque jour en plus coûte de ${eur(P.supp_melun)} à ${eur(P.supp_avon)}.</p>
    <h3>La caution</h3>
    <p>Demande son montant et sa forme (chèque, empreinte de carte, espèces) et ce qui se passe en cas de pad abîmé. Chez BleauExpress, il n'y a pas de caution en argent : une pièce d'identité suffit au retrait.</p>
    <h3>Les horaires et l'annulation</h3>
    <p>À Bleau, c'est la météo qui décide. Vérifie que tu peux annuler ou décaler s'il pleut, et que les horaires collent à une vraie journée de grimpe. Chez nous, le rendez-vous se cale entre 8h et 20h, 7j/7, et l'annulation est gratuite par simple message.</p>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Alors, que choisir ?</h2>
    <ul>
      <li><strong>Tu viens en train :</strong> le retrait en gare t'évite de porter le pad dans Paris. Tout est expliqué sur la page ${a("paris", "location de crash pad depuis Paris")}.</li>
      <li><strong>Tu viens en voiture :</strong> les quatre options se valent côté transport. Compare le prix total, la caution et les horaires.</li>
      <li><strong>Tu grimpes toutes les semaines à Bleau :</strong> l'achat finit par devenir intéressant, si tu as la place de stocker le pad.</li>
      <li><strong>Vous êtes un groupe :</strong> commence par le ${a("gPads", "nombre de crash pads")} qu'il vous faut, puis vérifie qu'ils sont tous disponibles le même jour.</li>
    </ul>
    <p>Et une fois à la gare, il reste à rejoindre les blocs : la ${a("navette", "navette escalade")} s'en charge, pads compris, dès ${eur(P.navette)} l'aller-retour pour le groupe. Les prix et les conditions de location sont sur la page ${a("pilier", "location de crash pad à Fontainebleau")}.</p>
    ${ctas({ label: "Réserver un pad en gare" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <h2 class="h-small">À lire aussi</h2>
    ${guideCards("gComparatif")}
    ${related([["paris", "Crash pad depuis Paris"], ["pilier", "Location crash pad Fontainebleau"], ["navette", "Navette escalade"], ["faq", "FAQ"]])}
  </div>
</section>`
});
