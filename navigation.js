const projectMenu = document.querySelector(".project-menu");

document.addEventListener("click", (event) => {
  if (!projectMenu.contains(event.target) || event.target.closest(".project-menu-links a")) {
    projectMenu.open = false;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projectMenu.open) {
    event.preventDefault();
    projectMenu.open = false;
    projectMenu.querySelector("summary").focus();
  }
});

window.addEventListener("pageshow", () => { projectMenu.open = false; });
