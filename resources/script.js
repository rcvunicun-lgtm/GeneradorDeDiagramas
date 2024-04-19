
/*
    NOTA SUPER IMPORTANTE:

    Para usar este script el elemento a escalar debe tener asociado la propiedad transform:translate(x,y) en los estilos CSS

*/

let botones = document.getElementsByClassName("boton");
let mousePresionado = false;

let objetoActual;
let botonSeleccionado = "ninguno";

let posicionIzquierda;
let posicionDerecha;

let posicionArriba;
let posicionAbajo;

let posicionIzquierdaInicial;
let posicionDerechaInicial;

let posicionArribaInicial;
let posicionAbajoInicial;


function actualizarValoresEstilos(nodoHTML) {
    nodoHTML.style.width = parseFloat(window.getComputedStyle(nodoHTML).getPropertyValue("width")) + "px";
    nodoHTML.style.height = parseFloat(window.getComputedStyle(nodoHTML).getPropertyValue("height")) + "px";
    nodoHTML.style.transform = window.getComputedStyle(nodoHTML).getPropertyValue("transform");
}

for (const boton of botones) {
    boton.addEventListener("mousedown", function (event) {

        objetoActual = event.target.parentNode;

        actualizarValoresEstilos(objetoActual);

        posicionIzquierdaInicial = parseFloat(objetoActual.style.transform.split(",")[4]);
        posicionArribaInicial = parseFloat(objetoActual.style.transform.split(",")[5]);

        if (event.target.classList.contains("btn-arriba")) {

            posicionAbajoInicial = posicionArribaInicial + parseFloat(objetoActual.style.height);
            botonSeleccionado = "boton arriba";

        } else if (event.target.classList.contains("btn-derecho")) {

            posicionDerechaInicial = posicionIzquierdaInicial;
            botonSeleccionado = "boton derecho";

        } else if (event.target.classList.contains("btn-abajo")) {

            posicionAbajoInicial = posicionArribaInicial;
            botonSeleccionado = "boton abajo";

        } else if (event.target.classList.contains("btn-izquierdo")) {

            posicionDerechaInicial = posicionIzquierdaInicial + parseFloat(objetoActual.style.width);
            botonSeleccionado = "boton izquierdo";

        }

        mousePresionado = true;
    })
    // 
}

window.addEventListener("mousemove", function (event) {

    if (mousePresionado && botonSeleccionado == "boton derecho") {

        actualizarValoresEstilos(objetoActual);

        posicionIzquierda = posicionIzquierdaInicial;

        posicionDerecha = posicionIzquierda + parseFloat(objetoActual.style.width);

        posicionArriba = parseFloat(objetoActual.style.transform.split(",")[5]);

        objetoActual.style.transform = `translate(${posicionIzquierda}px,${posicionArriba}px)`;

        let cantidadIncrementada = event.clientX - posicionDerecha;

        let anchoFinal = parseFloat(objetoActual.style.width) + cantidadIncrementada;

        objetoActual.style.width = anchoFinal + "px";

        if (event.clientX < posicionIzquierda) {

            botonSeleccionado = "boton izquierdo";
        }

    } else if (mousePresionado && botonSeleccionado == "boton izquierdo") {

        actualizarValoresEstilos(objetoActual);

        posicionIzquierda = parseFloat(objetoActual.style.transform.split(",")[4]);

        posicionArriba = parseFloat(objetoActual.style.transform.split(",")[5]);

        posicionDerecha = posicionIzquierda + parseFloat(objetoActual.style.width);

        let cantidadIncrementada;

        if (posicionDerecha > posicionDerechaInicial) {

            let descuadre = posicionDerecha - posicionDerechaInicial;
            cantidadIncrementada = (posicionIzquierda - descuadre) - event.clientX;

        } else {

            cantidadIncrementada = posicionIzquierda - event.clientX;

        }

        let anchoFinal = parseFloat(objetoActual.style.width) + cantidadIncrementada;

        objetoActual.style.width = anchoFinal + "px";

        if (event.clientX > posicionDerecha) {

            posicionIzquierdaInicial = posicionDerecha;
            botonSeleccionado = "boton derecho";

        } else {

            objetoActual.style.transform = `translate(${event.clientX}px,${posicionArriba}px)`;
        }
    } else if (mousePresionado && botonSeleccionado == "boton arriba") {

        actualizarValoresEstilos(objetoActual);

        posicionArriba = parseFloat(objetoActual.style.transform.split(",")[5]);

        posicionIzquierda = parseFloat(objetoActual.style.transform.split(",")[4]);

        posicionAbajo = posicionArriba + parseFloat(objetoActual.style.height);

        let cantidadIncrementada;

        if (posicionAbajo > posicionAbajoInicial) {

            let descuadre = posicionAbajo - posicionAbajoInicial;
            cantidadIncrementada = (posicionArriba - descuadre) - event.clientY;

        } else {

            cantidadIncrementada = posicionArriba - event.clientY;

        }

        let altoFinal = parseFloat(objetoActual.style.height) + cantidadIncrementada;

        objetoActual.style.height = altoFinal + "px";

        if (event.clientY > posicionAbajo) {

            posicionArribaInicial = posicionAbajo;
            botonSeleccionado = "boton abajo";

        } else {

            objetoActual.style.transform = `translate(${posicionIzquierda}px,${event.clientY}px)`;
        }

    } else if (mousePresionado && botonSeleccionado == "boton abajo") {

        actualizarValoresEstilos(objetoActual);

        posicionArriba = posicionArribaInicial;

        posicionAbajo = posicionArriba + parseFloat(objetoActual.style.height);

        posicionIzquierda = parseFloat(objetoActual.style.transform.split(",")[4]);

        objetoActual.style.transform = `translate(${posicionIzquierda}px,${posicionArriba}px)`;

        let cantidadIncrementada = event.clientY - posicionAbajo;

        let altoFinal = parseFloat(objetoActual.style.height) + cantidadIncrementada;

        objetoActual.style.height = altoFinal + "px";

        if (event.clientY < posicionArriba) {

            botonSeleccionado = "boton arriba";
        }
    }
});

window.addEventListener("mouseup", function (event) {
    mousePresionado = false;
    objetoActual = null;
    botonSeleccionado = "ninguno";
});
