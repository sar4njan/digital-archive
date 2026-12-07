const boutonMenu = document.querySelector(".menu-bouton");
const menu = document.querySelector("#menu-principal");

boutonMenu.addEventListener("click", () => {
  menu.classList.toggle("ouvert");

  if (menu.classList.contains("ouvert")) {
    boutonMenu.setAttribute("aria-expanded", "true");
    boutonMenu.textContent = "✕";
  } else {
    boutonMenu.setAttribute("aria-expanded", "false");
    boutonMenu.textContent = "☰";
  }
});
