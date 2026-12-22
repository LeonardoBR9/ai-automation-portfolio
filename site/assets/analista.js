(function () {
  "use strict";
  var A = window.DemoApp, $ = A.$, csvText = null, MAX = 1048576;
  var conf = A.applyMode("analista");
  var online = conf.status === "online";

  function setCsv(text, label) { csvText = text; $("csv-info").textContent = label; }

  document.querySelectorAll("[data-sample]").forEach(function (b) {
    b.addEventListener("click", function () {
      var name = b.getAttribute("data-sample");
      var text = (window.DEMO_SAMPLES || {})[name];
      if (typeof text !== "string") { A.status("Exemplo indisponível."); return; }
      setCsv(text, "Exemplo sintético: " + name + ".csv (" + (text.split("\n").length - 2) + " linhas)");
      A.status("");
    });
  });

  $("csv-file").addEventListener("change", function (e) {
    var f = e.target.files[0];
    if (!f) { return; }
    if (f.size > MAX) { setCsv(null, "Arquivo acima de 1 MiB."); return; }
    f.arrayBuffer().then(function (buf) {
      try {
        var t = new TextDecoder("utf-8", { fatal: true }).decode(buf);
        setCsv(t, f.name + " (" + Math.round(f.size / 1024) + " KiB)");
      } catch (err) { setCsv(null, "O arquivo precisa estar em UTF-8."); }
    });
  });

  function cell(tag, text) { var c = document.createElement(tag); c.textContent = text == null ? "" : String(text); return c; }

  function render(j) {
    $("r-explanation").textContent = j.explanation || "";
    $("r-sql").textContent = j.sql || "";
    $("r-py").textContent = j.python_code || "";
    var ch = j.chart || {};
    var ok = typeof ch.png_base64 === "string" && ch.png_base64.length < 1500000 && /^[A-Za-z0-9+\/=]+$/.test(ch.png_base64);
    $("r-chart-wrap").hidden = !ok;
    if (ok) {
      $("r-chart").src = "data:image/png;base64," + ch.png_base64;
      $("r-chart").alt = "Gráfico: " + (ch.title || "");
      $("r-chart-cap").textContent = ch.title || "";
    }
    var t = $("r-table"); t.textContent = "";
    var head = document.createElement("tr");
    (j.columns || []).forEach(function (c) { head.appendChild(cell("th", c)); });
    var th = document.createElement("thead"); th.appendChild(head); t.appendChild(th);
    var tb = document.createElement("tbody");
    (j.rows || []).forEach(function (r) {
      var tr = document.createElement("tr");
      r.forEach(function (v) { tr.appendChild(cell("td", v)); });
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    $("r-rows-info").textContent = "(" + (j.rows || []).length + " de " + (j.rows_total || 0) + " linhas" + (j.truncated ? ", truncado" : "") + ")";
    $("result").hidden = false;
    $("result").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  $("demo-form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!online) { return; }
    var q = $("question").value.trim();
    if (!csvText) { A.status("Escolha um exemplo ou envie um CSV."); return; }
    if (!q) { A.status("Escreva uma pergunta."); return; }
    $("submit").disabled = true;
    A.status("Analisando… pode levar até 1 minuto.");
    A.post(conf.endpoint, { csv: csvText, question: q, session_id: A.session() }).then(function (j) {
      if (j && j.ok) { A.status(""); render(j); } else { A.status((j && j.error) || "Erro inesperado."); }
    }).then(function () { $("submit").disabled = false; });
  });
})();
