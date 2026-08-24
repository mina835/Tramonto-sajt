const dugme = document.querySelector(".menu-toggle");
const meni = document.querySelector(".nav-menu");

dugme.addEventListener("click", function () {
    dugme.classList.toggle("active");
    meni.classList.toggle("active");
});