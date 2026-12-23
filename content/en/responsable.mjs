export default ({ a, ext, mark, figure, related }) => ({
  title: "Responsible bouldering in Fontainebleau",
  description: "Wet sandstone, chalk, brushing, carrying your pad, waste: the essential rules to climb in Fontainebleau while respecting the forest and local ethics.",
  h1: "Responsible bouldering in Fontainebleau",
  crumb: "Responsible climbing",
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div>
      <p class="kicker">${mark("orange", "!")} Fragile forest · local ethics</p>
      <h1>Responsible bouldering in Fontainebleau</h1>
      <p class="lead">Fontainebleau sandstone is unique and fragile, and the forest is a protected natural area. A few simple habits keep the boulders beautiful for the next generations of climbers.</p>
    </div>
    ${figure("crash-pad-bloc-gres-foret", "Crash pad lying flat at the foot of a sandstone boulder on the sand of the Fontainebleau forest", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="spot-list">
      <div class="spot-item"><h3>${mark("red", "1")} Never climb on wet sandstone</h3><p>When wet, sandstone loses its strength: holds break and the boulder is damaged forever. After rain, wait for the rock to dry, however frustrating that is.</p></div>
      <div class="spot-item"><h3>${mark("orange", "2")} Stick to marked areas</h3><p>Climb on the marked areas and circuits maintained by ${ext("https://www.cosiroc.fr/", "COSIROC")} together with the ${ext("https://www.onf.fr/", "ONF")} (French forestry office). Some zones are protected: please respect them. Before you go, check ${a("fermetures", "closures and fire risk")}.</p></div>
      <div class="spot-item"><h3>${mark("blue", "3")} Carry your pad, don't drag it</h3><p>Dragging a pad tears up plants and erodes the ground at the foot of the boulders. Our pads have a carry strap: on your back, always.</p></div>
      <div class="spot-item"><h3>${mark("black", "4")} Soft brush, never a wire one</h3><p>Clean holds with a soft-bristle brush. Wire brushes scratch and wear the sandstone. Our brush + guidebook option gives you the right one.</p></div>
      <div class="spot-item"><h3>${mark("white", "5")} Go easy on chalk</h3><p>Chalk builds up and clogs the grain of the rock. Use a little, and brush off your tick marks before you leave.</p></div>
      <div class="spot-item"><h3>${mark("red", "6")} No litter, no camping</h3><p>Take everything home, including cigarette butts and bits of tape. Bivouacs and fires are not allowed in the forest.</p></div>
      <div class="spot-item"><h3>${mark("orange", "7")} No parking after 10pm</h3><p>Parking in the forest car parks is not allowed after 10pm. One more reason to come by train and shuttle.</p></div>
      <div class="spot-item"><h3>${mark("blue", "8")} Keep it quiet for wildlife</h3><p>The forest is home to many animals. Keep your voice down and leave the speaker at home.</p></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap two">
    <div class="prose">
      <div class="sec-h">${mark("black", "B")}<h2>The "Bleausard" spirit</h2></div>
      <p>Font has a long history: the climbers of the ${ext("https://fr.wikipedia.org/wiki/Groupe_de_Bleau", "Groupe de Bleau")}, who trained here for the mountains, then the marked circuits born at ${a("spots", "Bas Cuvier")} in 1947. That spirit is about play, sharing beta and respecting the rock.</p>
      <p>Coming without a car is part of it too: fewer cars in forest car parks, less noise, less pollution. That's what BleauExpress is about: the train to the station, then the ${a("navette", "shuttle")} and a ${a("pilier", "crash pad rental")} for the rest.</p>
    </div>
    ${figure("foret-de-pins-et-blocs-bleau", "Tall pine trees and sandstone boulders in the Fontainebleau forest", "", { sizes: "(min-width: 900px) 440px, 100vw" })}
  </div>
  <div class="wrap">
    ${related([["spots", "Fontainebleau bouldering"], ["faq", "FAQ"], ["ressources", "Resources"], ["mission", "Our mission"], ["gDebuter", "First time bouldering in Fontainebleau"]])}
  </div>
</section>`
});
