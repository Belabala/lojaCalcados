document.addEventListener("DOMContentLoaded", async () => {
  const sessao = JSON.parse(sessionStorage.getItem("hq_sessao") || "null");
  if (!sessao) {
    window.location.href = "index.html";
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id") || localStorage.getItem("hq_produto_id"));
  const container = document.getElementById("conteudo-produto");

  try {
    const resp = await fetch("produtos.json");
    const produtos = await resp.json();
    const produto = produtos.find((p) => p.id === id);

    if (!produto) {
      container.innerHTML = `<div class="empty-state" style="border:1px solid var(--border); margin-top:20px;">Modelo não encontrado. <a href="catalogo.html" style="color:var(--accent)">Voltar ao catálogo</a>.</div>`;
      return;
    }

    renderizarProduto(produto);
  } catch (err) {
    container.innerHTML = `<div class="empty-state" style="border:1px solid var(--border); margin-top:20px;">Não foi possível carregar este modelo.</div>`;
    console.error(err);
  }
});

function renderizarProduto(p) {
  const container = document.getElementById("conteudo-produto");

  const swatches = p.cores
    .map(
      (cor, i) =>
        `<button class="swatch${i === 0 ? " selected" : ""}" style="background:${cor}" data-cor="${cor}" aria-label="Cor ${cor}"></button>`
    )
    .join("");

  const sizes = p.tamanhos
    .map(
      (t, i) => `<button class="size-btn${i === 0 ? " selected" : ""}" data-tam="${t}">${t}</button>`
    )
    .join("");

  const specs = Object.entries(p.specs)
    .map(
      ([k, v]) => `<div class="specs-row"><span class="k">${k}</span><span class="v">${v}</span></div>`
    )
    .join("");

  container.innerHTML = `
    <div class="detail-layout">
      <div class="detail-visual reticle">
        <span class="corner-label">FIG. ${String(p.id).padStart(2, "0")}</span>
        ${
          p.imagem
            ? `<img src="${p.imagem}" alt="${p.nome}" class="detail-photo">`
            : iconeCalcado(p.cores[0])
        }
      </div>

      <div class="detail-info">
        <span class="cat-tag">${p.categoria}</span>
        <h1>${p.nome}</h1>
        <span class="price">R$ ${p.preco.toFixed(2).replace(".", ",")}</span>
        <p class="desc">${p.descricao}</p>

        <div class="option-group">
          <div class="label-row"><label class="g-label">Cor</label></div>
          <div class="swatches">${swatches}</div>
        </div>

        <div class="option-group">
          <div class="label-row">
            <label class="g-label">Tamanho (BR)</label>
            <a href="#" style="font-family:var(--font-mono); font-size:11px; color:var(--muted);">Guia de tamanhos</a>
          </div>
          <div class="sizes">${sizes}</div>
        </div>

        <div class="detail-actions">
          <button class="btn" style="flex:1">Adicionar à sacola</button>
          <button class="btn btn-ghost" style="flex:1">Favoritar</button>
        </div>

        <div class="specs-table">${specs}</div>
      </div>
    </div>
  `;

  container.querySelectorAll(".swatch").forEach((s) =>
    s.addEventListener("click", () => {
      container.querySelectorAll(".swatch").forEach((x) => x.classList.remove("selected"));
      s.classList.add("selected");
    })
  );
  container.querySelectorAll(".size-btn").forEach((s) =>
    s.addEventListener("click", () => {
      container.querySelectorAll(".size-btn").forEach((x) => x.classList.remove("selected"));
      s.classList.add("selected");
    })
  );
}
