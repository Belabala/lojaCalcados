/* =========================================================
   Tema (claro/escuro) — persistido em localStorage
   ========================================================= */
(function () {
  const KEY = "hq_theme";

  function aplicarTema(tema) {
    document.documentElement.setAttribute("data-theme", tema);
    localStorage.setItem(KEY, tema);
  }

  function temaInicial() {
    const salvo = localStorage.getItem(KEY);
    if (salvo) return salvo;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  aplicarTema(temaInicial());

  document.addEventListener("DOMContentLoaded", () => {
    const botao = document.querySelector("[data-theme-toggle]");
    if (!botao) return;
    botao.addEventListener("click", () => {
      const atual = document.documentElement.getAttribute("data-theme");
      aplicarTema(atual === "dark" ? "light" : "dark");
    });
  });
})();

/* =========================================================
   Ícone de calçado (wireframe SVG) — reutilizado em cartões
   de produto e na página de detalhes. Traço único, sem
   preenchimento, para reforçar a linguagem de wireframe.
   ========================================================= */
function iconeCalcado(corTraco) {
  const cor = corTraco || "currentColor";
  return `
  <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 88 C20 88 26 66 40 58 C50 52 58 52 66 46 C76 39 82 24 96 22 C112 20 118 34 130 40 C144 47 158 44 168 54 C176 62 178 74 178 84 L178 92 C178 96 175 98 171 98 L26 98 C22 98 19 95 19 91 L20 88 Z"
          stroke="${cor}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M40 58 C46 64 54 68 66 68 C82 68 90 58 96 52" stroke="${cor}" stroke-width="1.4" opacity="0.55"/>
    <path d="M66 46 L70 62" stroke="${cor}" stroke-width="1.4" opacity="0.55"/>
    <path d="M82 40 L86 58" stroke="${cor}" stroke-width="1.4" opacity="0.55"/>
    <path d="M96 22 C100 30 100 38 98 46" stroke="${cor}" stroke-width="1.4" opacity="0.55"/>
    <line x1="26" y1="98" x2="26" y2="104" stroke="${cor}" stroke-width="2"/>
    <line x1="171" y1="98" x2="171" y2="104" stroke="${cor}" stroke-width="2"/>
    <line x1="26" y1="104" x2="171" y2="104" stroke="${cor}" stroke-width="2"/>
  </svg>`;
}
