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

        } else if (event.target.classList.contains("btn-arriba-derecha")) {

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

        let cordenadaXinicial;
        let cordenadaXfinal;

        let cordenadaYinicial;
        let cordenadaYfinal;

        let origenX = obtenerCordernadasTransform(objetoActual).transformX + parseFloat(objetoActual.style.left) + (parseFloat(objetoActual.style.width) / 2);
        let origenY = obtenerCordernadasTransform(objetoActual).transformY + parseFloat(objetoActual.style.top) + (parseFloat(objetoActual.style.height) / 2);

        let origenRotacion = obtenerCordernadasTransform(objetoActual).rotacionZ;

        // --------------------------------------
        let x1Inicial = obtenerCordernadasTransform(objetoActual).transformX + parseFloat(objetoActual.style.left);
        let y1Inicial = obtenerCordernadasTransform(objetoActual).transformY + parseFloat(objetoActual.style.top);

        let x1Rotado = rotacionConNuevoOrigen(x1Inicial, y1Inicial, origenX, origenY, origenRotacion).x;
        let y1Rotado = rotacionConNuevoOrigen(x1Inicial, y1Inicial, origenX, origenY, origenRotacion).y;
        // --------------------------------------

        // --------------------------------------
        let x2Inicial = obtenerCordernadasTransform(objetoActual).transformX + parseFloat(objetoActual.style.left) + (parseFloat(objetoActual.style.width) / 2);
        let y2Inicial = obtenerCordernadasTransform(objetoActual).transformY + parseFloat(objetoActual.style.top);

        let x2Rotado = rotacionConNuevoOrigen(x2Inicial, y2Inicial, origenX, origenY, origenRotacion).x;
        let y2Rotado = rotacionConNuevoOrigen(x2Inicial, y2Inicial, origenX, origenY, origenRotacion).y;
        // --------------------------------------

        // --------------------------------------
        let x3Inicial = obtenerCordernadasTransform(objetoActual).transformX + parseFloat(objetoActual.style.left) + parseFloat(objetoActual.style.width);
        let y3Inicial = obtenerCordernadasTransform(objetoActual).transformY + parseFloat(objetoActual.style.top);

        let x3Rotado = rotacionConNuevoOrigen(x3Inicial, y3Inicial, origenX, origenY, origenRotacion).x;
        let y3Rotado = rotacionConNuevoOrigen(x3Inicial, y3Inicial, origenX, origenY, origenRotacion).y;
        // --------------------------------------

        // console.log(x1Rotado + " " + y1Rotado);
        // console.log(x2Rotado + " " + y2Rotado);
        // console.log(x3Rotado + " " + y3Rotado);

        // Determina el eje dominante para la detección de posición del mouse
        const ejeDominante = calcularEjeDominante(origenRotacion);

        // Compara la posición del mouse con respecto al eje dominante
        if (ejeDominante === 'x') {
            if (event.clientX < x2Rotado) {
                console.log("Está a la izquierda");
            } else {
                console.log("Está a la derecha");
            }
        } else if (ejeDominante === 'y') {
            if (event.clientY < y2Rotado) {
                console.log("Está arriba");
            } else {
                console.log("Está abajo");
            }
        }



        // if (event.clientX <= x2Rotado) {
        //     console.log("Esta a la izquierda");
        //     // cordenadaXinicial = x3Rotado;
        //     // cordenadaYinicial = y3Rotado;
        //     // cordenadaXfinal = event.clientX;
        //     // cordenadaYfinal = event.clientY;

        //     // let ancho = cordenadaXinicial - cordenadaXfinal;
        //     // let alto = cordenadaYinicial - cordenadaYfinal;
        //     // let hipotenusa = Math.sqrt(Math.pow(ancho, 2) + Math.pow(alto, 2));
        //     // let angulo = (Math.asin(ancho / hipotenusa) * 180 / Math.PI) - 90;
        //     // let alto2 = (ancho * Math.tan(angulo * Math.PI / 180));




        //     // console.log(cordenadaXinicial + ", " + cordenadaYinicial);
        //     // console.log(cordenadaXfinal + ", " + cordenadaYfinal);
        //     // console.log("Anch = " + ancho);
        //     // console.log("Alto = " + alto);
        //     // console.log("Hipo =" + hipotenusa);
        //     // console.log("Angu =" + angulo);
        //     // console.log("Alto2 =" + alto2);

        // } else if (event.clientX > x2Rotado) {
        //     console.log("Esta a la derecha");
        // }

    } else if (mousePresionado && botonSeleccionado == "boton abajo") {

        actualizarValoresEstilos(objetoActual);

    } else if (mousePresionado && botonSeleccionado == "boton arriba-izquierda") {

        actualizarValoresEstilos(objetoActual);

    } else if (mousePresionado && botonSeleccionado == "boton arriba-derecha") {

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

function calcularEjeDominante(angulo) {
    // Normaliza el ángulo para asegurarse de que esté dentro del rango de 0 a 360 grados
    angulo = (angulo + 360) % 360;

    // Determina el eje dominante en función del ángulo de rotación
    if ((angulo >= 0 && angulo < 45) || (angulo >= 315 && angulo < 360)) {
        return 'x'; // Si el ángulo está cerca de 0 grados o 360 grados, el eje X es dominante
    } else if (angulo >= 45 && angulo < 135) {
        return 'y'; // Si el ángulo está cerca de 90 grados, el eje Y es dominante
    } else if (angulo >= 135 && angulo < 225) {
        return 'x'; // Si el ángulo está cerca de 180 grados, el eje X es dominante
    } else {
        return 'y'; // Si el ángulo está cerca de 270 grados, el eje Y es dominante
    }
}

function calcularPosicionMouse(angulo, mouseX, mouseY, centroX, centroY) {
    // Calcula la diferencia entre las coordenadas del mouse y el centro de la caja
    const diffX = mouseX - centroX;
    const diffY = mouseY - centroY;

    // Aplica la inversa de la rotación a la diferencia para "desrotar" el vector
    const diffXDesrotada = diffX * Math.cos(-angulo * Math.PI / 180) - diffY * Math.sin(-angulo * Math.PI / 180);

    // Determina si el mouse está a la izquierda o a la derecha de la caja
    if (diffXDesrotada < 0) {
        return 'izquierda';
    } else {
        return 'derecha';
    }
}

// Uso de la función
// const anguloRotacion = obtenerCordernadasTransform(objetoActual).rotacionZ;
// const resultado = calcularPosicionMouse(anguloRotacion, event.clientX, event.clientY, x2Rotado, y2Rotado);
// console.log("El mouse está " + resultado + " de la caja.");



