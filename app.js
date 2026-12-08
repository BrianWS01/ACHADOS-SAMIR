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
    ticker(); carousel(); chips(); render();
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

  // ---- carrossel ----
  const DUR = 5000;
  let idx = 0, timer = null, slidesN = 0;
  function carousel() {
    let F = P.filter(x => x.destaque);
    if (F.length < 3) F = [...F, ...P.filter(x => !x.destaque)].slice(0, 5);
    slidesN = F.length;
    $("slides").innerHTML = F.map((x, i) => `<article class="slide" aria-label="${i + 1} de ${F.length}">
      ${box(x, "im")}
      <div class="info"><div><h3>${esc(x.nome)}</h3><div class="pr">${x.preco ? `a partir de <b>${brl(x.preco)}</b>` : "Ver preço atual"}</div></div>
      <a class="go" href="${esc(x.link)}" target="_blank" rel="noopener sponsored"><span class="lg">Ver no Mercado Livre</span><span class="sm">Ver oferta</span> →</a></div></article>`).join("");
    $("dots").innerHTML = F.map(() => "<i></i>").join("");
    $("dots").style.setProperty("--dur", DUR + "ms");
    go(0, false);
  }
  function go(i, smooth = true) {
    if (!slidesN) return;
    idx = (i + slidesN) % slidesN;
    const sl = $("slides");
    sl.scrollTo({ left: sl.children[idx].offsetLeft - sl.offsetLeft, behavior: smooth && !calm ? "smooth" : "auto" });
    [...sl.children].forEach((c, k) => c.classList.toggle("on", k === idx));
    [...$("dots").children].forEach((d, k) => { d.classList.remove("on"); void d.offsetWidth; d.classList.toggle("on", k === idx); });
    restart();
  }
  function restart() { clearTimeout(timer); if (!calm && !$("inicio").classList.contains("paused")) timer = setTimeout(() => go(idx + 1), DUR); }
  $("prev").onclick = () => go(idx - 1);
  $("next").onclick = () => go(idx + 1);
  const stage = document.querySelector(".stage");
  stage.addEventListener("mouseenter", () => { $("inicio").classList.add("paused"); clearTimeout(timer); });
  stage.addEventListener("mouseleave", () => { $("inicio").classList.remove("paused"); restart(); });
  stage.addEventListener("keydown", e => { if (e.key === "ArrowLeft") go(idx - 1); if (e.key === "ArrowRight") go(idx + 1); });
  let st; $("slides").addEventListener("scroll", () => { // arrastar com o dedo
    clearTimeout(st); st = setTimeout(() => {
      const sl = $("slides"), i = Math.round(sl.scrollLeft / sl.clientWidth);
      if (i !== idx) go(i, false);
    }, 120);
  }, { passive: true });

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
