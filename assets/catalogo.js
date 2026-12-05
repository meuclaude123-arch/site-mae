/* Catálogo: busca, filtros e código de origem do WhatsApp (gerado por scripts/site-public.ts). */
(function () {
  var norm = function (s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  document.querySelectorAll("[data-catalog]").forEach(function (root) {
    var wrap = root.parentElement;
    var list = wrap.querySelector("[data-cards]");
    var cards = Array.prototype.slice.call(list.querySelectorAll(".pc"));
    var q = root.querySelector("[data-q]");
    var chips = Array.prototype.slice.call(root.querySelectorAll("[data-f]"));
    var more = wrap.querySelector("[data-more]");
    var empty = wrap.querySelector("[data-empty]");
    var limit = Number(list.getAttribute("data-limit")) || 0;
    var f = "", open = !limit;
    function apply() {
      var t = norm(q.value.trim()), n = 0;
      cards.forEach(function (c) {
        var ok = (!f || c.getAttribute("data-cat") === f) && (!t || c.getAttribute("data-q").indexOf(t) >= 0);
        if (ok) n++;
        c.hidden = !(ok && (open || t || f || n <= limit));
      });
      empty.hidden = n > 0;
      if (more) more.hidden = open || !!t || !!f || n <= limit;
      chips.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-f") === f)); });
    }
    function setF(v) { f = v; apply(); }
    chips.forEach(function (b) { b.addEventListener("click", function () { setF(b.getAttribute("data-f")); }); });
    q.addEventListener("input", apply);
    if (more) more.addEventListener("click", function () { open = true; apply(); });
    document.querySelectorAll("[data-filter]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var v = a.getAttribute("data-filter");
        if (!chips.some(function (b) { return b.getAttribute("data-f") === v; })) return;
        e.preventDefault();
        setF(v);
        root.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    var h = location.hash.slice(1);
    var fromHash = !!h && chips.some(function (b) { return b.getAttribute("data-f") === h; });
    if (fromHash) f = h;
    var p = new URLSearchParams(location.search).get("q");
    if (p) q.value = p;
    apply();
    // vindo da página inicial (categoria ou busca): leva direto à lista
    if (fromHash || p) root.scrollIntoView({ block: "start" });
  });
  // Origem da conversa: ?ref=CODIGO (link rastreável do sistema) troca o código #SITE das mensagens prontas.
  var R = /^[A-Za-z0-9]{3,12}$/, ref = new URLSearchParams(location.search).get("ref");
  try {
    if (ref && R.test(ref)) sessionStorage.setItem("acz_ref", ref.toUpperCase());
    ref = sessionStorage.getItem("acz_ref");
  } catch { ref = ref && R.test(ref) ? ref.toUpperCase() : null; }
  // Barra fixa do WhatsApp: só aparece quando o botão principal da página sai da tela (não duplica no topo).
  var bar = document.querySelector(".wa-bar"), main = document.querySelector(".p-intro .ctas");
  if (bar && main && "IntersectionObserver" in window) {
    bar.classList.add("off");
    new IntersectionObserver(function (es) { bar.classList.toggle("off", es[0].isIntersecting || es[0].boundingClientRect.top > 0); }).observe(main);
  }
  if (ref) document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function (a) { a.href = a.href.replace("%23SITE", "%23" + ref); });
})();
