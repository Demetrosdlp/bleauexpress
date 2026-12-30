/*
 * BleauExpress — Réservation V2 « planning de séjour » (sans backend).
 * Module ISOLÉ : à remplacer plus tard par le vrai système (stock en temps réel).
 *
 * Entrées : <script id="be-booking-config" type="application/json"> (généré depuis data/tarifs.json :
 *           gares, prix, option, horaires et suppléments navette, grille gare × spot, remise forfait
 *           et depuis data/desk.json : promos en cours, jours de fermeture)
 *           formulaires [data-booking-form] (dans <dialog id="be-booking"> et sur /contact/#reserver)
 *           liens [data-book] (data-station="melun"…, data-navette, data-dest="franchard"…) -> ouvrent le dialog
 * Étapes   : formulaire -> récap (texte exact du message) -> WhatsApp -> confirmation.
 * Copie    : `send(request)` envoie aussi la demande au relais Google (BleauExpress Desk la relève), sans jamais bloquer WhatsApp.
 */
(function () {
  "use strict";
  var cfgEl = document.getElementById("be-booking-config");
  if (!cfgEl) return;
  var CFG = JSON.parse(cfgEl.textContent);
  var FR = CFG.lang === "fr";
  var SEP = FR ? " : " : ": ";
  var MAX = CFG.maxDays;
  var PRESETS = { day: [1, 1], weekend: [2, 2], stay: [3, MAX], custom: [1, MAX] };

  var T = FR ? {
    wd: ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."],
    mo: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
    hello: "Salut Matteo ! 👋", want: "Je voudrais réserver avec BleauExpress :",
    arrival: "Arrivée", ret: "Retour", station: "Gare", around: "vers", hourTbc: "heure à confirmer",
    pads: "Crash pads", pad1: "pad", padN: "pads", day1: "jour", dayN: "jours", option: "Brosse + topo", yes: "oui", no: "non",
    shuttle: "Navette", planning: "Planning", dep: "départ", back: "retour",
    modes: { pads: "pads seuls", shuttle: "navette seule", both: "pads + navette", rest: "repos" },
    modesUi: { pads: "Pads seuls", shuttle: "Navette seule", both: "Pads + navette", rest: "Repos (pas de grimpe)" },
    total: "Total estimé", ie: "soit", per: "/ pers.", perLong: "par personne", dPads: "pads", dOption: "topo", dShuttle: "navette", dDiscount: "remise", promo: "Promo",
    on: { pads: "sur les pads", navette: "sur la navette", tout: "sur les pads et la navette" }, each: { pads: "par pad et par jour", navette: "par trajet navette", tout: "par pad et par jour, et par trajet navette" },
    closedDay: "Fermé", closedList: "Jours de fermeture : ",
    plusShuttle: "navette à confirmer", plusEarly: "supplément avant {h} à confirmer", onRequest: "sur demande",
    climber1: "grimpeur", climberN: "grimpeurs", ref: "Réf.", confirm: "Merci de me confirmer la dispo 🙏",
    shut: "fermé", openOnly: "secteurs ouverts uniquement", otherHelp: "Les secteurs fermés par arrêté ne sont pas desservis.", other: "autre spot", otherUi: "Autre spot, prix à confirmer", choose: "Choisis un spot", unknown: "Je ne sais pas encore",
    dayNo: "Jour", dest: "Spot", outUi: "Départ vers les blocs", backUi: "Retour à la gare", what: "Ce jour-là",
    copy: "Copier sur les jours suivants", copied: "Copié ✓", kept: "pads gardés", early: "départ avant {h}", late: "retour après {h}",
    std: "Horaires standards : départs {a}, retours {b}.", pickSpot: "spot à choisir",
    e: {
      date: "Choisis ta date d'arrivée.", past: "La date d'arrivée est déjà passée.", order: "Le retour doit être le jour de l'arrivée ou après.",
      max: "Un séjour fait " + MAX + " jours maximum. Pour plus long, écris-moi.", pads: "On loue " + CFG.maxPads + " crash pads au maximum.",
      nothing: "Choisis des pads ou la navette pour au moins un jour.", climbers: "Indique le nombre de grimpeurs.",
      tooMany: "La navette prend " + CFG.maxClimbers + " grimpeurs maximum. Réduis le groupe ou choisis « Pads seuls ».",
      dest: "Choisis le spot de la navette", hours: "L'heure de retour de la navette doit être après le départ",
      before: "La navette ne peut pas partir avant ton arrivée en gare", after: "La navette revient après ton heure de retour",
      retHour: "L'heure de retour doit être après l'heure d'arrivée.", closed: "BleauExpress est fermé ce jour-là, choisis une autre date", name: "Indique ton prénom."
    }
  } : {
    wd: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    mo: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    hello: "Hi Matteo! 👋", want: "I'd like to book with BleauExpress:",
    arrival: "Arrival", ret: "Return", station: "Station", around: "around", hourTbc: "time to confirm",
    pads: "Crash pads", pad1: "pad", padN: "pads", day1: "day", dayN: "days", option: "Brush + guidebook", yes: "yes", no: "no",
    shuttle: "Shuttle", planning: "Schedule", dep: "departure", back: "return",
    modes: { pads: "pads only", shuttle: "shuttle only", both: "pads + shuttle", rest: "rest day" },
    modesUi: { pads: "Pads only", shuttle: "Shuttle only", both: "Pads + shuttle", rest: "Rest day (no climbing)" },
    total: "Estimated total", ie: "i.e.", per: "/ person", perLong: "per person", dPads: "pads", dOption: "guidebook", dShuttle: "shuttle", dDiscount: "discount", promo: "Promo",
    on: { pads: "on pads", navette: "on the shuttle", tout: "on pads and the shuttle" }, each: { pads: "per pad per day", navette: "per shuttle trip", tout: "per pad per day and per shuttle trip" },
    closedDay: "Closed", closedList: "Closed on: ",
    plusShuttle: "shuttle to confirm", plusEarly: "before-{h} supplement to confirm", onRequest: "on request",
    climber1: "climber", climberN: "climbers", ref: "Ref.", confirm: "Could you confirm availability? 🙏",
    shut: "closed", openOnly: "open sectors only", otherHelp: "We don't drive to areas closed by official order.", other: "another area", otherUi: "Another area, price to confirm", choose: "Choose an area", unknown: "I don't know yet",
    dayNo: "Day", dest: "Area", outUi: "Departure to the boulders", backUi: "Return to the station", what: "On this day",
    copy: "Copy to the following days", copied: "Copied ✓", kept: "pads kept", early: "departure before {h}", late: "return after {h}",
    std: "Standard times: departures {a}, returns {b}.", pickSpot: "area to choose",
    e: {
      date: "Please pick your arrival date.", past: "The arrival date is in the past.", order: "Your return must be on or after your arrival day.",
      max: "A stay is " + MAX + " days at most. For longer, message me.", pads: "We rent " + CFG.maxPads + " crash pads at most.",
      nothing: "Choose pads or the shuttle for at least one day.", climbers: "Enter the number of climbers.",
      tooMany: "The shuttle takes " + CFG.maxClimbers + " climbers at most. Reduce the group or choose \"Pads only\".",
      dest: "Choose the shuttle area", hours: "The shuttle return must be after its departure",
      before: "The shuttle can't leave before you arrive at the station", after: "The shuttle gets back after your return time",
      retHour: "Your return time must be after your arrival time.", closed: "BleauExpress is closed on that day, please pick another date", name: "Please enter your first name."
    }
  };

  /* ---------- Utilitaires ---------- */
  function num(n) {
    var v = Math.round(n * 100) / 100, s = v % 1 === 0 ? String(v) : v.toFixed(2);
    return FR ? s.replace(".", ",") : s;
  }
  function eur(n) { return FR ? num(n) + " €" : "€" + num(n); }
  function plural(n, one, many) { return n + " " + (n > 1 ? many : one); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function find(arr, id) { for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i]; return null; }
  function min(h) { return h ? +h.slice(0, 2) * 60 + +h.slice(3) : null; } // "09:30" -> 570
  function hour(h) { // "09:30" -> 9h30 / 9:30am
    var H = +h.slice(0, 2), M = h.slice(3);
    return FR ? H + "h" + M : (H % 12 || 12) + ":" + M + (H < 12 ? "am" : "pm");
  }
  function hourShort(h) { return hour(h).replace(FR ? /h00$/ : /:00/, FR ? "h" : ""); }
  /* Dates en ISO « AAAA-MM-JJ », calculées en UTC : aucun décalage de fuseau ni d'heure d'été */
  function utc(iso) { return Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10)); }
  function isIso(s) { return /^\d{4}-\d{2}-\d{2}$/.test(s); }
  function addDays(iso, n) { return new Date(utc(iso) + n * 864e5).toISOString().slice(0, 10); }
  function diff(a, b) { return Math.round((utc(b) - utc(a)) / 864e5); }
  function weekday(iso) { return new Date(utc(iso)).getUTCDay(); }
  function isClosed(iso) { return CFG.closed.indexOf(iso) >= 0; }
  function today() { var d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
  function dayLabel(iso) { return T.wd[weekday(iso)] + " " + +iso.slice(8); }                 // sam. 10
  function dateLabel(iso) { return dayLabel(iso) + " " + T.mo[+iso.slice(5, 7) - 1]; }         // sam. 10 janv.
  function cleanName(s) { // retire la mise en forme WhatsApp et les demi-émojis (encodeURIComponent planterait)
    return s.replace(/[*_~`]/g, "").replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/g, "$1").replace(/\s+/g, " ").trim();
  }
  /* fin de la référence : lettre + chiffre + lettre ou chiffre (K7P), sans signes qui se confondent (0 O 1 I L).
     Tiré une fois par formulaire : une demande corrigée garde sa référence. */
  function newCode() {
    var A = "ABCDEFGHJKMNPQRSTUVWXYZ", N = "23456789", v = [Math.random(), Math.random(), Math.random()];
    try { v = [].map.call(window.crypto.getRandomValues(new Uint32Array(3)), function (x) { return x / 4294967296; }); } catch (e) { /* vieux navigateur */ }
    var pick = function (s, x) { return s.charAt(Math.floor(x * s.length)); };
    return pick(A, v[0]) + pick(N, v[1]) + pick(A + N, v[2]);
  }
  function reference(iso, name, code) {
    var n = name.replace(/œ/gi, "oe").replace(/æ/gi, "ae").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toUpperCase().replace(/[^A-Z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return "BX-" + iso.slice(5, 7) + iso.slice(8, 10) + (n ? "-" + n : "") + "-" + code;
  }

  /* ---------- Lecture du formulaire -> objet « demande » (format réutilisable par le futur backend) ---------- */
  function read(form, S) {
    var f = form.elements, st = find(CFG.stations, f.station.value) || CFG.stations[0];
    var arr = isIso(f.date.value) ? f.date.value : "", n = S.days.length;
    var r = {
      lang: CFG.lang, name: cleanName(f.name.value), station: st.id, stationName: st.name,
      arrival: { date: arr, time: f.arrTime.value }, ret: { date: arr ? addDays(arr, n - 1) : "", time: f.retTime.value },
      climbers: parseInt(f.climbers.value, 10) || 0, pads: parseInt(f.pads.value, 10) || 0, days: [],
      padDays: 0, padsPrice: 0, optionPrice: 0, shuttlePrice: 0, shuttleDays: 0, unknownPrice: false, onRequest: false
    };
    var first = -1, last = -1;
    S.days.forEach(function (d, i) {
      var date = arr ? addDays(arr, i) : "", closed = isClosed(date);
      var mode = closed ? "rest" : effective(d.mode, r.pads);
      var day = { date: date, closed: closed, mode: mode, pads: mode === "pads" || mode === "both", shuttle: null, padsPrice: 0, optionPrice: 0 };
      if (day.pads) { if (first < 0) first = i; last = i; }
      if (mode === "shuttle" || mode === "both") {
        var spot = find(CFG.dest, d.dest), H = CFG.hours, out = min(d.out), back = min(d.back);
        var s = { dest: d.dest, destName: spot ? spot.court : T.other, out: d.out, back: d.back, base: spot ? spot.prix[st.id] : null };
        s.onRequest = out !== null && out < min(H.requestBefore);
        s.early = out !== null && !s.onRequest && out < min(H.earlyBefore) ? H.early : 0;
        s.late = back !== null && back > min(H.lateAfter) ? H.late : 0;
        s.price = (s.base || 0) + s.early + s.late;
        day.shuttle = s; r.shuttleDays++; r.shuttlePrice += s.price;
        if (s.base === null) r.unknownPrice = true;
        if (s.onRequest) r.onRequest = true;
      }
      r.days.push(day);
    });
    r.option = f.option.checked && first >= 0;
    if (first >= 0) { // location continue, du 1er au dernier jour avec pads, repos compris
      r.padDays = last - first + 1;
      for (var i = first; i <= last; i++) {
        r.days[i].rented = true;
        r.days[i].padsPrice = r.pads * (i === first ? st.price : st.extra);
        r.days[i].optionPrice = r.option ? CFG.option : 0;
        r.padsPrice += r.days[i].padsPrice; r.optionPrice += r.days[i].optionPrice;
      }
    }
    var sub = r.padsPrice + r.optionPrice + r.shuttlePrice;
    r.discount = CFG.discount > 0 && n >= CFG.discountMinDays ? Math.round(sub * CFG.discount) / 100 : 0;
    /* une seule remise à la fois : la promo ou le forfait le plus avantageux, jamais de cumul */
    r.promo = null;
    CFG.promos.forEach(function (p) {
      var off = promoOff(p, r, st);
      if (off > 0 && (off > r.discount || (off === r.discount && !r.promo))) { r.discount = off; r.promo = p; }
    });
    r.total = Math.round((sub - r.discount) * 100) / 100;
    r.complete = !r.unknownPrice && !r.onRequest;
    r.perPerson = r.climbers > 1 && r.complete && r.total > 0 ? r.total / r.climbers : null;
    r.ref = arr ? reference(arr, r.name, S.code) : "";
    return r;
  }
  /* Réduction d'une promo : seulement les jours du séjour compris dans ses dates et ses jours de semaine.
     En € : par pad et par jour, et par trajet navette. L'option brosse + topo et les suppléments horaires n'en profitent pas. */
  function promoOff(p, r, st) {
    if (r.days.length < p.sejourMin) return 0;
    var off = 0, cut = function (price) { return p.unite === "%" ? price * p.valeur / 100 : Math.min(p.valeur, price); };
    r.days.forEach(function (d) {
      if (!d.date || d.date < p.debut || d.date > p.fin || p.jours.indexOf((weekday(d.date) + 6) % 7) < 0) return;
      if (p.cible !== "navette" && d.rented) off += r.pads * cut(d.padsPrice / r.pads);
      if (p.cible !== "pads" && d.shuttle && d.shuttle.base) off += cut(d.shuttle.base);
    });
    return Math.round(off * 100) / 100;
  }
  function promoText(r) {
    var p = r.promo, v = p.unite === "%" ? num(p.valeur) + (FR ? " %" : "%") + " " + T.on[p.cible] : eur(p.valeur) + " " + T.each[p.cible];
    return SEP + "−" + v + " (−" + eur(r.discount) + ")";
  }
  /* 0 pad : les choix « pads » n'ont plus de sens, mais on garde l'intention si le client remet des pads */
  function effective(mode, pads) { return pads > 0 ? mode : mode === "both" ? "shuttle" : mode === "pads" ? "rest" : mode; }

  function totalText(r) {
    var early = T.plusEarly.replace("{h}", hourShort(CFG.hours.requestBefore));
    var plus = r.unknownPrice ? T.plusShuttle : r.onRequest ? early : "";
    if (!plus) return eur(r.total);
    return r.total > 0 ? eur(r.total) + " + " + plus : plus;
  }

  /* ---------- Message WhatsApp ---------- */
  function message(r) {
    var b = function (s) { return "*" + s + "*"; };
    var at = function (t) { return t ? " " + T.around + " " + hour(t) : " · " + T.hourTbc; };
    var time = function (label, t, req) { return label + (t ? " ~" + hour(t) + (req ? " (" + T.onRequest + ")" : "") : SEP + T.hourTbc); };
    var times = function (s) { return time(T.dep, s.out, s.onRequest) + " · " + time(T.back, s.back); };
    var single = r.days.length === 1, hasPads = r.padDays > 0;
    var m = [T.hello, T.want, "",
      "📅 " + b(T.arrival) + SEP + dateLabel(r.arrival.date) + at(r.arrival.time),
      "🏁 " + b(T.ret) + SEP + dateLabel(r.ret.date) + at(r.ret.time),
      "🚉 " + b(T.station) + SEP + r.stationName, "",
      "🧗 " + b(T.pads) + SEP + (hasPads ? plural(r.pads, T.pad1, T.padN) + " · " + plural(r.padDays, T.day1, T.dayN) : T.no)];
    if (hasPads) m.push("🧹 " + b(T.option) + SEP + (r.option ? T.yes : T.no));
    if (single) {
      var s = r.days[0].shuttle;
      m.push("🚐 " + b(T.shuttle) + SEP + (s ? s.destName + " · " + times(s) : T.no));
    } else {
      m.push("", "🗓️ " + b(T.planning));
      r.days.forEach(function (d) {
        m.push(b(cap(dayLabel(d.date))) + " · " + T.modes[d.mode] + (d.shuttle ? " → " + d.shuttle.destName : ""));
        if (d.shuttle) m.push("      " + times(d.shuttle));
      });
    }
    m.push("", "💶 " + b(T.total + SEP + totalText(r)));
    if (r.promo) m.push("🏷️ " + b(T.promo + " " + r.promo.nom) + promoText(r));
    var det = [];
    if (r.perPerson) det.push(T.ie + " " + eur(r.perPerson) + " " + T.per);
    if (r.padsPrice) det.push(T.dPads + " " + eur(r.padsPrice));
    if (r.optionPrice) det.push(T.dOption + " " + eur(r.optionPrice));
    if (r.shuttlePrice) det.push(T.dShuttle + " " + eur(r.shuttlePrice));
    if (r.discount && !r.promo) det.push(T.dDiscount + " −" + eur(r.discount));
    /* un seul poste et un seul grimpeur : le total suffit */
    if (det.length > 1 || (det.length && r.climbers > 1)) m.push("_" + det.join(" · ") + "_");
    m.push("", r.name + " · " + plural(r.climbers, T.climber1, T.climberN), "_" + T.ref + " " + r.ref + "_", T.confirm);
    return m.join("\n");
  }
  /* api.whatsapp.com et pas wa.me : la redirection de wa.me remplace les émojis par « � » */
  function waLink(r) { return CFG.waSend + "&text=" + encodeURIComponent(message(r)); }
  /* Envoi : le lien WhatsApp (href) s'ouvre normalement, toujours. En plus, copie de la demande vers la feuille Google privée
     (data/site.json → copieDemandes ; vide = pas de copie). En arrière-plan : un échec ne se voit pas et ne bloque rien.
     trap = champ piège invisible, rempli seulement par les robots. */
  var sent = "";
  function send(r, trap) {
    try {
      var m = message(r);
      if (!CFG.copy || trap || m === sent || !window.fetch) return;
      sent = m;
      fetch(CFG.copy, {
        method: "POST", mode: "no-cors", credentials: "omit", keepalive: true, headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          action: "demande", ref: r.ref, prenom: r.name, grimpeurs: r.climbers, arrivee: r.arrival.date, h_arrivee: r.arrival.time,
          retour: r.ret.date, h_retour: r.ret.time, gare: r.stationName, pads: r.padDays ? r.pads : 0, topo: r.option,
          navette: r.days.filter(function (d) { return d.shuttle; }).map(function (d) { return d.date + " " + d.shuttle.destName + " " + (d.shuttle.out || "?") + "-" + (d.shuttle.back || "?"); }).join(" ; "),
          total: totalText(r), langue: document.documentElement.lang || CFG.lang, message: m, website: ""
        })
      }).catch(function () { sent = ""; });
    } catch (e) { /* WhatsApp s'ouvre quand même */ }
  }

  /* Récap : même texte que le message ; les signes * et _ restent dans le texte mais sont masqués, avec gras et italique */
  function bubble(el, text) {
    el.innerHTML = esc(text).replace(/([*_])([^*_\n]+)\1/g, function (m, c, t) {
      var k = '<span class="bk-mk">' + c + "</span>", tag = c === "*" ? "strong" : "em";
      return "<" + tag + ">" + k + t + k + "</" + tag + ">";
    });
  }

  /* ---------- Contrôles : renvoie { msg, el, live } ou null ; live = à montrer sans attendre l'envoi ---------- */
  function validate(r, form, S) {
    var f = form.elements, E = T.e, i, d, s, el;
    var err = function (msg, el, live) { return { msg: msg, el: el, live: !!live }; };
    if (S.retErr) return err(E[S.retErr], f.retDate, true);
    if (r.arrival.date && r.arrival.date < today()) return err(E.past, f.date, true);
    if (isClosed(r.arrival.date)) return err(E.closed + " (" + dateLabel(r.arrival.date) + ").", f.date, true);
    if (isClosed(r.ret.date)) return err(E.closed + " (" + dateLabel(r.ret.date) + ").", f.retDate, true);
    if (r.shuttleDays && r.climbers > CFG.maxClimbers) return err(E.tooMany, f.climbers, true);
    if (r.pads > CFG.maxPads) return err(E.pads, f.pads, true);
    if (r.days.length > MAX) return err(E.max, f.retDate, true);
    if (r.days.length === 1 && r.arrival.time && r.ret.time && min(r.ret.time) <= min(r.arrival.time)) return err(E.retHour, f.retTime, true);
    for (i = 0; i < r.days.length; i++) {
      d = r.days[i]; s = d.shuttle; el = S.rows[i];
      if (!s) continue;
      var where = " (" + (d.date ? dateLabel(d.date) : T.dayNo + " " + (i + 1)) + ").";
      if (s.out && s.back && min(s.back) <= min(s.out)) return err(E.hours + where, el.back, true);
      if (i === 0 && s.out && r.arrival.time && min(s.out) < min(r.arrival.time)) return err(E.before + where, el.out, true);
      /* dernière heure de la liste = « 20h ou plus tard » : pas d'erreur */
      if (i === r.days.length - 1 && s.back && r.ret.time && r.ret.time !== CFG.hours.stationList.split("-")[1] && min(s.back) > min(r.ret.time)) return err(E.after + where, el.back, true);
    }
    if (!r.padDays && !r.shuttleDays) return err(E.nothing, S.rows[0].mode, true);
    if (!r.arrival.date) return err(E.date, f.date);
    for (i = 0; i < r.days.length; i++) {
      d = r.days[i];
      if (d.shuttle && !d.shuttle.dest) return err(E.dest + " (" + dateLabel(d.date) + ").", S.rows[i].dest);
    }
    if (r.climbers < 1) return err(E.climbers, f.climbers);
    if (!r.name) return err(E.name, f.name);
    return null;
  }

  /* ---------- Affichage ---------- */
  function options(list) { return list.map(function (o) { return '<option value="' + o[0] + '">' + esc(o[1]) + "</option>"; }).join(""); }
  function hourOptions(range) {
    var p = range.split("-"), out = [["", T.unknown]];
    for (var t = min(p[0]); t <= min(p[1]); t += CFG.hours.step) {
      var h = ("0" + Math.floor(t / 60)).slice(-2) + ":" + ("0" + t % 60).slice(-2);
      out.push([h, hour(h)]);
    }
    return options(out);
  }
  function stdText() {
    var fmt = function (l) { return l.map(function (x) { return x.split("-").map(hourShort).join("–"); }).join(" / "); };
    var H = CFG.hours;
    return T.std.replace("{a}", fmt(H.stdOut)).replace("{b}", fmt(H.stdBack)) + " " +
      cap(T.early.replace("{h}", hourShort(H.earlyBefore))) + SEP + "+" + eur(H.early) + ", " +
      T.late.replace("{h}", hourShort(H.lateAfter)) + SEP + "+" + eur(H.late) + ", " +
      T.early.replace("{h}", hourShort(H.requestBefore)) + SEP + T.onRequest + ".";
  }
  function destOptions(stationId) {
    var h = '<option value="">' + T.choose + "</option>", sect = null;
    CFG.dest.forEach(function (d) {
      if (d.secteur !== sect) { h += (sect === null ? "" : "</optgroup>") + '<optgroup label="' + (FR ? "Secteur " : "Zone ") + d.secteur + '">'; sect = d.secteur; }
      /* spots fermés (data/foret.json) : visibles mais impossibles à choisir */
      h += '<option value="' + d.id + '"' + (d.ferme ? " disabled" : "") + ">" + esc(d.name + (d.partie && !d.ferme ? " · " + T.openOnly : "") + " · " + (d.ferme ? T.shut : eur(d.prix[stationId]))) + "</option>";
      if (d.partie) h += '<option value="" disabled>' + esc(d.partie + " · " + T.shut) + "</option>";
    });
    return h + "</optgroup>" + '<option value="autre">' + T.otherUi + "</option>";
  }

  function makeRow() {
    var el = document.createElement("fieldset");
    el.className = "bk-day";
    el.innerHTML = "<legend></legend>" +
      "<label>" + T.what + '<select data-k="mode">' + options(["pads", "shuttle", "both", "rest"].map(function (m) { return [m, T.modesUi[m]]; })) + "</select></label>" +
      '<div class="bk-day-nav" hidden><label>' + T.dest + '<select data-k="dest"></select></label><p class="bk-hint" data-other hidden>' + T.otherHelp + "</p>" +
      '<div class="bk-grid"><label>' + T.outUi + '<select data-k="out">' + hourOptions(CFG.hours.outList) + "</select></label>" +
      "<label>" + T.backUi + '<select data-k="back">' + hourOptions(CFG.hours.backList) + "</select></label></div>" +
      '<p class="bk-hint">' + esc(stdText()) + "</p></div>" +
      '<button type="button" class="bk-edit bk-copy">' + T.copy + "</button>";
    var q = function (s) { return el.querySelector(s); };
    return { el: el, legend: q("legend"), mode: q('[data-k="mode"]'), dest: q('[data-k="dest"]'), out: q('[data-k="out"]'), back: q('[data-k="back"]'), nav: q(".bk-day-nav"), other: q("[data-other]"), copy: q(".bk-copy"), station: "" };
  }

  function detailHtml(r) {
    var h = r.days.map(function (d, i) {
      var p = [], sum = d.padsPrice + d.optionPrice;
      if (d.rented) p.push((d.pads ? T.dPads : T.kept) + " " + r.pads + " × " + eur(d.padsPrice / r.pads));
      if (d.optionPrice) p.push(T.dOption + " " + eur(d.optionPrice));
      if (d.shuttle) {
        var s = d.shuttle, sup = []; sum += s.price;
        if (s.early) sup.push(T.early.replace("{h}", hourShort(CFG.hours.earlyBefore)) + " +" + eur(s.early));
        if (s.late) sup.push(T.late.replace("{h}", hourShort(CFG.hours.lateAfter)) + " +" + eur(s.late));
        if (s.onRequest) sup.push(T.plusEarly.replace("{h}", hourShort(CFG.hours.requestBefore)));
        p.push(T.dShuttle + " " + (s.base === null ? "(" + (s.dest ? T.other + ", " + T.plusShuttle.replace(/^\S+ /, "") : T.pickSpot) + ")" : s.destName + " " + eur(s.base)) + (sup.length ? " (" + sup.join(", ") + ")" : ""));
      }
      if (!p.length) p.push(T.modes.rest);
      return "<li><span><b>" + esc(d.date ? cap(dateLabel(d.date)) : T.dayNo + " " + (i + 1)) + "</b> " + esc(p.join(" · ")) + "</span><b>" + esc(eur(sum)) + "</b></li>";
    }).join("");
    if (r.discount) h += "<li><span>" + esc(r.promo ? "🏷️ " + T.promo + " " + r.promo.nom + promoText(r).replace(/ \([^)]*\)$/, "") : cap(T.dDiscount) + " " + num(CFG.discount) + (FR ? " %" : "%")) + "</span><b>−" + esc(eur(r.discount)) + "</b></li>";
    return h;
  }

  function setup(form) {
    var f = form.elements, $ = function (s) { return form.querySelector(s); };
    var S = { days: [], rows: [], preset: "day", retErr: "", tried: false, code: newCode() };
    var box = $("[data-planning]"), presets = form.querySelectorAll("[data-preset]");
    var review = $("[data-review]"), errBox = $("[data-error]"), current = null;

    f.date.min = today();
    var closed = CFG.closed.filter(function (d) { return d >= today(); }).sort();
    if (closed.length) { // une période s'écrit « sam. 2 janv. → mar. 5 janv. »
      var runs = [];
      closed.forEach(function (d) { var l = runs[runs.length - 1]; if (l && addDays(l[1], 1) === d) l[1] = d; else runs.push([d, d]); });
      $("[data-closed]").textContent = T.closedList + runs.map(function (x) { return dateLabel(x[0]) + (x[1] > x[0] ? " → " + dateLabel(x[1]) : ""); }).join(", ");
      $("[data-closed]").hidden = false;
    }
    f.arrTime.innerHTML = f.retTime.innerHTML = hourOptions(CFG.hours.stationList);

    function setLength(n) {
      while (S.days.length > n) { S.days.pop(); box.removeChild(S.rows.pop().el); }
      while (S.days.length < n) {
        var row = makeRow();
        S.days.push({ mode: "pads", dest: "", out: "", back: "" }); S.rows.push(row); box.appendChild(row.el);
      }
      var p = PRESETS[S.preset];
      if (n < p[0] || n > p[1]) S.preset = "custom";
      S.retErr = "";
      syncReturn();
    }
    function syncReturn() { f.retDate.value = isIso(f.date.value) ? addDays(f.date.value, S.days.length - 1) : ""; }

    function render() {
      var r = current = read(form, S), n = S.days.length;
      f.retDate.min = r.arrival.date || today();
      f.retDate.max = r.arrival.date ? addDays(r.arrival.date, MAX - 1) : "";
      S.rows.forEach(function (row, i) {
        var d = S.days[i], day = r.days[i];
        row.el.classList.toggle("bk-closed", day.closed); row.mode.disabled = day.closed;
        row.mode.options[3].textContent = day.closed ? T.closedDay : T.modesUi.rest;
        row.legend.textContent = day.date ? cap(dateLabel(day.date)) : T.dayNo + " " + (i + 1);
        if (row.station !== r.station) { row.station = r.station; row.dest.innerHTML = destOptions(r.station); }
        [].forEach.call(row.mode.options, function (o) { o.disabled = !r.pads && (o.value === "pads" || o.value === "both"); });
        row.mode.value = day.mode; row.dest.value = d.dest; row.out.value = d.out; row.back.value = d.back;
        row.nav.hidden = !day.shuttle;
        row.other.hidden = !(CFG.spotsFermes && d.dest === "autre");
        row.copy.hidden = i === n - 1;
      });
      [].forEach.call(presets, function (b) { b.setAttribute("aria-pressed", String(b.dataset.preset === S.preset)); });
      $("[data-add]").hidden = n >= MAX;
      $("[data-remove]").hidden = n < 2;
      $("[data-detail]").innerHTML = detailHtml(r);
      $("[data-total]").textContent = T.total + SEP + totalText(r);
      $("[data-per]").textContent = r.perPerson ? T.ie + " " + eur(r.perPerson) + " " + T.perLong : "";
      var e = validate(r, form, S), show = e && (e.live || S.tried);
      errBox.hidden = !show; errBox.textContent = show ? e.msg : "";
      review.disabled = !r.padDays && !r.shuttleDays;
      return e;
    }

    function step(name) { // fields | recap | done
      ["fields", "recap", "done"].forEach(function (k) { $("[data-" + k + "]").hidden = k !== name; });
      if (name !== "fields") { var p = $("[data-" + name + "]"); p.focus({ preventScroll: true }); (form.closest("dialog") || form).scrollIntoView({ block: "start" }); if (form.closest("dialog")) form.closest("dialog").scrollTop = 0; }
    }

    function onChange(e) {
      var t = e.target, k = t.dataset.k;
      if (k) {
        S.rows.forEach(function (row, i) { if (row.el.contains(t)) S.days[i][k] = t.value; });
      } else if (t === f.date) {
        S.retErr = ""; syncReturn();
      } else if (t === f.retDate && isIso(t.value)) {
        if (!isIso(f.date.value)) f.date.value = addDays(t.value, 1 - S.days.length);
        else {
          var n = diff(f.date.value, t.value) + 1;
          if (n < 1) S.retErr = "order"; else if (n > MAX) S.retErr = "max"; else setLength(n);
        }
      }
      render();
    }
    form.addEventListener("change", onChange);
    form.addEventListener("input", function (e) { if (e.target === f.name || e.target === f.climbers) render(); });

    form.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.preset) {
        var p = PRESETS[S.preset = b.dataset.preset];
        if (S.preset === "weekend" && !isIso(f.date.value)) f.date.value = addDays(today(), (6 - weekday(today())) || 7); // samedi prochain
        setLength(Math.min(Math.max(S.days.length, p[0]), p[1]));
        render();
      } else if (b.hasAttribute("data-add")) {
        setLength(S.days.length + 1); render(); S.rows[S.rows.length - 1].mode.focus();
      } else if (b.hasAttribute("data-remove")) {
        setLength(S.days.length - 1); render();
        if (b.hidden) $("[data-add]").focus();
      } else if (b.classList.contains("bk-copy")) {
        var i = 0; while (S.rows[i].copy !== b) i++;
        for (var j = i + 1; j < S.days.length; j++) S.days[j] = { mode: S.days[i].mode, dest: S.days[i].dest, out: S.days[i].out, back: S.days[i].back };
        render();
        b.textContent = T.copied; setTimeout(function () { b.textContent = T.copy; }, 1500);
      } else if (b.hasAttribute("data-edit")) {
        step("fields"); f.date.focus();
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      S.tried = true;
      var err = render();
      if (err) { err.el.focus(); return; }
      bubble($("[data-message]"), message(current));
      $("[data-send]").href = $("[data-reopen]").href = waLink(current);
      step("recap");
    });
    $("[data-send]").addEventListener("click", function (e) {
      send(current, f.website && f.website.value);
      document.dispatchEvent(new CustomEvent("bleau:whatsapp"));
      setTimeout(function () { step("done"); }, 0);
    });

    setLength(1); render();
    return {
      open: function (o) { // ouverture depuis un lien [data-book]
        step("fields");
        if (o.station) f.station.value = o.station;
        if (o.shuttle) S.days[0].mode = "both";
        if (o.dest && !(find(CFG.dest, o.dest) || {}).ferme) S.days[0].dest = o.dest;
        render();
      },
      focus: function () { $('[aria-pressed="true"]').focus(); }
    };
  }

  var api = null, dlg = document.getElementById("be-booking");
  [].forEach.call(document.querySelectorAll("[data-booking-form]"), function (form) {
    var a = setup(form);
    if (dlg && dlg.contains(form)) api = a;
  });

  if (!api || typeof dlg.showModal !== "function") return; // sans <dialog> : les liens mènent à /contact/#reserver
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-book]");
    if (!a) return;
    e.preventDefault();
    api.open({ station: a.dataset.station, dest: a.dataset.dest, shuttle: a.hasAttribute("data-navette") || !!a.dataset.dest });
    dlg.showModal();
    api.focus();
  });
  dlg.querySelector("[data-close]").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
})();
