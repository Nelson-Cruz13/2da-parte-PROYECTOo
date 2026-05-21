// BOTÓN MODO OSCURO

const botonModo = document.getElementById("modoBtn");

botonModo.addEventListener("click", () => {

    // Cambia clase dark-mode al body
    document.body.classList.toggle("dark-mode");

    // Cambiar texto del botón
    if (document.body.classList.contains("dark-mode")) {
        botonModo.textContent = " Modo Claro";
    } else {
        botonModo.textContent = " Modo Oscuro";
    }

});

// ==========================
// CALCULAR COMPRA
// ==========================

function calcularCompra(){

    // OBTENER TODOS LOS CHECKBOX

    const productos = document.querySelectorAll(".producto");

    // TOTAL

    let total = 0;

    // RECORRER PRODUCTOS

    productos.forEach(function(producto){

        // SI ESTÁ MARCADO

        if(producto.checked){

            total += Number(producto.value);

        }

    });

    // MOSTRAR TOTAL

    document.getElementById("resultado").innerHTML =

    "Total: S/" + total;

}