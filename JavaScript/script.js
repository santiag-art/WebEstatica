const saludarBtn = document.getElementById("saludarBtn");

saludarBtn.addEventListener("click", function () {
    alert("¡Hola! Bienvenido a mi sitio web.");
});


const formulario = document.getElementById("contactForm");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;

    resultado.textContent = `¡Gracias por escribirnos, ${nombre}!`;

    formulario.reset();
});