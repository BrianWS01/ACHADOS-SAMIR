(() => {
  const S = window.SITE;
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const brl = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const norm = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : "";
  const safeImg = u => /^https?:\/\//i.test(u || "") || /^assets\/[\w\/.-]+$/.test(u || "") ? u : "";
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- dados do site ----
  document.querySelectorAll(".site-nome").forEach(e => (e.textContent = S.nome));
  $("ano").textContent = new Date().getFullYear();

  // ---- CSV simples (aceita aspas e vírgulas dentro de aspas) ----
  function parseCSV(txt) {
    const rows = []; let row = [], cell = "", q = false;
    for (let i = 0; i < txt.length; i++) {
      const c = txt[i];
      if (q) {
        if (c === '"' && txt[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') q = false;
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && txt[i + 1] === "\n") i++;
        row.push(cell); rows.push(row); row = []; cell = "";
      } else cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    const head = rows.shift().map(h => norm(h.trim()));
    return rows.filter(r => r.some(x => x.trim())).map(r => Object.fromEntries(head.map((h, i) => [h, (r[i] || "").trim()])));
  }
  const num = v => typeof v === "number" ? v : parseFloat(String(v).replace(/[^\d,.-]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".")) || 0;
  const fix = (x, k) => ({
    k, nome: x.nome || "", categoria: x.categoria || "Outros", preco: num(x.preco),
    selo: x.selo || "", link: safeUrl(x.link), imagem: safeImg(x.imagem), ilustracao: safeImg(x.ilustracao),
    destaque: /^(s|sim|x|1|true)$/i.test(String(x.destaque || "").trim())
  });
  const isHot = s => /^-?\d+%|oferta|rel[aâ]mpago/i.test(s);
  const img = (src, x) => `<img src="${esc(src)}" alt="${esc(x.nome)}" loading="lazy" referrerpolicy="no-referrer"${x.imagem && x.ilustracao ? ` data-res="${esc(x.ilustracao)}"` : ""}>`;
  const inner = x => (x.imagem || x.ilustracao)
    ? img(x.imagem || x.ilustracao, x)
    : `<span role="img" aria-label="${esc(x.nome)}">${esc(x.nome.trim()[0] || "?")}</span>`;
  const box = (x, cls) => `<div class="${cls}${x.imagem ? "" : x.ilustracao ? " il" : " ph"}">${tag(x)}${inner(x)}</div>`;
  // foto oficial falhou -> usa a ilustração de reserva
  document.addEventListener("error", e => {
    const t = e.target;
    if (t.tagName === "IMG" && t.dataset.res) { t.src = t.dataset.res; delete t.dataset.res; t.parentElement.classList.add("il"); }
  }, true);
  const tag = x => x.selo ? `<span class="tag${isHot(x.selo) ? " hot" : ""}">${esc(x.selo)}</span>` : "";

  let P = [], cat = "Todos", q = "";

  async function load() {
    let raw = S.exemplos;
    if (S.planilhaCSV) {
      try {
        const r = await fetch(S.planilhaCSV, { cache: "no-store" });
        if (!r.ok) throw new Error(r.status);
        raw = parseCSV(await r.text());
      } catch (e) { console.warn("Planilha indisponível, usando exemplos.", e); }
    }
    P = raw.map(fix).filter(x => x.nome && x.link);
    try { const c = localStorage.getItem("al-cat"); if (c) cat = c; } catch (e) {}
    if (!cats().includes(cat)) cat = "Todos";
    ticker(); topo(); chips(); render();
  }

  // ---- faixa rolando ----
  function ticker() {
    const items = P.filter(x => x.selo).slice(0, 10).map(x => `<span>${esc(x.nome)} · ${esc(x.selo)}</span>`).join("");
    $("ticker").innerHTML = items + items; // duplicado para loop contínuo
  }

  // ---- relógio: tempo até meia-noite ----
  function clock() {
    const n = new Date(), m = new Date(n); m.setHours(24, 0, 0, 0);
    const s = Math.floor((m - n) / 1000), p = v => String(v).padStart(2, "0");
    $("clock").textContent = `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`;
  }
  clock(); setInterval(clock, 1000);

  // ---- vitrine flutuante ----
  function fan() {
    let F = P.filter(x => x.destaque);
    if (F.length < 4) F = [...F, ...P.filter(x => !x.destaque)];
    F = F.slice(0, 4);
    $("fan").innerHTML = F.map((x, i) => `<a class="fc f${i}" href="${esc(x.link)}" target="_blank" rel="noopener sponsored">
      <div class="fp${x.imagem ? "" : x.ilustracao ? " il" : " ph"}">${tag(x)}${inner(x)}</div>
      <span class="fn">${esc(x.nome)}</span>
      <span class="fv">Ver oferta →</span></a>`).join("") +
      `<div class="stk"><b>${P.length}</b><span>achados<br>de hoje</span></div>`;
  }

  // ---- destaque: um produto por vez ----
  const SPOT_MS = 4500;
  let spI = 0, spT = null, spN = 0;
  function spot() {
    let F = P.filter(x => x.destaque);
    if (!F.length) F = P;
    F = F.slice(0, 6); spN = F.length;
    $("spot").innerHTML = `<div class="sp-stage">${F.map((x, i) => `<a class="sp-item" data-i="${i}" href="${esc(x.link)}" target="_blank" rel="noopener sponsored" aria-hidden="${i ? "true" : "false"}" tabindex="${i ? -1 : 0}">
        <div class="sp-pic${x.imagem ? "" : x.ilustracao ? " il" : " ph"}">${inner(x)}</div>
        <div class="sp-info">${x.selo ? `<span class="sp-tag${isHot(x.selo) ? " hot" : ""}">${esc(x.selo)}</span>` : ""}
          <span class="sp-cat">${esc(x.categoria)}</span><h3>${esc(x.nome)}</h3>
          <span class="go">Ver no Mercado Livre →</span></div></a>`).join("")}</div>
      <div class="sp-thumbs">${F.map((x, i) => `<button class="sp-th" data-i="${i}" aria-label="${esc(x.nome)}">
        <span class="sp-mini${x.imagem ? "" : x.ilustracao ? " il" : " ph"}">${inner(x)}</span><i></i></button>`).join("")}</div>`;
    $("spot").style.setProperty("--ms", SPOT_MS + "ms");
    $("spot").addEventListener("click", e => { const b = e.target.closest(".sp-th"); if (b) spGo(+b.dataset.i); });
    $("spot").addEventListener("mouseenter", () => { $("spot").classList.add("hold"); clearTimeout(spT); });
    $("spot").addEventListener("mouseleave", () => { $("spot").classList.remove("hold"); spNext(); });
    spGo(0);
  }
  function spGo(i) {
    spI = (i + spN) % spN;
    $("spot").querySelectorAll(".sp-item").forEach((el, k) => { const on = k === spI; el.classList.toggle("on", on); el.setAttribute("aria-hidden", !on); el.tabIndex = on ? 0 : -1; });
    $("spot").querySelectorAll(".sp-th").forEach((el, k) => { el.classList.remove("on"); void el.offsetWidth; el.classList.toggle("on", k === spI); });
    spNext();
  }
  function spNext() { clearTimeout(spT); if (!calm && spN > 1 && !$("spot").classList.contains("hold")) spT = setTimeout(() => spGo(spI + 1), SPOT_MS); }

  function topo() {
    const m = new URLSearchParams(location.search).get("topo") || S.topo || "vitrine";
    const d = m === "destaque";
    $("fan").hidden = d; $("spot").hidden = !d;
    d ? spot() : fan();
  }

  // ---- categorias com pílula deslizante ----
  const cats = () => ["Todos", ...new Set(P.map(x => x.categoria))];
  function chips() {
    const box = $("chips");
    box.querySelectorAll(".chip").forEach(c => c.remove());
    box.insertAdjacentHTML("beforeend", cats().map(c => `<button class="chip" aria-pressed="${c === cat}" data-c="${esc(c)}">${esc(c)}</button>`).join(""));
    pill();
  }
  function pill() {
    const a = $("chips").querySelector('[aria-pressed="true"]'), p = $("pill");
    if (!a) return;
    p.style.left = a.offsetLeft + "px"; p.style.width = a.offsetWidth + "px";
  }
  addEventListener("resize", pill);
  document.fonts?.ready.then(pill);

  // ---- grade ----
  const io = "IntersectionObserver" in window && !calm
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 })
    : null;
  const reveal = root => root.querySelectorAll(".rv:not(.in)").forEach(el => io ? io.observe(el) : el.classList.add("in"));

  function render() {
    let L = P.filter(x => (cat === "Todos" || x.categoria === cat) && (!q || norm(x.nome + " " + x.categoria).includes(norm(q))));
    const o = $("ord").value;
    if (o === "menor") L.sort((a, b) => a.preco - b.preco);
    else if (o === "maior") L.sort((a, b) => b.preco - a.preco);
    else L.sort((a, b) => (b.destaque - a.destaque) || (a.k - b.k));

    $("ttl").textContent = q ? `Resultados para “${q}”` : (cat === "Todos" ? "Todos os achados" : cat);
    $("cnt").textContent = L.length + (L.length === 1 ? " produto" : " produtos");
    $("grid").innerHTML = L.length ? L.map((x, i) => `<article class="card rv" style="transition-delay:${Math.min(i % 4, 3) * 70}ms">
      ${box(x, "pic")}
      <div class="body"><span class="cat">${esc(x.categoria)}</span><h3>${esc(x.nome)}</h3>
        <div class="price">${x.preco ? `a partir de <b>${brl(x.preco)}</b>` : "Ver preço atual"}</div>
        <a class="go" href="${esc(x.link)}" target="_blank" rel="noopener sponsored"><span class="lg">Ver no Mercado Livre</span><span class="sm">Ver oferta</span> →</a>
      </div></article>`).join("")
      : `<div class="empty"><h3>Nenhum achado encontrado</h3><p>Tente outra palavra ou veja todas as categorias.</p></div>`;
    reveal($("grid"));
  }
  reveal(document);

  // ---- eventos ----
  $("chips").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    cat = b.dataset.c; q = ""; $("q").value = $("q2").value = "";
    try { localStorage.setItem("al-cat", cat); } catch (e) {}
    $("chips").querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
    pill(); render();
  });
  const search = v => { q = v.trim(); cat = "Todos"; chips(); render(); };
  $("f").addEventListener("submit", e => { e.preventDefault(); search($("q").value); $("ofertas").scrollIntoView(); });
  $("f2").addEventListener("submit", e => { e.preventDefault(); search($("q2").value); $("ofertas").scrollIntoView(); });
  $("q").addEventListener("input", () => { q = $("q").value.trim(); render(); });
  $("ord").addEventListener("change", render);

  // header encolhe ao rolar
  const top = $("top");
  addEventListener("scroll", () => top.classList.toggle("small", scrollY > 320), { passive: true });

  load();
})();
