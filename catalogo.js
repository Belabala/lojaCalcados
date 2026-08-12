let TODOS_PRODUTOS = [];
let CATEGORIA_ATIVA = "Todos";

document.addEventListener("DOMContentLoaded", async () => {
  const sessao = JSON.parse(sessionStorage.getItem("hq_sessao") || "null");
  if (!sessao) {
    window.location.href = "index.html";
    return;
  }

  const grade = document.getElementById("grade-produtos");

  try {
    const resp = await fetch("produtos.json");
    TODOS_PRODUTOS = await resp.json();
    montarFiltros();
    renderizar();
  } catch (err) {
    grade.innerHTML = `<div class="empty-state">Não foi possível carregar os produtos.</div>`;
    console.error(err);
  }
});

function montarFiltros() {
  const container = document.getElementById("filtros");
  const categorias = ["Todos", ...new Set(TODOS_PRODUTOS.map((p) => p.categoria))];

  container.innerHTML = categorias
    .map(
      (cat) =>
        `<button class="chip${cat === CATEGORIA_ATIVA ? " active" : ""}" data-cat="${cat}">${cat}</button>`
    )
    .join("");

  container.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      CATEGORIA_ATIVA = chip.dataset.cat;
      container.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderizar();
    });
  });
}

function renderizar() {
  const grade = document.getElementById("grade-produtos");
  const contagem = document.getElementById("contagem");

  const lista =
    CATEGORIA_ATIVA === "Todos"
      ? TODOS_PRODUTOS
      : TODOS_PRODUTOS.filter((p) => p.categoria === CATEGORIA_ATIVA);

  contagem.textContent = `${lista.length} ${lista.length === 1 ? "modelo" : "modelos"}`;

  if (lista.length === 0) {
    grade.innerHTML = `<div class="empty-state">Nenhum modelo nesta categoria ainda.</div>`;
    return;
  }

  grade.innerHTML = lista
    .map(
      (p) => `
    <article class="product-card reticle" data-id="${p.id}" tabindex="0" role="button" aria-label="Ver detalhes de ${p.nome}">
      <div class="thumb">${
        p.imagem
          ? `<img src="${p.imagem}" alt="${p.nome}" loading="lazy">`
          : iconeCalcado(p.cores[0])
      }</div>
      <div class="cat-tag">${p.categoria}</div>
      <h3>${p.nome}</h3>
      <div class="price">R$ ${p.preco.toFixed(2).replace(".", ",")}</div>
    </article>`
    )
    .join("");

  grade.querySelectorAll(".product-card").forEach((card) => {
    const abrir = () => {
      localStorage.setItem("hq_produto_id", card.dataset.id);
      window.location.href = "produto.html?id=" + card.dataset.id;
    };
    card.addEventListener("click", abrir);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") abrir();
    });
  });
}
