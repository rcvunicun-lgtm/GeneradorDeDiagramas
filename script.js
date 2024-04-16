let botones = document.getElementsByClassName("boton");
let mousePresionado = false;

let posx;
let posy;
let objetoActual;

let posicionIzquierda;
let posicionDerecha;

let botonSeleccionado = "ninguno";


for (const boton of botones) {
    boton.addEventListener("mousedown", function (event) {

        if (event.target.classList.contains("btn-arriba")) {
            console.log("boton arriba");
            botonSeleccionado = "boton arriba";
        } else if (event.target.classList.contains("btn-derecho")) {
            console.log("boton derecho");
            botonSeleccionado = "boton derecho";
        } else if (event.target.classList.contains("btn-abajo")) {
            console.log("boton abajo");
            botonSeleccionado = "boton abajo";
        } else if (event.target.classList.contains("btn-izquierdo")) {
            console.log("boton izquierdo");
            botonSeleccionado = "boton izquierdo";
        }

        objetoActual = event.target.parentNode;
        objetoActual.style.width = parseFloat((window.getComputedStyle(objetoActual).getPropertyValue("width"))) + "px";
        objetoActual.style.lef = parseFloat((window.getComputedStyle(objetoActual).getPropertyValue("left"))) + "px";
        // console.log(parseFloat(window.getComputedStyle(objetoActual).getPropertyValue("transform").split(",")[4]) );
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

    } else if (mousePresionado && botonSeleccionado == "boton izquierdo") {

        posicionIzquierda = parseFloat(window.getComputedStyle(objetoActual).getPropertyValue("transform").split(",")[4]);
        
        posicionDerecha = posicionIzquierda + parseFloat(objetoActual.style.width);


        let cantidadIncrementada = posicionIzquierda - event.clientX;

        let anchoFinal = parseFloat(objetoActual.style.width) + cantidadIncrementada;

        objetoActual.style.width = anchoFinal + "px";

        objetoActual.style.transform = `translate(${event.clientX}px, 200px)`;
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