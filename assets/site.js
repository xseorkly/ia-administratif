/* IA administrative 2.0 — comportements communs (aucun envoi de données) */
(function () {
  "use strict";
  var body = document.body;
  // Sommaire latéral
  window.toggleNav = function (force) {
    var open = typeof force === "boolean" ? force : !body.classList.contains("nav-open");
    body.classList.toggle("nav-open", open);
    var b = document.querySelector(".menu-btn");
    if (b) b.setAttribute("aria-expanded", open ? "true" : "false");
  };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggleNav(false); });
  document.querySelectorAll("aside#sommaire nav a").forEach(function (a) { a.addEventListener("click", function () { toggleNav(false); }); });

  // Boutons « Copier »
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var el = document.getElementById(b.getAttribute("data-copy"));
      if (!el) return;
      var txt = el.innerText;
      var done = function () { var t = b.textContent; b.textContent = "Copié ✓"; setTimeout(function () { b.textContent = t; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, function () { fallback(txt); done(); });
      else { fallback(txt); done(); }
    });
  });
  function fallback(txt) {
    var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {} ta.remove();
  }

  // Chronomètres
  document.querySelectorAll(".timer").forEach(function (t) {
    var total = parseInt(t.getAttribute("data-min"), 10) * 60, left = total, id = null;
    var out = t.querySelector("b"), btn = t.querySelector("button");
    var fmt = function (s) { var m = Math.floor(Math.abs(s) / 60), r = Math.abs(s) % 60; return (s < 0 ? "+" : "") + m + ":" + (r < 10 ? "0" : "") + r; };
    out.textContent = fmt(left);
    btn.addEventListener("click", function () {
      if (id) { clearInterval(id); id = null; btn.textContent = "Reprendre"; t.classList.remove("run"); return; }
      t.classList.add("run"); btn.textContent = "Pause";
      id = setInterval(function () { left--; out.textContent = fmt(left); if (left <= 0) t.classList.add("done"); }, 1000);
    });
  });

  // Tout déplier / replier
  document.querySelectorAll("[data-fold]").forEach(function (b) {
    b.addEventListener("click", function () {
      var open = b.getAttribute("data-fold") === "open";
      document.querySelectorAll("details.fold").forEach(function (d) { d.open = open; });
    });
  });

  // Autocontrôle (mémorisé sur cet appareil uniquement)
  document.querySelectorAll(".autocontrole").forEach(function (box) {
    var key = "iaadm2-" + (box.getAttribute("data-key") || location.pathname);
    var inputs = box.querySelectorAll("input[type=checkbox]");
    var bar = box.querySelector(".progress span");
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) {}
    var upd = function () {
      var n = 0; inputs.forEach(function (i) { if (i.checked) n++; });
      if (bar) bar.style.width = (inputs.length ? (100 * n / inputs.length) : 0) + "%";
    };
    inputs.forEach(function (i, k) {
      i.checked = !!saved[k];
      i.addEventListener("change", function () {
        saved[k] = i.checked; try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {} upd();
      });
    });
    upd();
  });
})();
