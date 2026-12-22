export default ({ a, ext, mark, figure, icon, ctas, related }) => ({
  title: "Grimper responsable à Bleau : les bons gestes",
  description: "Grès humide, magnésie, brosse, port du crash pad, déchets : les règles pour grimper à Fontainebleau en respectant la forêt et l'esprit bleausard.",
  h1: "Grimper responsable à Bleau",
  crumb: "Grimper responsable",
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${mark("orange", "!")} Forêt fragile · esprit bleausard</p>
      <h1>Grimper responsable à Bleau : les règles d'or en forêt</h1>
      <p class="lead">Le grès de Fontainebleau est unique et fragile, et la forêt est un espace naturel protégé. Quelques gestes simples suffisent pour que les blocs restent beaux pour les prochaines générations de grimpeurs.</p>
    </div>
    ${figure("crash-pad-bloc-gres-foret", "Crash pad posé à plat au pied d'un bloc de grès, sur le sable de la forêt de Fontainebleau", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="spot-list">
      <div class="spot-item"><h3>${mark("red", "1")} Pas de grimpe sur grès humide</h3><p>Mouillé, le grès perd sa résistance : les prises cassent et le bloc est abîmé pour toujours. Après la pluie, on attend que le rocher sèche, même si c'est frustrant.</p></div>
      <div class="spot-item"><h3>${mark("orange", "2")} Reste sur les zones balisées</h3><p>Grimpe sur les sites et circuits balisés, entretenus par le ${ext("https://www.cosiroc.fr/", "COSIROC")} en lien avec l'${ext("https://www.onf.fr/", "ONF")}. Certaines zones sont protégées : on les respecte. À vérifier avant de partir : ${a("fermetures", "fermetures et risque incendie")}.</p></div>
      <div class="spot-item"><h3>${mark("blue", "3")} Porte ton crash pad, ne le traîne pas</h3><p>Traîner un pad arrache la végétation et creuse le sol au pied des blocs. Nos pads ont une sangle de portage : sur le dos, toujours.</p></div>
      <div class="spot-item"><h3>${mark("black", "4")} Une brosse souple, jamais métallique</h3><p>Nettoie les prises avec une brosse à poils souples. Une brosse métallique raye et use le grès. Notre option brosse + topo te fournit la bonne.</p></div>
      <div class="spot-item"><h3>${mark("white", "5")} Peu de magnésie</h3><p>La magnésie s'accumule et bouche le grain du rocher. Utilise-en peu, et brosse les traces avant de partir.</p></div>
      <div class="spot-item"><h3>${mark("red", "6")} Pas de déchets, pas de bivouac</h3><p>On repart avec tout ce qu'on a apporté, y compris les mégots et les bouts de strap. Le bivouac et les feux sont interdits en forêt.</p></div>
      <div class="spot-item"><h3>${mark("orange", "7")} Stationnement interdit après 22h</h3><p>Les parkings de la forêt sont interdits au stationnement après 22h. Encore une bonne raison de venir en train et en navette.</p></div>
      <div class="spot-item"><h3>${mark("blue", "8")} Discrétion pour la faune</h3><p>La forêt est habitée. Parle doucement et laisse l'enceinte à la maison : les animaux de la forêt te remercieront.</p></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("black", "B")}<h2>L'esprit bleausard</h2></div>
      <p>Bleau a une longue histoire : celle des grimpeurs du ${ext("https://fr.wikipedia.org/wiki/Groupe_de_Bleau", "Groupe de Bleau")}, qui venaient s'entraîner ici pour la montagne, puis celle des circuits balisés nés au ${a("spots", "Bas Cuvier")} en 1947. Cet esprit, c'est le jeu, le partage des méthodes et le respect du rocher.</p>
      <p>Venir sans voiture fait aussi partie de la démarche : moins de voitures sur les parkings de la forêt, moins de bruit, moins de pollution. C'est le sens de BleauExpress : le train jusqu'à la gare, puis la ${a("navette", "navette")} et la ${a("pilier", "location de crash pad")} pour le reste.</p>
    </div>
    ${figure("foret-de-pins-et-blocs-bleau", "Grands pins et blocs de grès dans la forêt de Fontainebleau", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
  </div>
  <div class="wrap">
    ${related([["spots", "Spots d'escalade"], ["faq", "FAQ"], ["ressources", "Ressources"], ["mission", "Notre mission"], ["gDebuter", "Débuter le bloc à Bleau"]])}
  </div>
</section>`
});
