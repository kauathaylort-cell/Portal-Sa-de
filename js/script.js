
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", function () {

    menu.classList.toggle("ativo");

    const aberto = menu.classList.contains("ativo");

    menuToggle.setAttribute("aria-expanded", aberto);

});

const links = menu.querySelectorAll("a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        menu.classList.remove("ativo");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});
