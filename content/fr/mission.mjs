export default ({ a, mark, figure, ctas, related }) => ({
  title: "Notre mission : grimper à Bleau sans voiture",
  description: "BleauExpress est né d'un constat de grimpeur : venir à Fontainebleau sans voiture ni crash pad, c'est galère. Voici pourquoi et comment on t'aide.",
  h1: "Notre mission",
  crumb: "Notre mission",
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("orange", "♥")} L'histoire de BleauExpress</p>
      <h1>Notre mission : rendre Bleau accessible sans voiture</h1>
      <p class="lead">Je suis grimpeur et j'habite près de la gare de Melun. La forêt de Fontainebleau est à deux pas, et pourtant y aller sans voiture et sans crash pad a longtemps été un casse-tête.</p>
      <p>Porter un pad dans le train, chercher comment rejoindre un site depuis la gare, renoncer à un spot parce qu'il est trop loin à pied… Beaucoup de grimpeurs parisiens et étrangers connaissent ça. Certains finissent par ne jamais venir, ou viennent sans pad et grimpent sans protection.</p>
      <p>BleauExpress est né de là : <strong>apporter le crash pad à la gare</strong> et <strong>emmener les grimpeurs au pied des blocs</strong>, pour que n'importe qui puisse venir grimper à Bleau en train.</p>
    </div>
    ${figure("grimpeur-de-dos-bloc-fontainebleau", "Grimpeur de dos face à un bloc de grès en forêt de Fontainebleau", "", { cls: "tall", sizes: "(min-width: 900px) 440px, 100vw" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="steps">
      <div class="step"><div><h3>${mark("orange", "1")} Pour tout le monde</h3><p>Débutants qui découvrent le bloc, confirmés qui enchaînent les circuits, touristes de passage à Paris : la forêt est à tous.</p></div></div>
      <div class="step"><div><h3>${mark("blue", "2")} Sans voiture</h3><p>Le train jusqu'à Melun, Bois-le-Roi ou Fontainebleau-Avon, puis le pad et la navette. Moins de voitures en forêt, c'est mieux pour tout le monde.</p></div></div>
      <div class="step"><div><h3>${mark("red", "3")} Dans le respect de Bleau</h3><p>Grès fragile, faune discrète, esprit bleausard : on transmet les bons gestes à chaque location. ${a("responsable", "Grimper responsable")}.</p></div></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap prose">
    <h2>Qui je suis</h2>
    <p>Je m'appelle Matteo, je suis grimpeur et j'habite à côté de la gare de Melun, au nord de la forêt. BleauExpress, c'est moi : je réponds aux messages, j'apporte les pads en gare et je conduis la navette. Quand tu demandes un conseil de spot, tu parles à quelqu'un qui grimpe ici, pas à un standard.</p>
    <p>Je tiens à deux choses. La première : te dire franchement quand il vaut mieux ne pas venir, parce que le grès est humide ou qu'un secteur est fermé. Dans ce cas on reporte ou on annule, sans frais. La seconde : afficher tous les prix sur le site, sans surprise à l'arrivée.</p>
    <h2>Concrètement</h2>
    <p>On propose deux services, simples et complémentaires :</p>
    <ul>
      <li>la ${a("pilier", "location de crash pad à Fontainebleau")}, à la journée, avec retrait en gare ;</li>
      <li>la ${a("navette", "navette escalade")}, de la gare au pied des blocs, pour ton groupe uniquement.</li>
    </ul>
    <p>BleauExpress est une petite structure : un grimpeur, quelques crash pads et une navette. C'est pour ça qu'on te demande de réserver à l'avance, et c'est aussi ce qui permet un vrai contact, des conseils de spots et de l'adaptation à ta journée.</p>
    <p>On soutient aussi les producteurs du coin : BleauExpress est relais de vente du ${a("verger", "Verger d'Ulysse")}, un verger en agrobiologie de Samois-sur-Seine.</p>
    <h2>Comment se passe une journée avec BleauExpress</h2>
    <p>Tu envoies ta demande sur WhatsApp, je confirme les pads, l'heure et le point de rendez-vous. On se retrouve à la gare de ${a("melun", "Melun")}, de ${a("boisleroi", "Bois-le-Roi")} ou de ${a("avon", "Fontainebleau-Avon")}, entre 8h et 20h, 7j/7. Tu montres une pièce d'identité, tu prends ton pad, et si tu as réservé la navette je te dépose au pied des blocs. Le soir, je te ramène à ton train, et le retour des pads se cale par message. Le détail, étape par étape, est sur la page ${a("contact", "contact et réservation")}.</p>
    <h2>Et la forêt dans tout ça ?</h2>
    <p>Amener du monde en forêt donne une responsabilité. La navette ne va que sur les ${a("spots", "spots ouverts")}, et on suit de près les ${a("fermetures", "fermetures")} décidées après les incendies de juillet 2026. On ne grimpe jamais sur du grès mouillé, on porte les pads au lieu de les traîner, et on repart avec ses déchets.</p>
    ${ctas({ label: "Réserver" })}
    ${related([["pilier", "Location crash pad Fontainebleau"], ["navette", "Navette"], ["verger", "Le Verger d'Ulysse"], ["contact", "Contact"]])}
  </div>
</section>`
});
