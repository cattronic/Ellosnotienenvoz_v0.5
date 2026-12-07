const nav = document.querySelector(".nav");

window.addEventListener("scroll", () => {
    nav.classList.toggle("nav-scroll", window.scrollY > 50);
});

const hamburguesa = document.getElementById("hamburguesa");
const navdiv = document.getElementById("navdiv");
const enlaces = document.querySelectorAll(".navlista a");

hamburguesa.addEventListener("click", () => {

    hamburguesa.classList.toggle("activo");
    navdiv.classList.toggle("activo");

    const abierto = hamburguesa.classList.contains("activo");

    hamburguesa.setAttribute("aria-expanded", abierto);

});


// Cerrar el menú al seleccionar una sección

enlaces.forEach(enlace => {

    enlace.addEventListener("click", () => {

        hamburguesa.classList.remove("activo");
        navdiv.classList.remove("activo");

        hamburguesa.setAttribute("aria-expanded", "false");

    });

});