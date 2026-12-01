/*
 * BleauExpress — Réservation V1 (sans backend).
 * Module ISOLÉ : à remplacer plus tard par le vrai système (stock en temps réel).
 *
 * Entrées : <script id="be-booking-config" type="application/json"> (généré depuis data/tarifs.json :
 *           gares + prix, option, créneaux et suppléments, grille navette gare × destination)
 *           formulaires [data-booking-form] (dans <dialog id="be-booking"> et sur /contact/#reserver)
 *           liens [data-book] (data-station="melun"…, data-navette, data-dest="franchard"…) -> ouvrent le dialog
 * Sortie   : ouverture de WhatsApp (wa.me) avec un message structuré FR/EN + écran de confirmation.
 * Point d'extension : remplacer la fonction `send(request)` par un appel à l'API de réservation.
 */
(function () {
  "use strict";
  var cfgEl = document.getElementById("be-booking-config");
  if (!cfgEl) return;
  var CFG = JSON.parse(cfgEl.textContent);
  var FR = CFG.lang === "fr";
  var SEP = FR ? " : " : ": ";
  function num(n) {
    var v = Math.round(n * 100) / 100, s = v % 1 === 0 ? String(v) : v.toFixed(2);
    return FR ? s.replace(".", ",") : s;
  }
  var eur = function (n) { return FR ? num(n) + " €" : "€" + num(n); };
  var T = FR ? {
    head: "Réservation BleauExpress :", pads: "Crash pads", option: "Option brosse + topo", shuttle: "Navette",
    total: "Total estimé", perPerson: "soit {x} par personne", toConfirm: "prix à confirmer", plusConfirm: "+ navette à confirmer",
    days: "jours", day: "jour", until: "jusqu'au", duration: "Durée", shuttleFirst: "navette : 1 aller-retour le 1er jour (autres jours à préciser)",
    needDate: "Choisis une date.", needName: "Indique ton prénom.", needSomething: "Choisis au moins un crash pad ou la navette.",
    past: "La date est déjà passée.", onRequest: "supplément avant 7h à confirmer", none: "aucun", no: "non", yes: "oui",
    date: "Date", station: "Gare", out: "aller", back: "retour", climbers: "grimpeur(s)", dest: "spot",
    name: "Prénom", other: "autre spot (à préciser)", supp: "suppléments horaires", incl: "inclus", group: "pour le groupe, aller-retour",
    confirm: "Merci de me confirmer la disponibilité 🙏"
  } : {
    head: "BleauExpress booking:", pads: "Crash pads", option: "Brush + guidebook option", shuttle: "Shuttle",
    total: "Estimated total", perPerson: "i.e. {x} per person", toConfirm: "price to confirm", plusConfirm: "+ shuttle to confirm",
    days: "days", day: "day", until: "until", duration: "Duration", shuttleFirst: "shuttle: 1 return trip on day 1 (tell us if you need other days)",
    needDate: "Please pick a date.", needName: "Please enter your first name.", needSomething: "Choose at least one crash pad or the shuttle.",
    past: "This date is in the past.", onRequest: "before-7am supplement to confirm", none: "none", no: "no", yes: "yes",
    date: "Date", station: "Station", out: "outbound", back: "return", climbers: "climber(s)", dest: "area",
    name: "First name", other: "another area (tell us which)", supp: "time supplements", incl: "included", group: "per group, return trip",
    confirm: "Could you confirm availability? Thanks 🙏"
  };

  function find(arr, id) { for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i]; return null; }
  function station(id) { return find(CFG.stations, id) || CFG.stations[0]; }

  /* Lecture du formulaire -> objet « demande » (format réutilisable par le futur backend) */
  function read(form) {
    var f = form.elements, st = station(f.station.value);
    var r = {
      lang: CFG.lang, date: f.date.value, name: f.name.value.trim(),
      station: st.id, stationName: st.name, pads: parseInt(f.pads.value, 10) || 0,
      days: Math.min(Math.max(parseInt(f.days.value, 10) || 1, 1), CFG.maxDays || 7),
      option: f.option.checked, shuttle: f.shuttle.checked,
      dest: f.dest.value, out: f.out.value, back: f.back.value, climbers: parseInt(f.climbers.value, 10) || 1
    };
    r.padUnit = st.price + (r.days - 1) * (st.extra || 0); // 1er jour + jours supplémentaires
    r.padsPrice = r.pads * r.padUnit;
    r.optionPrice = r.option && r.pads > 0 ? CFG.option * r.days : 0;
    r.shuttlePrice = 0; r.shuttleKnown = true; r.onRequest = false;
    if (r.shuttle) {
      var d = find(CFG.dest, r.dest), so = find(CFG.slots.aller, r.out), sb = find(CFG.slots.retour, r.back);
      r.destName = d ? d.name : T.other;
      r.shuttleBase = d ? d.prix[st.id] : null;
      r.shuttleSupp = ((so && so.supplement) || 0) + ((sb && sb.supplement) || 0);
      r.onRequest = !!(so && so.surDemande);
      r.shuttleKnown = r.shuttleBase != null;
      r.shuttlePrice = (r.shuttleBase || 0) + r.shuttleSupp;
      r.outLabel = low(so ? so[CFG.lang] : r.out); r.backLabel = low(sb ? sb[CFG.lang] : r.back);
    }
    r.total = r.padsPrice + r.optionPrice + r.shuttlePrice;
    r.complete = r.shuttleKnown && !r.onRequest;
    r.perPerson = r.shuttle && r.climbers > 1 ? r.total / r.climbers : null;
    return r;
  }

  function shuttleText(r) {
    var p = r.shuttleKnown ? eur(r.shuttlePrice) + " " + T.group : T.toConfirm;
    if (r.shuttleKnown && r.shuttleSupp) p += " (" + T.supp + " +" + eur(r.shuttleSupp) + " " + T.incl + ")";
    if (r.onRequest) p += " · " + T.onRequest;
    return p;
  }
  function totalText(r) {
    var t = eur(r.total) + (r.shuttle && !r.shuttleKnown ? " " + T.plusConfirm : "");
    if (r.perPerson && r.shuttleKnown) t += " (" + T.perPerson.replace("{x}", eur(r.perPerson)) + ")";
    return t;
  }

  function render(form) {
    var r = read(form), out = form.querySelector("[data-total]"), lines = [];
    if (r.pads > 0) lines.push(T.pads + SEP + padsText(r));
    if (r.optionPrice) lines.push(T.option + SEP + "+" + eur(r.optionPrice) + (r.days > 1 ? " (" + r.days + " " + T.days + ")" : ""));
    if (r.shuttle) lines.push(T.shuttle + " (" + r.destName + ")" + SEP + shuttleText(r) + (r.days > 1 ? " · " + T.shuttleFirst : ""));
    out.innerHTML = lines.map(function (l) { return "<span>" + esc(l) + "</span>"; }).join("<br>") + (lines.length ? "<br>" : "") +
      "<strong>" + esc(T.total + SEP + totalText(r)) + "</strong>";
    return r;
  }
  function padsText(r) {
    return r.pads + " × " + eur(r.padUnit) + (r.days > 1 ? " (" + r.days + " " + T.days + SEP + eur(station(r.station).price) + " + " + (r.days - 1) + " × " + eur(station(r.station).extra) + ")" : "") + " = " + eur(r.padsPrice);
  }
  function addDays(iso, n) { var d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
  function low(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  /* Message WhatsApp structuré : commence toujours par « Réservation BleauExpress : » / « BleauExpress booking: » */
  function message(r) {
    var m = [T.head,
      "• " + T.date + SEP + formatDate(r.date),
      "• " + T.duration + SEP + (r.days > 1 ? r.days + " " + T.days + " (" + T.until + " " + formatDate(addDays(r.date, r.days - 1)) + ")" : "1 " + T.day),
      "• " + T.station + SEP + r.stationName,
      "• " + T.pads + SEP + (r.pads > 0 ? padsText(r) : T.none),
      "• " + T.option + SEP + (r.optionPrice ? T.yes + " (+" + eur(r.optionPrice) + ")" : T.no)];
    if (r.shuttle) {
      m.push("• " + T.shuttle + SEP + T.dest + " " + r.destName + ", " + T.out + " " + r.outLabel + ", " + T.back + " " + r.backLabel +
        ", " + r.climbers + " " + T.climbers + " · " + shuttleText(r) + (r.days > 1 ? " · " + T.shuttleFirst : ""));
    } else {
      m.push("• " + T.shuttle + SEP + T.no);
    }
    m.push("• " + T.total + SEP + totalText(r));
    m.push("• " + T.name + SEP + r.name);
    m.push("", T.confirm);
    return m.join("\n");
  }

  function formatDate(iso) {
    try { return new Date(iso + "T12:00:00").toLocaleDateString(FR ? "fr-FR" : "en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); }
    catch (e) { return iso; }
  }

  /* Envoi : V1 = WhatsApp. À remplacer par l'API du futur système de réservation. Renvoie le lien utilisé. */
  function send(r) {
    var link = CFG.wa + "?text=" + encodeURIComponent(message(r));
    window.open(link, "_blank", "noopener");
    return link;
  }

  function validate(r) {
    if (!r.date) return T.needDate;
    var today = new Date(); today.setHours(0, 0, 0, 0);
    if (new Date(r.date + "T12:00:00") < today) return T.past;
    if (!r.pads && !r.shuttle) return T.needSomething;
    if (!r.name) return T.needName;
    return "";
  }

  function showDone(form, on, link) {
    var fields = form.querySelector("[data-fields]"), done = form.querySelector("[data-done]");
    fields.hidden = on; done.hidden = !on;
    if (on) { done.querySelector("[data-reopen]").href = link; done.focus(); }
    else form.elements.date.focus();
  }

  function setup(form) {
    var d = form.elements.date, today = new Date();
    d.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    var toggle = form.querySelector("[data-shuttle-toggle]"), fs = form.querySelector("[data-shuttle-fields]");
    function syncShuttle() { fs.disabled = !toggle.checked; fs.hidden = !toggle.checked; }
    toggle.addEventListener("change", syncShuttle);
    form.addEventListener("input", function () { render(form); });
    form.addEventListener("change", function () { render(form); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var r = render(form), err = validate(r), box = form.querySelector("[data-error]");
      box.hidden = !err; box.textContent = err;
      if (!err) showDone(form, true, send(r));
    });
    form.querySelector("[data-edit]").addEventListener("click", function () { showDone(form, false); });
    syncShuttle(); render(form);
  }

  var forms = document.querySelectorAll("[data-booking-form]");
  for (var i = 0; i < forms.length; i++) setup(forms[i]);

  var dlg = document.getElementById("be-booking");
  if (!dlg || typeof dlg.showModal !== "function") return; // sans <dialog> : les liens mènent à /contact/#reserver
  var dform = dlg.querySelector("[data-booking-form]");
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-book]");
    if (!a) return;
    e.preventDefault();
    showDone(dform, false);
    if (a.dataset.station) dform.elements.station.value = a.dataset.station;
    if (a.hasAttribute("data-navette") || a.dataset.dest) { dform.elements.shuttle.checked = true; dform.elements.shuttle.dispatchEvent(new Event("change", { bubbles: true })); }
    if (a.dataset.dest) dform.elements.dest.value = a.dataset.dest;
    render(dform);
    dlg.showModal();
    dform.elements.date.focus();
  });
  dlg.querySelector("[data-close]").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
})();
