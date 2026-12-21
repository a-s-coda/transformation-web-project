// Menu mobile: abre e fecha ao clicar no botão

// Pega os elementos da página
const botaoMenu = document.querySelector(".menu-botao");
const menu = document.querySelector("#menu");

if (botaoMenu && menu) {
  botaoMenu.addEventListener("click", function () {
    const aberto = menu.classList.toggle("menu-aberto");
    botaoMenu.setAttribute("aria-expanded", String(aberto));
  });

  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.remove("menu-aberto");
      botaoMenu.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      menu.classList.remove("menu-aberto");
      botaoMenu.setAttribute("aria-expanded", "false");
      botaoMenu.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768) {
      menu.classList.remove("menu-aberto");
      botaoMenu.setAttribute("aria-expanded", "false");
    }
  });
}
