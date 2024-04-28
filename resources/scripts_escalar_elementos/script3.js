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

            posicionInferior = (parseFloat(objetoActual.style.top) + parseFloat(objetoActual.style.transform.split(",")[5]) + parseFloat(objetoActual.style.height));
            botonSeleccionado = "boton arriba";

        } else if (event.target.classList.contains("btn-derecho")) {

            posicionIzquierdaInicial = parseFloat(objetoActual.style.left) + parseFloat(objetoActual.style.transform.split(",")[4]);
            botonSeleccionado = "boton derecho";

        } else if (event.target.classList.contains("btn-abajo")) {

            posicionSuperiorInicial = parseFloat(objetoActual.style.top) + parseFloat(objetoActual.style.transform.split(",")[5]);
            botonSeleccionado = "boton abajo";

        } else if (event.target.classList.contains("btn-izquierdo")) {

            // let posDerTransform = posIzqTransform + parseFloat(objetoActual.style.width);
            let posDerLeft = (parseFloat(objetoActual.style.left) + parseFloat(objetoActual.style.transform.split(",")[4]) + parseFloat(objetoActual.style.width));
            posicionDerecha = posDerLeft;
            botonSeleccionado = "boton izquierdo";
        } else if (event.target.classList.contains("btn-arriba-izquierda")) {

            let posAbjLeft = (parseFloat(objetoActual.style.top) + parseFloat(objetoActual.style.transform.split(",")[5]) + parseFloat(objetoActual.style.height));
            posicionAbajo = posAbjLeft

            let posDerLeft = (parseFloat(objetoActual.style.left) + parseFloat(objetoActual.style.transform.split(",")[4]) + parseFloat(objetoActual.style.width));
            posicionDerecha = posDerLeft;
            botonSeleccionado = "boton arriba-izquierda";
        }

        else if (event.target.classList.contains("btn-arriba-derecha")) {

            let posAbjLeft = (parseFloat(objetoActual.style.top) + parseFloat(objetoActual.style.transform.split(",")[5]) + parseFloat(objetoActual.style.height));
            posicionAbajo = posAbjLeft;

            posicionIzquierdaInicial = parseFloat(objetoActual.style.left) + parseFloat(objetoActual.style.transform.split(",")[4]);

            botonSeleccionado = "boton arriba-derecha";
        } else if (event.target.classList.contains("btn-abajo-izquierda")) {

            posicionSuperiorInicial = parseFloat(objetoActual.style.top) + parseFloat(objetoActual.style.transform.split(",")[5]);
            let posDerLeft = (parseFloat(objetoActual.style.left) + parseFloat(objetoActual.style.transform.split(",")[4]) + parseFloat(objetoActual.style.width));
            posicionDerecha = posDerLeft;

            botonSeleccionado = "boton abajo-izquierda";

        } else if (event.target.classList.contains("btn-abajo-derecha")) {

            posicionSuperiorInicial = parseFloat(objetoActual.style.top) + parseFloat(objetoActual.style.transform.split(",")[5]);
            posicionIzquierdaInicial = parseFloat(objetoActual.style.left) + parseFloat(objetoActual.style.transform.split(",")[4]);

            botonSeleccionado = "boton abajo-derecha";
        }

        mousePresionado = true;
    })
    // 
}

window.addEventListener("mousemove", function (event) {

    if (mousePresionado && botonSeleccionado == "boton derecho") {
        actualizarValoresEstilos(objetoActual);

        let posIzqTransform = parseFloat(objetoActual.style.transform.split(",")[4]);
        let posIzqLeft = parseFloat(objetoActual.style.left);
        // let posDerTransform = posIzqTransform + parseFloat(objetoActual.style.width);
        let posDerLeft = (posIzqLeft + posIzqTransform) + parseFloat(objetoActual.style.width);

        posicionIzquierda = posIzqTransform + posIzqLeft;
        posicionDerecha = posDerLeft;
        ancho = posicionDerecha - posicionIzquierda;

        let cantidadAEscalar = event.clientX - posicionDerecha;
        objetoActual.style.width = `${ancho + cantidadAEscalar}px`;

        if (event.clientX < posicionIzquierda) {

            if (posicionDerecha > posicionIzquierdaInicial) {

                posicionDerecha = posicionIzquierdaInicial;
            }

            botonSeleccionado = "boton izquierdo";
        }

    } else if (mousePresionado && botonSeleccionado == "boton izquierdo") {

        actualizarValoresEstilos(objetoActual);

        let posIzqTransform = parseFloat(objetoActual.style.transform.split(",")[4]);
        let posIzqLeft = parseFloat(objetoActual.style.left);


        posicionIzquierda = posIzqTransform + posIzqLeft;
        ancho = posicionDerecha - posicionIzquierda;

        let cantidadAEscalar = posicionIzquierda - event.clientX;
        objetoActual.style.width = `${ancho + cantidadAEscalar}px`;

        let cantidadAEmpujar = posicionIzquierda - event.clientX;
        objetoActual.style.left = `${parseFloat(objetoActual.style.left) - cantidadAEmpujar}px`;

        if (event.clientX > posicionDerecha) {

            posicionIzquierdaInicial = posicionDerecha;
            objetoActual.style.left = posicionIzquierdaInicial + "px";
            objetoActual.style.transform = `translate(${0}px,${parseFloat(objetoActual.style.transform.split(",")[5])}px)`;
            botonSeleccionado = "boton derecho";
        }
    } else if (mousePresionado && botonSeleccionado == "boton arriba") {

        actualizarValoresEstilos(objetoActual);

        contenedor.style.transformOrigin = "bottom center";

        let posiconSuperiorTransform = obtenerCordernadasTransform(objetoActual).transformY
        let posicionSuperiorTop = parseFloat(objetoActual.style.top);

        let aumentarAlturaY = 0;
        let alturaRespectoX = 0;
        let agregarAlturaDeX = 0;

        let puntoOriginal = { x: obtenerCordernadasTransform(objetoActual).transformX + parseFloat(objetoActual.style.left) + (parseFloat(objetoActual.style.width) / 2), y: obtenerCordernadasTransform(objetoActual).transformY + parseFloat(objetoActual.style.top) };
        let nuevoOrigen = { x: obtenerCordernadasTransform(objetoActual).transformX + parseFloat(objetoActual.style.left) + (parseFloat(objetoActual.style.width) / 2), y: obtenerCordernadasTransform(objetoActual).transformY + parseFloat(objetoActual.style.top) + (parseFloat(objetoActual.style.height)) };
        let anguloRotacion = obtenerCordernadasTransform(objetoActual).rotacionZ;
        let coordenadasRotadas = rotacionConNuevoOrigen(puntoOriginal.x, puntoOriginal.y, nuevoOrigen.x, nuevoOrigen.y, anguloRotacion);

        aumentarAlturaY = coordenadasRotadas.y - event.clientY

        /*
            Es necesario usar la altura respecto a X ya que cuando el elemento tiene una rotacion
            superior a cero grados este tambien puede crecer si movemos el muse de izquierda a derecha
        */
        alturaRespectoX = event.clientX - coordenadasRotadas.x;
        agregarAlturaDeX = (alturaRespectoX * Math.tan(obtenerCordernadasTransform(objetoActual).rotacionZ * Math.PI / 180));

        posicionSuperior = posiconSuperiorTransform + posicionSuperiorTop;
        alturaElemento = posicionInferior - posicionSuperior;

        objetoActual.style.height = `${alturaElemento + aumentarAlturaY + agregarAlturaDeX}px`;
        objetoActual.style.top = `${parseFloat(objetoActual.style.top) - aumentarAlturaY - agregarAlturaDeX}px`;

        if (event.clientY > posicionInferior) {

            posicionSuperiorInicial = posicionInferior;
            objetoActual.style.top = posicionSuperiorInicial + "px";
            objetoActual.style.transform = `translate(${obtenerCordernadasTransform(objetoActual).transformX}px,${0}px) rotate(${obtenerCordernadasTransform(objetoActual).rotacionZ}deg)`;
            objetoActual.style.transformOrigin = "top center";
            botonSeleccionado = "boton abajo";

        }

    } else if (mousePresionado && botonSeleccionado == "boton abajo") {

        actualizarValoresEstilos(objetoActual);

        contenedor.style.transformOrigin = "top center";

        let posiconSuperiorTransform = obtenerCordernadasTransform(objetoActual).transformY
        let posicionSuperiorTop = parseFloat(objetoActual.style.top);

        let aumentarAlturaY = 0;
        let alturaRespectoX = 0;
        let agregarAlturaDeX = 0;

        let puntoOriginal = { x: obtenerCordernadasTransform(objetoActual).transformX + parseFloat(objetoActual.style.left) + (parseFloat(objetoActual.style.width) / 2), y: obtenerCordernadasTransform(objetoActual).transformY + parseFloat(objetoActual.style.top) + parseFloat(objetoActual.style.height)};
        let nuevoOrigen = { x: obtenerCordernadasTransform(objetoActual).transformX + parseFloat(objetoActual.style.left) + (parseFloat(objetoActual.style.width) / 2), y: obtenerCordernadasTransform(objetoActual).transformY + parseFloat(objetoActual.style.top)};
        let anguloRotacion = obtenerCordernadasTransform(objetoActual).rotacionZ;
        let coordenadasRotadas = rotacionConNuevoOrigen(puntoOriginal.x, puntoOriginal.y, nuevoOrigen.x, nuevoOrigen.y, anguloRotacion);

        aumentarAlturaY =  event.clientY - coordenadasRotadas.y;

        /*
            Es necesario usar la altura respecto a X ya que cuando el elemento tiene una rotacion
            superior a cero grados este tambien puede crecer si movemos el muse de izquierda a derecha
        */
        alturaRespectoX = event.clientX - coordenadasRotadas.x;
        agregarAlturaDeX = (alturaRespectoX * Math.tan(obtenerCordernadasTransform(objetoActual).rotacionZ * Math.PI / 180));

        posicionSuperior = posiconSuperiorTransform + posicionSuperiorTop;
        posicionInferior = (posicionSuperiorTop + posiconSuperiorTransform) + parseFloat(objetoActual.style.height);

        alturaElemento = posicionInferior - posicionSuperior;

        objetoActual.style.height = `${alturaElemento + aumentarAlturaY - agregarAlturaDeX}px`;

        if (event.clientY < posicionSuperior) {

            if (posicionInferior > posicionSuperiorInicial) {

                posicionInferior = posicionSuperiorInicial;
            }
            objetoActual.style.transformOrigin = "bottom center";
            botonSeleccionado = "boton arriba";
        }
    } else if (mousePresionado && botonSeleccionado == "boton arriba-izquierda") {

        actualizarValoresEstilos(objetoActual);

        let posArriTransform = parseFloat(objetoActual.style.transform.split(",")[5]);
        let posArriLeft = parseFloat(objetoActual.style.top);

        posicionSuperior = posArriTransform + posArriLeft;
        alturaElemento = posicionInferior - posicionSuperior;

        let cantidadAEscalarArriba = posicionSuperior - event.clientY;
        objetoActual.style.height = `${alturaElemento + cantidadAEscalarArriba}px`;

        let cantidadAEmpujarArriba = posicionSuperior - event.clientY;
        objetoActual.style.top = `${parseFloat(objetoActual.style.top) - cantidadAEmpujarArriba}px`;

        if (event.clientY > posicionInferior) {

            posicionSuperiorInicial = posicionInferior;
            objetoActual.style.top = posicionSuperiorInicial + "px";
            objetoActual.style.transform = `translate(${parseFloat(objetoActual.style.transform.split(",")[4])}px,${0}px)`;
            botonSeleccionado = "boton abajo-izquierda";
        }


        let posIzqTransform = parseFloat(objetoActual.style.transform.split(",")[4]);
        let posIzqLeft = parseFloat(objetoActual.style.left);


        posicionIzquierda = posIzqTransform + posIzqLeft;
        ancho = posicionDerecha - posicionIzquierda;

        let cantidadAEscalarIzquierda = posicionIzquierda - event.clientX;
        objetoActual.style.width = `${ancho + cantidadAEscalarIzquierda}px`;

        let cantidadAEmpujarIzquierda = posicionIzquierda - event.clientX;
        objetoActual.style.left = `${parseFloat(objetoActual.style.left) - cantidadAEmpujarIzquierda}px`;

        if (event.clientX > posicionDerecha) {

            posicionIzquierdaInicial = posicionDerecha;
            objetoActual.style.left = posicionIzquierdaInicial + "px";
            objetoActual.style.transform = `translate(${0}px,${parseFloat(objetoActual.style.transform.split(",")[5])}px)`;
            botonSeleccionado = "boton arriba-derecha";
        }

    }

    else if (mousePresionado && botonSeleccionado == "boton arriba-derecha") {

        actualizarValoresEstilos(objetoActual);

        let posArriTransform = parseFloat(objetoActual.style.transform.split(",")[5]);
        let posArriLeft = parseFloat(objetoActual.style.top);

        posicionArriba = posArriTransform + posArriLeft;
        alto = posicionAbajo - posicionArriba;

        let cantidadAEscalarArriba = posicionArriba - event.clientY;
        objetoActual.style.height = `${alto + cantidadAEscalarArriba}px`;

        let cantidadAEmpujar = posicionArriba - event.clientY;
        objetoActual.style.top = `${parseFloat(objetoActual.style.top) - cantidadAEmpujar}px`;

        if (event.clientY > posicionAbajo) {

            posicionSuperiorInicial = posicionAbajo;
            objetoActual.style.top = posicionSuperiorInicial + "px";
            objetoActual.style.transform = `translate(${parseFloat(objetoActual.style.transform.split(",")[4])}px,${0}px)`;
            botonSeleccionado = "boton abajo-derecha";
        }

        let posIzqTransform = parseFloat(objetoActual.style.transform.split(",")[4]);
        let posIzqLeft = parseFloat(objetoActual.style.left);
        // let posDerTransform = posIzqTransform + parseFloat(objetoActual.style.width);
        let posDerLeft = (posIzqLeft + posIzqTransform) + parseFloat(objetoActual.style.width);

        posicionIzquierda = posIzqTransform + posIzqLeft;
        posicionDerecha = posDerLeft;
        ancho = posicionDerecha - posicionIzquierda;

        let cantidadAEscalarDerecha = event.clientX - posicionDerecha;
        objetoActual.style.width = `${ancho + cantidadAEscalarDerecha}px`;

        if (event.clientX < posicionIzquierda) {

            if (posicionDerecha > posicionIzquierdaInicial) {

                posicionDerecha = posicionIzquierdaInicial;
            }

            botonSeleccionado = "boton arriba-izquierda";
        }

    } else if (mousePresionado && botonSeleccionado == "boton abajo-izquierda") {

        actualizarValoresEstilos(objetoActual);

        let posArriTransform = parseFloat(objetoActual.style.transform.split(",")[5]);
        let posArriTop = parseFloat(objetoActual.style.top);
        // let posAbajTransform = posArriTransform + parseFloat(objetoActual.style.height);
        let posAbajTop = (posArriTop + posArriTransform) + parseFloat(objetoActual.style.height);

        posicionArriba = posArriTransform + posArriTop;
        posicionAbajo = posAbajTop;
        alto = posicionAbajo - posicionArriba;

        let cantidadAEscalarAbajo = event.clientY - posicionAbajo;
        objetoActual.style.height = `${alto + cantidadAEscalarAbajo}px`;

        if (event.clientY < posicionArriba) {

            if (posicionAbajo > posicionSuperiorInicial) {

                posicionAbajo = posicionSuperiorInicial;
            }
            botonSeleccionado = "boton arriba-izquierda";
        }


        let posIzqTransform = parseFloat(objetoActual.style.transform.split(",")[4]);
        let posIzqLeft = parseFloat(objetoActual.style.left);


        posicionIzquierda = posIzqTransform + posIzqLeft;
        ancho = posicionDerecha - posicionIzquierda;

        let cantidadAEscalarIzquierda = posicionIzquierda - event.clientX;
        objetoActual.style.width = `${ancho + cantidadAEscalarIzquierda}px`;

        let cantidadAEmpujar = posicionIzquierda - event.clientX;
        objetoActual.style.left = `${parseFloat(objetoActual.style.left) - cantidadAEmpujar}px`;

        if (event.clientX > posicionDerecha) {

            posicionIzquierdaInicial = posicionDerecha;
            objetoActual.style.left = posicionIzquierdaInicial + "px";
            objetoActual.style.transform = `translate(${0}px,${parseFloat(objetoActual.style.transform.split(",")[5])}px)`;
            botonSeleccionado = "boton abajo-derecha";
        }

    } else if (mousePresionado && botonSeleccionado == "boton abajo-derecha") {

        actualizarValoresEstilos(objetoActual);

        let posArriTransform = parseFloat(objetoActual.style.transform.split(",")[5]);
        let posArriTop = parseFloat(objetoActual.style.top);
        // let posAbajTransform = posArriTransform + parseFloat(objetoActual.style.height);
        let posAbajTop = (posArriTop + posArriTransform) + parseFloat(objetoActual.style.height);

        posicionArriba = posArriTransform + posArriTop;
        posicionAbajo = posAbajTop;
        alto = posicionAbajo - posicionArriba;

        let cantidadAEscalarAbajo = event.clientY - posicionAbajo;
        objetoActual.style.height = `${alto + cantidadAEscalarAbajo}px`;

        if (event.clientY < posicionArriba) {

            if (posicionAbajo > posicionSuperiorInicial) {

                posicionAbajo = posicionSuperiorInicial;
            }
            botonSeleccionado = "boton arriba-derecha";
        }


        let posIzqTransform = parseFloat(objetoActual.style.transform.split(",")[4]);
        let posIzqLeft = parseFloat(objetoActual.style.left);
        // let posDerTransform = posIzqTransform + parseFloat(objetoActual.style.width);
        let posDerLeft = (posIzqLeft + posIzqTransform) + parseFloat(objetoActual.style.width);

        posicionIzquierda = posIzqTransform + posIzqLeft;
        posicionDerecha = posDerLeft;
        ancho = posicionDerecha - posicionIzquierda;

        let cantidadAEscalarDerecja = event.clientX - posicionDerecha;
        objetoActual.style.width = `${ancho + cantidadAEscalarDerecja}px`;

        if (event.clientX < posicionIzquierda) {

            if (posicionDerecha > posicionIzquierdaInicial) {

                posicionDerecha = posicionIzquierdaInicial;
            }

            botonSeleccionado = "boton abajo-izquierda";
        }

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
