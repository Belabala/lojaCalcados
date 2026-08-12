document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#login-form");
  const msg = document.querySelector("#form-msg");

  // se já existe sessão salva, pula direto para o menu
  if (sessionStorage.getItem("hq_sessao")) {
    window.location.href = "menu.html";
    return;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.textContent = "";

    const usuario = document.querySelector("#usuario").value.trim();
    const senha = document.querySelector("#senha").value;

    if (!usuario || !senha) {
      msg.textContent = "Preencha usuário e senha.";
      return;
    }

    try {
      const resp = await fetch("usuarios.json");
      const usuarios = await resp.json();

      const encontrado = usuarios.find(
        (u) => u.usuario === usuario && u.senha === senha
      );

      if (encontrado) {
        sessionStorage.setItem(
          "hq_sessao",
          JSON.stringify({ usuario: encontrado.usuario, nome: encontrado.nome })
        );
        window.location.href = "menu.html";
      } else {
        msg.textContent = "Usuário ou senha inválidos.";
      }
    } catch (err) {
      msg.textContent = "Não foi possível validar o login agora.";
      console.error(err);
    }
  });
});
