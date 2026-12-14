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
/* Google Ads: clique no WhatsApp vira evento no dataLayer + aviso de cookies (LGPD, Consent Mode v2).
   O padrão "negado" e a reaplicação do "Aceitar" ficam no <head> de cada página, antes da tag do Google. */
(function () {
  window.dataLayer = window.dataLayer || [];
  var gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href*="wa.me"]') : null;
    if (!a) return;
    var t = (a.textContent || "").replace(/\s+/g, " ").trim() || a.getAttribute("aria-label") || "";
    window.dataLayer.push({ event: "whatsapp_click", pagina: location.pathname, texto_link: t.slice(0, 100) });
    // Conversão "Clique no WhatsApp" no Google Ads (o Consent Mode do <head> continua valendo)
    (window.gtag || function () { window.dataLayer.push(arguments); })("event", "conversion", { send_to: "AW-18632773808/Rev8CLOi58sdELCh5rRF" });
  });
  var KEY = "acz_ck", choice = null;
  try { choice = localStorage.getItem(KEY); } catch { /* sem localStorage */ }
  if (choice === "sim" || choice === "nao" || document.getElementById("ck")) return;
  var st = document.createElement("style");
  // Faixa fina e compacta (13/12/2026): texto curto e os dois botões na mesma linha, sem cobrir os botões da página.
  st.textContent = ".acz-ck{position:fixed;left:8px;right:8px;bottom:8px;z-index:150;max-width:640px;margin-inline:auto;display:flex;align-items:center;gap:10px;background:#fff;color:#241E1B;border:1px solid rgba(101,84,71,.2);padding:6px 8px 6px 12px;box-shadow:0 8px 24px rgba(36,30,27,.16);font:12.5px/1.35 Jost,system-ui,sans-serif;text-align:left;transition:bottom .25s}" +
    ".acz-ck p{margin:0;flex:1;min-width:0}.acz-ck a{color:inherit;text-decoration:underline}.acz-ck div{display:flex;gap:6px;flex:none}" +
    ".acz-ck button{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:0 12px;border:1px solid #241E1B;border-radius:2px;background:#241E1B;color:#FAF9F6;font:500 10.5px/1.2 Jost,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;cursor:pointer}" +
    ".acz-ck button.line{background:transparent;color:#241E1B}.acz-ck button:focus-visible{outline:2px solid #8A7150;outline-offset:3px}";
  document.head.appendChild(st);
  var ck = document.createElement("div");
  ck.className = "acz-ck"; ck.id = "ck"; ck.setAttribute("role", "region"); ck.setAttribute("aria-label", "Cookies");
  ck.innerHTML = '<p>Usamos cookies do Google para medir nossos anúncios. <a href="/privacidade.html#cookies">Saiba mais</a></p>' +
    '<div><button type="button" class="line" data-ck="nao">Recusar</button><button type="button" data-ck="sim">Aceitar</button></div>';
  document.body.appendChild(ck);
  ck.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ck]");
    if (!b) return;
    var v = b.getAttribute("data-ck");
    try { localStorage.setItem(KEY, v); } catch { /* sem localStorage */ }
    if (v === "sim") gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" });
    ck.remove();
    window.removeEventListener("scroll", tick); window.removeEventListener("resize", tick);
    if (mo) mo.disconnect();
  });
  // Fica acima dos botões fixos do WhatsApp (barra do celular e botão flutuante), sem cobri-los.
  var bars = document.querySelectorAll(".wa-bar, .sbar, .wpp-fab");
  function place() {
    var off = 0, c = ck.getBoundingClientRect();
    for (var i = 0; i < bars.length; i++) {
      var el = bars[i], cs = getComputedStyle(el);
      if (cs.display === "none" || cs.position !== "fixed" || el.classList.contains("off") || !el.offsetHeight) continue;
      var r = el.getBoundingClientRect();
      if (r.right < c.left || r.left > c.right) continue;
      off = Math.max(off, (parseFloat(cs.bottom) || 0) + el.offsetHeight);
    }
    ck.style.bottom = (off ? off + 6 : 8) + "px";
  }
  var raf = 0;
  function tick() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; place(); }); }
  var mo = "MutationObserver" in window ? new MutationObserver(tick) : null;
  for (var j = 0; j < bars.length; j++) if (mo) mo.observe(bars[j], { attributes: true, attributeFilter: ["class", "style"] });
  window.addEventListener("scroll", tick, { passive: true }); window.addEventListener("resize", tick);
  place();
})();
/* Painel "Páginas do site" no sistema da clínica (ADR-099): visualização, até onde rolou, partes da
   página que apareceram, tempo com a página aberta e cliques. Sem cookie e sem identificar ninguém:
   cada evento conta UMA vez por pessoa (navegador) e página a cada 30 dias. O que já foi contado fica
   só neste navegador (localStorage "acz_seen"); nenhum identificador vai para o sistema, que só guarda
   contagens por dia. */
(function () {
  var API = "https://andreia-cezar-gestao.vercel.app/api/public/site/track";
  if (!/(^|\.)andreiacezar\.com\.br$/.test(location.hostname)) return; // previews e testes locais não contam
  if (navigator.webdriver || /bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent)) return;
  var sp = new URLSearchParams(location.search), ua = navigator.userAgent, rh = "";
  try { rh = document.referrer ? new URL(document.referrer).hostname : ""; } catch { /* sem referrer */ }
  function detect() {
    var us = (sp.get("utm_source") || "").toLowerCase(), um = (sp.get("utm_medium") || "").toLowerCase();
    var paid = /cpc|ppc|paid|ads|anuncio|cpm/.test(um);
    if (sp.get("gclid") || sp.get("gbraid") || sp.get("wbraid") || (/google/.test(us) && paid)) return "google_ads";
    if (/facebook|instagram|^fb$|^ig$|meta/.test(us) && (paid || sp.get("utm_id") || sp.get("utm_content"))) return "meta_ads";
    if (sp.get("ref")) return "link";
    if (/(^|\.)google\./.test(rh)) return "google";
    if (/instagram/.test(rh) || /Instagram/.test(ua) || us === "instagram" || us === "ig") return "instagram";
    if (/facebook|fb\.com/.test(rh) || /FBAN|FBAV/.test(ua) || us === "facebook" || us === "fb" || sp.get("fbclid")) return "facebook";
    if (rh && rh !== location.hostname && !/andreiacezar\.com\.br$/.test(rh)) return "outro";
    return "direto";
  }
  // A origem é a da chegada ao site: quem veio do Google Ads e abriu outra página continua "Google Ads".
  var src = null, fresh = /(^|&)(gclid|gbraid|wbraid|fbclid|utm_source|ref)=/.test(location.search.slice(1));
  try { src = fresh ? null : sessionStorage.getItem("acz_src"); } catch { /* sem sessionStorage */ }
  if (!src) { src = detect(); try { sessionStorage.setItem("acz_src", src); } catch { /* idem */ } }
  var dev = matchMedia("(max-width: 820px), (pointer: coarse)").matches ? "celular" : "computador";
  var q = [], done = {}, timer = 0, SEEN = "acz_seen", WIN = 30 * 864e5, now = Date.now(), seen = {};
  try { seen = JSON.parse(localStorage.getItem(SEEN) || "{}") || {}; } catch { seen = {}; }
  for (var sk in seen) if (!seen[sk] || !seen[sk].t || now - seen[sk].t > WIN) delete seen[sk];
  var here = seen[location.pathname] || (seen[location.pathname] = { t: now, e: {} });
  var all = seen["*"] || (seen["*"] = { t: now, e: {} });
  function remember() { try { var j = JSON.stringify(seen); localStorage.setItem(SEEN, j.length > 60000 ? "{}" : j); } catch { /* sem localStorage: conta por página aberta */ } }
  function flush() {
    clearTimeout(timer); timer = 0;
    if (!q.length) return;
    var body = JSON.stringify({ path: location.pathname, source: src, device: dev, events: q.splice(0, 40) });
    try { if (!(navigator.sendBeacon && navigator.sendBeacon(API, new Blob([body], { type: "text/plain" })))) fetch(API, { method: "POST", body: body, keepalive: true, mode: "no-cors" }); } catch { /* melhor esforço */ }
    if (q.length) timer = setTimeout(flush, 1000);
  }
  function push(ev) { q.push(ev); if (!timer) timer = setTimeout(flush, 4000); }
  function add(ev) { if (done[ev] || here.e[ev]) return; done[ev] = here.e[ev] = 1; remember(); push(ev); }
  // Uma vez por pessoa no site inteiro (total de pessoas sem somar a mesma pessoa em várias páginas).
  function once(ev) { if (all.e[ev]) return; all.e[ev] = 1; remember(); push(ev); }
  add("visita"); once("pessoa"); flush();
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") flush(); });
  window.addEventListener("pagehide", flush);
  // Rolagem: 25, 50, 75 e 100% (98% já conta como fim).
  var sc = 0;
  function depth() {
    sc = 0;
    var h = document.documentElement.scrollHeight - innerHeight, p = h <= 0 ? 100 : (scrollY / h) * 100;
    [25, 50, 75, 100].forEach(function (b) { if (p >= b - 2) add("rolagem_" + b); });
  }
  window.addEventListener("scroll", function () { if (!sc) sc = setTimeout(depth, 250); }, { passive: true });
  depth();
  // Partes da página: cada título (h2) que aparece na tela, com a posição para manter a ordem.
  var slug = function (s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); };
  var hs = Array.prototype.slice.call(document.querySelectorAll("main h2, section h2")).filter(function (h) { return !h.closest("footer, .foot, nav"); });
  if (hs.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { add(e.target.getAttribute("data-acz-sec")); io.unobserve(e.target); } });
    });
    hs.forEach(function (h, i) {
      var k = ((i < 9 ? "0" : "") + (i + 1) + "-" + (slug(h.textContent || "") || "secao")).slice(0, 40).replace(/-+$/, "");
      h.setAttribute("data-acz-sec", "secao_" + k);
      io.observe(h);
    });
  }
  // Tempo com a página visível na tela.
  var secs = 0, tm = setInterval(function () {
    if (document.visibilityState !== "visible") return;
    secs++;
    if (secs === 10 || secs === 30 || secs === 60 || secs === 120) add("tempo_" + secs + "s");
    if (secs >= 120) clearInterval(tm);
  }, 1000);
  // Cliques: WhatsApp (e em que parte da página), mapa, Instagram, telefone e outras páginas do site.
  function place(a) {
    if (a.closest(".wa-bar, .sbar")) return "barra";
    if (a.closest(".wpp-fab")) return "flutuante";
    if (a.closest(".top, nav, .nav")) return "menu";
    if (a.closest(".lp-hero, .lp-card, .p-intro, .hero-body, .hero")) return "topo";
    if (a.closest(".lp-box, .lp-pk, .lp-total")) return "preco";
    if (a.closest(".pc-cta, .cards, .fc-body, .lp-fc")) return "card";
    if (a.closest(".cta-box, .contact-btns, .contact-in")) return "final";
    if (a.closest("footer, .foot")) return "rodape";
    return "meio";
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var h = a.getAttribute("href") || "";
    if (/wa\.me|whatsapp\.com/.test(h)) { add("clique_whatsapp"); add("clique_whatsapp-" + place(a)); once("pessoa_whatsapp"); flush(); }
    else if (/maps\.app\.goo\.gl|goo\.gl\/maps|google\.[a-z.]+\/maps|maps\.google/.test(h)) add("clique_mapa");
    else if (/instagram\.com/.test(h)) add("clique_instagram");
    else if (/^tel:/.test(h)) add("clique_telefone");
    else if (a.hostname === location.hostname && a.pathname !== location.pathname) add("clique_outra-pagina");
  }, true);
})();
