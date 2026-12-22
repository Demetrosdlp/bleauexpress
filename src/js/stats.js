/*
 * BleauExpress — mesure d'audience GoatCounter, sans cookie ni stockage sur l'appareil.
 * Chargé seulement si data/desk.json → goatcounter est rempli. Trois événements, comptés UNE fois par visiteur (8 h) :
 * « visiteur » (une page ouverte), « clic-reserver » (bouton Réserver), « message-whatsapp » (envoi vers WhatsApp).
 */
(function () {
  "use strict";
  var code = document.currentScript.dataset.code, attente = [];
  function evenement(nom) {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: nom, title: nom, event: true });
    else attente.push(nom);
  }
  var s = document.createElement("script");
  s.async = true; s.src = "https://gc.zgo.at/count.js"; s.dataset.goatcounter = "https://" + code + ".goatcounter.com/count";
  s.onload = function () { attente.splice(0).forEach(evenement); };
  document.head.appendChild(s);
  evenement("visiteur");
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-book]")) evenement("clic-reserver"); }, true);
  document.addEventListener("bleau:whatsapp", function () { evenement("message-whatsapp"); });
})();
