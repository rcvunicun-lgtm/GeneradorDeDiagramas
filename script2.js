
/*
    NOTA SUPER IMPORTANTE:

    Para usar este script el elemento a escalar debe tener asociado las propiedades top y left en los estilos CSS

*/

let botones = document.getElementsByClassName("boton");
let mousePresionado = false;

let objetoActual;
let botonSeleccionado = "ninguno";

let posicionIzquierda;
let posicionDerecha;
let ancho;

let posicionArriba;
let posicionAbajo;
let alto;

let posicionIzquierdaInicial;
let posicionDerechaInicial;

let posicionArribaInicial;
let posicionAbajoInicial;

function actualizarValoresEstilos(nodoHTML) {
    nodoHTML.style.width = parseFloat(window.getComputedStyle(nodoHTML).getPropertyValue("width")) + "px";
    nodoHTML.style.height = parseFloat(window.getComputedStyle(nodoHTML).getPropertyValue("height")) + "px";
    nodoHTML.style.left = parseFloat(window.getComputedStyle(nodoHTML).getPropertyValue("left")) + "px";
    nodoHTML.style.top = parseFloat(window.getComputedStyle(nodoHTML).getPropertyValue("top")) + "px";
}

for (const boton of botones) {
    boton.addEventListener("mousedown", function (event) {

        objetoActual = event.target.parentNode;

        actualizarValoresEstilos(objetoActual);

        if (event.target.classList.contains("btn-arriba")) {
            posicionAbajo = parseFloat(objetoActual.style.top) + parseFloat(objetoActual.style.height);
            botonSeleccionado = "boton arriba";

        } else if (event.target.classList.contains("btn-derecho")) {
            posicionIzquierdaInicial = parseFloat(objetoActual.style.left);
            botonSeleccionado = "boton derecho";

        } else if (event.target.classList.contains("btn-abajo")) {
            posicionArribaInicial = parseFloat(objetoActual.style.top);
            botonSeleccionado = "boton abajo";

        } else if (event.target.classList.contains("btn-izquierdo")) {
            posicionDerecha = parseFloat(objetoActual.style.left) + parseFloat(objetoActual.style.width);
            botonSeleccionado = "boton izquierdo";
        }

        mousePresionado = true;
    })
    // 
}

window.addEventListener("mousemove", function (event) {

    if (mousePresionado && botonSeleccionado == "boton derecho") {

        actualizarValoresEstilos(objetoActual);

        posicionIzquierda = parseFloat(objetoActual.style.left);
        posicionDerecha = posicionIzquierda + parseFloat(objetoActual.style.width);
        ancho = parseFloat(objetoActual.style.width);

        let cantidadAmaximizar = event.clientX - posicionDerecha;
        objetoActual.style.width = `${ancho + cantidadAmaximizar}px`;

        if (event.clientX < posicionIzquierda) {

            if (posicionDerecha > posicionIzquierdaInicial) {

                posicionDerecha = posicionIzquierdaInicial;
            }

            botonSeleccionado = "boton izquierdo";
        }
        //  console.log(ancho);
    } else if (mousePresionado && botonSeleccionado == "boton izquierdo") {

        actualizarValoresEstilos(objetoActual);

        posicionIzquierda = parseFloat(objetoActual.style.left);
        ancho = parseFloat(posicionDerecha - posicionIzquierda);

        let cantidadAmaximizar = posicionIzquierda - event.clientX;
        objetoActual.style.width = `${ancho + cantidadAmaximizar}px`;

        let cantidadAEmpujar = posicionIzquierda - event.clientX;
        objetoActual.style.left = `${parseFloat(objetoActual.style.left) - cantidadAEmpujar}px`;

        if (event.clientX > posicionDerecha) {

            posicionIzquierdaInicial = posicionDerecha;
            objetoActual.style.left = posicionIzquierdaInicial + "px";
            botonSeleccionado = "boton derecho";
        }
    } else if (mousePresionado && botonSeleccionado == "boton arriba") {
        actualizarValoresEstilos(objetoActual);
        
        posicionArriba = parseFloat(objetoActual.style.top);
        alto = parseFloat(posicionAbajo - posicionArriba);

        let cantidadAmaximizar = posicionArriba - event.clientY;
        objetoActual.style.height = `${alto + cantidadAmaximizar}px`;

        let cantidadAEmpujar = posicionArriba - event.clientY;
        objetoActual.style.top = `${parseFloat(objetoActual.style.top) - cantidadAEmpujar}px`;

        if(event.clientY > posicionAbajo){
            posicionArribaInicial = posicionAbajo;
            objetoActual.style.top = posicionArribaInicial + "px";
            botonSeleccionado = "boton abajo";
        }

    } else if (mousePresionado && botonSeleccionado == "boton abajo") {

        actualizarValoresEstilos(objetoActual);

        posicionArriba = parseFloat(objetoActual.style.top);
        posicionAbajo = posicionArriba + parseFloat(objetoActual.style.height);
        alto = parseFloat(objetoActual.style.height);

        let cantidadAmaximizar = event.clientY - posicionAbajo;
        objetoActual.style.height = `${alto + cantidadAmaximizar}px`;

        if (event.clientY < posicionArriba) {
            if (posicionAbajo > posicionArribaInicial) {
                posicionAbajo = posicionArribaInicial;
            }
            botonSeleccionado = "boton arriba";
        }
    }
});

window.addEventListener("mouseup", function (event) {
    mousePresionado = false;
    objetoActual = null;
    botonSeleccionado = "ninguno";

});

window.addEventListener("click", function (event) {
    // console.log("Posicion en X = " + event.clientX);
    // console.log("Posicion en Y = " + event.clientY);
});

