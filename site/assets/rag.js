(function () {
  "use strict";
  var A = window.DemoApp, $ = A.$;
  var conf = A.applyMode("rag");
  var online = conf.status === "online";

  document.querySelectorAll("[data-q]").forEach(function (b) {
    b.addEventListener("click", function () { $("question").value = b.getAttribute("data-q"); $("question").focus(); });
  });

  function render(j) {
    $("r-answer").textContent = j.answer || "";
    var b = $("r-badge");
    b.textContent = j.verified ? "fontes verificadas" : "sem fonte suficiente";
    b.className = "badge " + (j.verified ? "ok" : "no");
    var ul = $("r-sources"); ul.textContent = "";
    (j.sources || []).forEach(function (s) {
      var li = document.createElement("li"), st = document.createElement("strong");
      st.textContent = "[" + s.id + "] " + s.title;
      li.appendChild(st);
      li.appendChild(document.createTextNode(s.excerpt || ""));
      ul.appendChild(li);
    });
    $("result").hidden = false;
    $("result").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  $("demo-form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!online) { return; }
    var q = $("question").value.trim();
    if (!q) { A.status("Escreva uma pergunta."); return; }
    $("submit").disabled = true;
    A.status("Buscando e conferindo fontes…");
    A.post(conf.endpoint, { question: q, session_id: A.session() }).then(function (j) {
      if (j && j.ok) { A.status(""); render(j); } else { A.status((j && j.error) || "Erro inesperado."); }
    }).then(function () { $("submit").disabled = false; });
  });
})();
