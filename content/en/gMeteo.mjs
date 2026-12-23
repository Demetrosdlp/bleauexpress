export default ({ P, a, ext, eur, mark, figure, ctas, related, guideCards }) => ({
  title: "Best time to climb in Fontainebleau: weather & seasons",
  description: "Autumn, winter, spring or summer: when to go bouldering in Fontainebleau, how to tell if the sandstone is dry, and why you never climb on wet rock.",
  h1: "Best time to climb in Fontainebleau: weather, seasons, dry rock",
  crumb: "Best time to climb",
  crumbs: [["guides", "Guides"]],
  article: { published: "2026-12-22" },
  body: `
<section class="page-head">
  <div class="wrap grid">
    <div class="prose">
      <p class="kicker">${mark("black", "G")} Guide · weather and seasons</p>
      <h1>Best time to climb in Fontainebleau: weather, seasons, dry rock</h1>
      <p class="lead">You can climb in Font all year round, on one condition: the rock has to be dry. Spring and autumn are the safest bets, winter has some superb days, and summer is for early mornings and shade.</p>
    </div>
    ${figure("foret-de-fontainebleau-rochers", "Dry sandstone boulders beside a sandy path in the Fontainebleau forest", "", { sizes: "(min-width: 900px) 440px, 100vw", eager: true })}
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>Rule number one: never on wet sandstone</h2>
    <p>Fontainebleau sandstone is porous: it soaks up water. When it's wet it loses some of its strength, and a hold can snap under normal body weight. The damage is permanent, for you and for everyone who comes after you.</p>
    <div class="callout warn"><p><strong>If in doubt, don't climb.</strong> Rock that looks dry on the surface can still be damp inside. Waiting costs you a day; a broken hold can't be repaired.</p></div>

    <h2>How long should you wait after rain?</h2>
    <p>There's no single answer. It depends on how much it rained, the wind, the sun, the temperature and the spot itself. Some pointers:</p>
    <ul>
      <li><strong>Quicker to dry:</strong> open boulders that catch the sun and the wind.</li>
      <li><strong>Slow to dry:</strong> boulders under trees, in hollows, facing north or covered in moss.</li>
      <li><strong>In winter,</strong> cold, damp air slows everything down. Rock can stay wet for days without another drop of rain.</li>
      <li><strong>A sheltered overhang</strong> isn't always dry: water can seep through the rock.</li>
    </ul>

    <h2>How to tell if the rock is dry</h2>
    <ol>
      <li><strong>Look at the colour.</strong> Damp sandstone is darker than dry sandstone.</li>
      <li><strong>Touch several holds,</strong> including deep pockets and undercuts. If they feel cold and clammy, wait.</li>
      <li><strong>Check the ground.</strong> If the sand below the boulder is soaked, be suspicious.</li>
      <li><strong>Try another boulder or area,</strong> or move your session to another day.</li>
    </ol>
  </div>
</section>

<section class="band">
  <div class="wrap narrow prose">
    <h2>Font, season by season</h2>
    <h3>Autumn</h3>
    <p>A classic season: the air cools down and friction gets excellent. Days are shorter, so start early. Once the long spells of rain arrive, boulders under the trees take longer to dry.</p>
    <h3>Winter</h3>
    <p>On a cold, dry, sunny day, friction is as good as it gets. You have to earn it, though: it gets dark early and the rock dries slowly. Aim for sunny boulders, and pack a down jacket and a hot drink.</p>
    <h3>Spring</h3>
    <p>The other great season, with mild temperatures and longer days. Weekends are popular, so book your crash pad ahead.</p>
    <h3>Summer</h3>
    <p>In the heat, hands sweat and friction drops. Climb early or late, choose shaded areas, carry plenty of water and watch out for thunderstorms. In dry spells, access to the forest can be restricted or banned because of the fire risk: check our ${a("fermetures", "closures and fire risk")} page before you travel.</p>
  </div>
</section>

<section>
  <div class="wrap narrow prose">
    <h2>What to check before you go</h2>
    <ul>
      <li>${ext("https://meteofrance.com/previsions-meteo-france/fontainebleau/77300", "Météo-France forecast for Fontainebleau")} (in French): look at the days before your trip too, not just the day itself.</li>
      <li>${ext("https://bleau.info", "bleau.info")}: the database of areas and boulders, to find an open or shaded spot and see whether it's closed.</li>
    </ul>
    <p>We don't publish forecasts ourselves: the weather changes too fast, and only an up-to-date source is worth trusting.</p>

    <h2>What if the weather turns after you've booked?</h2>
    <p>No stress. If it rains or the sandstone is damp, we reschedule or cancel at no cost, for both ${a("pilier", "crash pad rental")} and the ${a("navette", "shuttle")}. Just send a message. So you can plan your trip early (from ${eur(P.min)}/day) and make the final call the day before.</p>
    <p>For the rest of the local ethics, read our ${a("responsable", "responsible climbing rules")}.</p>
    ${ctas({ label: "Book my crash pad" })}
  </div>
</section>

<section class="band">
  <div class="wrap">
    <h2 class="h-small">Read also</h2>
    ${guideCards("gMeteo")}
    ${related([["fermetures", "Closures and fire risk"], ["responsable", "Responsible climbing"], ["spots", "Fontainebleau bouldering"], ["faq", "FAQ"]])}
  </div>
</section>`
});
