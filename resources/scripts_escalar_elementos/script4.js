/*
    NOTA SUPER IMPORTANTE:

    Para usar este script el elemento a escalar debe tener asociado las propiedades top y left y transform:translate en los estilos CSS
*/

let botones = document.getElementsByClassName("boton");
let mousePresionado = false;

let objetoActual;
let botonSeleccionado = "ninguno";

let posicionIzquierda;
let posicionDerecha;
let ancho;

let posicionSuperior;
let posicionInferior;
let alturaElemento;

let posicionIzquierdaInicial;
let posicionDerechaInicial;

let posicionSuperiorInicial;
let posicionInferiorInicial;

let primerElementoSeleccionado = null;

let posXBoton;
let posYBoton;

function actualizarValoresEstilos(nodoHTML) {
    nodoHTML.style.width = parseFloat(window.getComputedStyle(nodoHTML).getPropertyValue("width")) + "px";
    nodoHTML.style.height = parseFloat(window.getComputedStyle(nodoHTML).getPropertyValue("height")) + "px";
    nodoHTML.style.left = parseFloat(window.getComputedStyle(nodoHTML).getPropertyValue("left")) + "px";
    nodoHTML.style.top = parseFloat(window.getComputedStyle(nodoHTML).getPropertyValue("top")) + "px";
    nodoHTML.style.transform = window.getComputedStyle(nodoHTML).getPropertyValue("transform");
}

for (const boton of botones) {
    boton.addEventListener("mousedown", function (event) {

        primerElementoSeleccionado = event.target;
        objetoActual = event.target.parentNode;

        actualizarValoresEstilos(objetoActual);

        if (event.target.classList.contains("btn-arriba")) {

            botonSeleccionado = "boton arriba";

        } else if (event.target.classList.contains("btn-derecho")) {

            botonSeleccionado = "boton derecho";

        } else if (event.target.classList.contains("btn-abajo")) {

            botonSeleccionado = "boton abajo";

        } else if (event.target.classList.contains("btn-izquierdo")) {

            botonSeleccionado = "boton izquierdo";

        } else if (event.target.classList.contains("btn-arriba-izquierda")) {

            botonSeleccionado = "boton arriba-izquierda";

        }else if (event.target.classList.contains("btn-arriba-derecha")) {

            botonSeleccionado = "boton arriba-derecha";

        } else if (event.target.classList.contains("btn-abajo-izquierda")) {

            botonSeleccionado = "boton abajo-izquierda";

        } else if (event.target.classList.contains("btn-abajo-derecha")) {

            botonSeleccionado = "boton abajo-derecha";
        }

        mousePresionado = true;
    })
    // 
}

window.addEventListener("mousemove", function (event) {

    if (mousePresionado && botonSeleccionado == "boton derecho") {
        
        actualizarValoresEstilos(objetoActual);

    } else if (mousePresionado && botonSeleccionado == "boton izquierdo") {

        actualizarValoresEstilos(objetoActual);

    } else if (mousePresionado && botonSeleccionado == "boton arriba") {

        actualizarValoresEstilos(objetoActual);

    } else if (mousePresionado && botonSeleccionado == "boton abajo") {

        actualizarValoresEstilos(objetoActual);

    } else if (mousePresionado && botonSeleccionado == "boton arriba-izquierda") {

        actualizarValoresEstilos(objetoActual);

    }else if (mousePresionado && botonSeleccionado == "boton arriba-derecha") {

        actualizarValoresEstilos(objetoActual);

    } else if (mousePresionado && botonSeleccionado == "boton abajo-izquierda") {

        actualizarValoresEstilos(objetoActual);

    } else if (mousePresionado && botonSeleccionado == "boton abajo-derecha") {

        actualizarValoresEstilos(objetoActual);

    }

    if (contenedor_oprimido && primerElementoSeleccionado == contenedor) {

        actualizarValoresEstilos(contenedor);
        contenedor.style.transformOrigin = "center center";
        contenedor.style.transform = `translate(${(event.clientX - parseFloat(contenedor.style.left) - parseFloat(contenedor.style.width) / 2)}px, ${(event.clientY - parseFloat(contenedor.style.top)) - parseFloat(contenedor.style.height) / 2}px) rotate(${obtenerCordernadasTransform(contenedor).rotacionZ}deg)`;

    }
});

window.addEventListener("mouseup", function (event) {
    mousePresionado = false;
    objetoActual = null;
    botonSeleccionado = "ninguno";
    contenedor_oprimido = false
    primerElementoSeleccionado = null;
});

window.addEventListener("click", function (event) {
    // console.log("Posicion en X = " + event.clientX);
    // console.log("Posicion en Y = " + event.clientY);
});

let contenedor_oprimido = false;
let contenedor = document.getElementsByClassName("contenedor")[0];
contenedor.addEventListener("mousedown", function (event) {
    primerElementoSeleccionado = event.target;
    contenedor_oprimido = true;

});

function obtenerCordernadasTransform(elementoHTML) {
    // Obtener el estilo computado
    let estilo = window.getComputedStyle(elementoHTML);

    //Obtener la transformacion en forma de matrix
    let trasformacionMatrix = estilo.getPropertyValue("transform");

    //Extraer los valores de la matriz
    let valores = trasformacionMatrix.match(/matrix\((.+)\)/)[1].split(`, `);

    //Extraer los valores relevantes para la rotacion
    let a = parseFloat(valores[0]);
    let b = parseFloat(valores[1]);
    let c = parseFloat(valores[2]);
    let d = parseFloat(valores[3]);
    let e = parseFloat(valores[4]);
    let f = parseFloat(valores[5]);

    let gradosZ = Math.atan2(b, a) * (180 / Math.PI);

    let cordenadas = {
        transformX: e,
        transformY: f,
        rotacionZ: parseFloat(gradosZ)

    }
    return cordenadas;
}

//  La funcion getBoundingClientRect() obtiene las cordebadas actuales del elemeto HTML
function obtenerCordernadasBounding(elementoHTML) {
    return elementoHTML.getBoundingClientRect();
}

/*
    Esta funcion me va a permitir obtener las cordenadas X e Y de una cordenada especifica despues de haber sido rotada
    una X cantidad de grados.
    Esta funcion la voy a usar para obtener las cordenadas de de un boton del elemento HTML y si el elemento html esta
    rotado entonces agrandarlo o no segun si muevo el mouse en el el eje X asi como pasa en los editores de graficos como
    powert point o word.
*/

function rotacionConNuevoOrigen(x, y, origenX, origenY, angulo) {
    // Convertir el ángulo a radianes
    var anguloRad = angulo * Math.PI / 180;

    // Calcular las coordenadas relativas al nuevo origen
    var xRel = x - origenX;
    var yRel = y - origenY;

    // Aplicar la rotación utilizando las coordenadas relativas al nuevo origen
    var xRotado = xRel * Math.cos(anguloRad) - yRel * Math.sin(anguloRad);
    var yRotado = xRel * Math.sin(anguloRad) + yRel * Math.cos(anguloRad);

    // Convertir las coordenadas rotadas de regreso al sistema de coordenadas original
    var xFinal = xRotado + origenX;
    var yFinal = yRotado + origenY;

    return { x: xFinal, y: yFinal };
}
