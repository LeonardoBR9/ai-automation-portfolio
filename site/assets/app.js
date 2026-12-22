/* Utilitários comuns das demos. Respostas do servidor são SEMPRE inseridas com textContent. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var MODES = { offline: 1, maintenance: 1, online: 1 };

  function cfg(name) {
    var all = window.DEMO_CONFIG || {};
    var c = all[name] || {};
    return { status: MODES[c.status] ? c.status : "offline", endpoint: typeof c.endpoint === "string" ? c.endpoint : "" };
  }

  function session() {
    var k = "proll-demo-session";
    try {
      var v = sessionStorage.getItem(k);
      if (!v) {
        v = (self.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
        v = v.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40);
        sessionStorage.setItem(k, v);
      }
      return v;
    } catch (e) { return "anon" + Math.random().toString(16).slice(2, 12); }
  }

  function post(endpoint, body) {
    var ctrl = new AbortController();
    var to = setTimeout(function () { ctrl.abort(); }, 90000);
    return fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
      signal: ctrl.signal, credentials: "omit", mode: "cors", cache: "no-store" })
      .then(function (r) {
        return r.json().catch(function () { return { ok: false, error: "Resposta inválida do servidor." }; })
          .then(function (j) {
            if (!j || typeof j !== "object") { j = { ok: false, error: "Resposta inválida do servidor." }; }
            if (r.status === 429 && !j.error) { j.ok = false; j.error = "Muitas tentativas. Aguarde um pouco e tente de novo."; }
            if (r.status === 403 && !j.error) { j.ok = false; j.error = "Esta demo não está liberada no momento."; }
            return j;
          });
      })
      .catch(function () { return { ok: false, error: "Não foi possível contatar a demo agora." }; })
      .then(function (j) { clearTimeout(to); return j; });
  }

  /* Aplica o modo: offline/maintenance -> aviso visível, controles desativados, NENHUMA chamada de rede. */
  function applyMode(name) {
    var c = cfg(name);
    var banner = $("mode-banner");
    if (banner && c.status !== "online") {
      banner.hidden = false;
      banner.className = "banner " + c.status;
      banner.textContent = c.status === "maintenance"
        ? "Esta demo está em manutenção. Volte em breve."
        : "Esta demo está temporariamente offline. A página mostra apenas a descrição; nenhum dado é enviado.";
    }
    if (c.status !== "online") {
      document.querySelectorAll("[data-needs-online]").forEach(function (el) { el.disabled = true; });
    }
    return c;
  }

  function badges() {
    document.querySelectorAll("[data-demo-status]").forEach(function (el) {
      var s = cfg(el.getAttribute("data-demo-status")).status;
      el.setAttribute("data-status", s);
      var label = el.getAttribute("data-label") || "";
      el.textContent = (label ? label + ": " : "") + (s === "online" ? "online" : s === "maintenance" ? "em manutenção" : "offline");
    });
  }

  window.DemoApp = { $: $, cfg: cfg, session: session, post: post, applyMode: applyMode, badges: badges,
    status: function (t) { var el = $("status"); if (el) { el.textContent = t || ""; } } };
  document.addEventListener("DOMContentLoaded", badges);
})();
