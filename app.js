(() => {
  const S = window.SITE;
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const brl = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const norm = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const safeUrl = u => /^https?:\/\//i.test(u || "") ? u : "";

  // ---- dados do site ----
  document.querySelectorAll(".site-nome").forEach(e => (e.textContent = S.nome));
  $("ano").textContent = new Date().getFullYear();
  const wa = "https://wa.me/" + S.whatsapp;
  $("wa-float").href = $("lnk-wa").href = wa;
  $("lnk-wa").textContent = "WhatsApp " + S.whatsappTexto;
  $("lnk-ig").href = "https://instagram.com/" + S.instagram;
  $("lnk-ig").textContent = "Instagram @" + S.instagram;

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
    selo: x.selo || "", link: safeUrl(x.link), imagem: safeUrl(x.imagem),
    destaque: /^(s|sim|x|1|true)$/i.test(String(x.destaque || "").trim())
  });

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
    chips(); render();
  }

  const cats = () => ["Todos", ...new Set(P.map(x => x.categoria))];
  const isHot = s => /^-?\d+%|oferta|rel[aâ]mpago/i.test(s);

  function chips() {
    $("chips").innerHTML = cats().map(c => `<button class="chip" aria-pressed="${c === cat}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
  }

  function render() {
    let L = P.filter(x => (cat === "Todos" || x.categoria === cat) && (!q || norm(x.nome + " " + x.categoria).includes(norm(q))));
    const o = $("ord").value;
    if (o === "menor") L.sort((a, b) => a.preco - b.preco);
    else if (o === "maior") L.sort((a, b) => b.preco - a.preco);
    else L.sort((a, b) => (b.destaque - a.destaque) || (a.k - b.k));

    $("ttl").textContent = q ? `Resultados para “${q}”` : (cat === "Todos" ? "Todos os achados" : cat);
    $("cnt").textContent = L.length + (L.length === 1 ? " produto" : " produtos");
    $("grid").innerHTML = L.length ? L.map(x => `<article class="card">
      <div class="pic${x.imagem ? "" : " ph"}">
        ${x.selo ? `<span class="tag${isHot(x.selo) ? " hot" : ""}">${esc(x.selo)}</span>` : ""}
        <img src="${esc(x.imagem || "assets/produto.svg")}" alt="${esc(x.nome)}" loading="lazy" referrerpolicy="no-referrer">
      </div>
      <div class="body"><span class="cat">${esc(x.categoria)}</span><h3>${esc(x.nome)}</h3>
        ${x.preco ? `<div class="price">a partir de <b>${brl(x.preco)}</b></div>` : `<div class="price">Ver preço atual</div>`}
        <a class="go" href="${esc(x.link)}" target="_blank" rel="noopener sponsored">Ver no Mercado Livre →</a>
      </div></article>`).join("")
      : `<div class="empty"><h3>Nenhum achado encontrado</h3><p>Tente outra palavra ou veja todas as categorias.</p></div>`;
  }

  $("chips").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    cat = b.dataset.c; q = ""; $("q").value = "";
    try { localStorage.setItem("al-cat", cat); } catch (e) {}
    chips(); render();
  });
  $("f").addEventListener("submit", e => { e.preventDefault(); q = $("q").value.trim(); cat = "Todos"; chips(); render(); $("ofertas").scrollIntoView(); });
  $("q").addEventListener("input", () => { q = $("q").value.trim(); render(); });
  $("ord").addEventListener("change", render);

  load();
})();
