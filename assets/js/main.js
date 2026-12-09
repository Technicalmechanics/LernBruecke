(function () {
  "use strict";
  var EMAIL = "lernbruecke.sg@gmail.com";

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Schliessen" : "Menü";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menü";
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menü";
        toggle.focus();
      }
    });
  }

  // Bridge walker: skip the animation for people who prefer reduced motion
  var walker = document.getElementById("walker");
  var walk = document.getElementById("walk");
  if (walker && walk && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    walk.parentNode.removeChild(walk);
    walker.setAttribute("transform", "translate(600 90)");
  }

  // Request form: builds an e-mail in the visitor's own mail program
  var form = document.getElementById("anfrage");
  if (!form) return;
  var errorBox = document.getElementById("form-error");
  var statusBox = document.getElementById("form-status");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    errorBox.textContent = "";
    statusBox.textContent = "";

    var name = form.elements.name.value.trim();
    var mail = form.elements.email.value.trim();
    var klasse = form.elements.klasse.value;
    var missing = [];
    if (!name) missing.push({ el: form.elements.name, label: "Ihren Namen" });
    if (!mail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) missing.push({ el: form.elements.email, label: "eine gültige E-Mail-Adresse" });
    if (!klasse) missing.push({ el: form.elements.klasse, label: "die Klasse Ihres Kindes" });

    [form.elements.name, form.elements.email, form.elements.klasse].forEach(function (el) { el.removeAttribute("aria-invalid"); });
    if (missing.length) {
      missing.forEach(function (m) { m.el.setAttribute("aria-invalid", "true"); });
      errorBox.textContent = "Bitte ergänzen Sie " + missing.map(function (m) { return m.label; }).join(", ") + ".";
      missing[0].el.focus();
      return;
    }

    var faecher = Array.prototype.slice.call(form.querySelectorAll('input[name="fach"]:checked')).map(function (i) { return i.value; });
    var gruppe = (form.querySelector('input[name="gruppe"]:checked') || {}).value || "egal";
    var lines = [
      "Guten Tag",
      "",
      "Ich interessiere mich für einen Platz in der LernBrücke St. Gallen.",
      "",
      "Name: " + name,
      "E-Mail: " + mail,
      "Telefon: " + (form.elements.telefon.value.trim() || "-"),
      "Klasse des Kindes: " + klasse,
      "Fächer: " + (faecher.length ? faecher.join(", ") : "noch offen"),
      "Gewünschte Gruppe: " + gruppe,
      "",
      "Nachricht:",
      form.elements.nachricht.value.trim() || "-",
      "",
      "Freundliche Grüsse",
      name
    ];
    var href = "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent("Platzanfrage LernBrücke: " + klasse) +
      "&body=" + encodeURIComponent(lines.join("\n"));
    window.location.href = href;
    statusBox.textContent = "Ihr E-Mail-Programm sollte sich jetzt öffnen. Falls nicht, schreiben Sie direkt an " + EMAIL + ".";
  });
})();
