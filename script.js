let botones = document.getElementsByClassName("boton");
let mousePresionado = false;

let posx;
let posy;
let objetoActual;

let posicionIzquierda;
let posicionDerecha;

let posicionArriba;
let posicionAbajo;

let botonSeleccionado = "ninguno";


for (const boton of botones) {
    boton.addEventListener("mousedown", function (event) {

        if (event.target.classList.contains("btn-arriba")) {

            botonSeleccionado = "boton arriba";
        } else if (event.target.classList.contains("btn-derecho")) {

            botonSeleccionado = "boton derecho";
        } else if (event.target.classList.contains("btn-abajo")) {

            botonSeleccionado = "boton abajo";
        } else if (event.target.classList.contains("btn-izquierdo")) {

            botonSeleccionado = "boton izquierdo";
        }

        objetoActual = event.target.parentNode;

        objetoActual.style.width = parseFloat((window.getComputedStyle(objetoActual).getPropertyValue("width"))) + "px";
        objetoActual.style.lef = parseFloat((window.getComputedStyle(objetoActual).getPropertyValue("left"))) + "px";

        objetoActual.style.height = parseFloat((window.getComputedStyle(objetoActual).getPropertyValue("height"))) + "px";
        objetoActual.style.top = parseFloat((window.getComputedStyle(objetoActual).getPropertyValue("top"))) + "px";
        mousePresionado = true;

    })
    // 
}

window.addEventListener("mousemove", function (event) {


    if (mousePresionado && botonSeleccionado == "boton derecho") {

        posicionIzquierda = parseFloat(window.getComputedStyle(objetoActual).getPropertyValue("transform").split(",")[4]);

        posicionDerecha = posicionIzquierda + parseFloat(objetoActual.style.width);

        let cantidadIncrementada = event.clientX - posicionDerecha;

        let anchoFinal = parseFloat(objetoActual.style.width) + cantidadIncrementada;

        objetoActual.style.width = anchoFinal + "px";

        if (event.clientX < posicionIzquierda) {
            botonSeleccionado = "boton izquierdo";
        }

    } else if (mousePresionado && botonSeleccionado == "boton izquierdo") {

        posicionIzquierda = parseFloat(window.getComputedStyle(objetoActual).getPropertyValue("transform").split(",")[4]);
        posicionArriba = parseFloat(window.getComputedStyle(objetoActual).getPropertyValue("transform").split(",")[5]);

        posicionDerecha = posicionIzquierda + parseFloat(objetoActual.style.width);


        let cantidadIncrementada = posicionIzquierda - event.clientX;

        let anchoFinal = parseFloat(objetoActual.style.width) + cantidadIncrementada;

        objetoActual.style.width = anchoFinal + "px";

        if (event.clientX > posicionDerecha) {

            botonSeleccionado = "boton derecho";
        }else{

            objetoActual.style.transform = `translate(${event.clientX}px,${posicionArriba}px)`;
        }
    }

    else if (mousePresionado && botonSeleccionado == "boton arriba") {
        // console.log("incrementando alto");
        posicionIzquierda = parseFloat(window.getComputedStyle(objetoActual).getPropertyValue("transform").split(",")[4]);
        posicionArriba = parseFloat(window.getComputedStyle(objetoActual).getPropertyValue("transform").split(",")[5]);

        posicionAbajo = posicionArriba + parseFloat(objetoActual.style.height);

        let cantidadIncrementada = posicionArriba - event.clientY;

        let altoFinal = parseFloat(objetoActual.style.height) + cantidadIncrementada;

        objetoActual.style.height = altoFinal + "px";
     
        if (event.clientY > posicionAbajo) {

            botonSeleccionado = "boton abajo";
        }else{
            objetoActual.style.transform = `translate(${posicionIzquierda}px, ${event.clientY}px)`;
        }
    } else if (mousePresionado && botonSeleccionado == "boton abajo") {
        // console.log("incrementando alto");
        posicionIzquierda = parseFloat(window.getComputedStyle(objetoActual).getPropertyValue("transform").split(",")[4]);

        posicionArriba = parseFloat(window.getComputedStyle(objetoActual).getPropertyValue("transform").split(",")[5]);

        posicionAbajo = posicionArriba + parseFloat(objetoActual.style.height);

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

window.addEventListener("mousedown", function (event) {
    // console.log(event.clientX); //380
    // console.log(event.clientY);
});