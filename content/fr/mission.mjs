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
    <h2>Concrètement</h2>
    <p>On propose deux services, simples et complémentaires :</p>
    <ul>
      <li>la ${a("pilier", "location de crash pad à Fontainebleau")}, à la journée, avec retrait en gare ;</li>
      <li>la ${a("navette", "navette escalade")}, de la gare au pied des blocs, pour ton groupe uniquement.</li>
    </ul>
    <p>BleauExpress est une petite structure : un grimpeur, quelques crash pads et une navette. C'est pour ça qu'on te demande de réserver à l'avance, et c'est aussi ce qui permet un vrai contact, des conseils de spots et de l'adaptation à ta journée.</p>
    <p>On soutient aussi les producteurs du coin : BleauExpress est relais de vente du ${a("verger", "Verger d'Ulysse")}, un verger en agrobiologie de Samois-sur-Seine.</p>
    ${ctas({ label: "Réserver" })}
    ${related([["pilier", "Location crash pad Fontainebleau"], ["navette", "Navette"], ["verger", "Le Verger d'Ulysse"], ["contact", "Contact"]])}
  </div>
</section>`
});
