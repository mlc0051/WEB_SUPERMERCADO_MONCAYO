// -------------------------------------
// Lógica sencilla de la cesta de compra
// Proyecto: La Cesta del Moncayo
// -------------------------------------

// Contador general de productos añadidos
let contadorCesta = 0;

// Elemento donde se muestra el número de productos
const elementoContador = document.getElementById("contadorCesta");

// Seleccionamos todos los botones que añaden productos
const botonesCesta = document.querySelectorAll(".boton-cesta");

// Recorremos los botones y les añadimos el evento de clic
botonesCesta.forEach(function (boton) {
    boton.addEventListener("click", function () {
        contadorCesta++;
        if (elementoContador) {
            elementoContador.textContent = contadorCesta;
        }

        // Mensaje opcional debajo del botón (solo en páginas de detalle)
        const contenedorMensaje = this.parentElement.querySelector(".mensaje-anadido");
        if (contenedorMensaje) {
            contenedorMensaje.textContent = "Producto añadido a la cesta.";
        }
    });
});
