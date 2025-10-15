let $ = document;

let menu = $.querySelector(".menu");
let menuAction = $.querySelector(".menu-action");
let closeMenu = $.querySelector(".close-menu");

menu.addEventListener("click", () => {
  menuAction.style.display = "block";
});


closeMenu.addEventListener("click", () => {
    menuAction.style.display = "none"
})