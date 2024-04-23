function actualizarValoresEstilos(nodoHTML) {
    nodoHTML.style.width = parseFloat(window.getComputedStyle(nodoHTML).getPropertyValue("width")) + "px";
    nodoHTML.style.height = parseFloat(window.getComputedStyle(nodoHTML).getPropertyValue("height")) + "px";
    nodoHTML.style.left = parseFloat(window.getComputedStyle(nodoHTML).getPropertyValue("left")) + "px";
    nodoHTML.style.top = parseFloat(window.getComputedStyle(nodoHTML).getPropertyValue("top")) + "px";
    nodoHTML.style.transform = window.getComputedStyle(nodoHTML).getPropertyValue("transform");
}

//  La funcion getBoundingClientRect() obtiene las cordebadas actuales del elemeto HTML
function obtenerCordernadasBounding(elementoHTML) {
    return elementoHTML.getBoundingClientRect();
}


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


let contenedor = document.getElementsByClassName("contenedor")[0];

actualizarValoresEstilos(contenedor);

window.addEventListener("click", function (event) {
    console.log("Posicion en X = " + event.clientX);
    console.log("Posicion en Y = " + event.clientY);

    // console.log("Posicion en X1 = " + (parseFloat(contenedor.style.left) + obtenerCordernadasTransform(contenedor).transformX));
    // console.log("Posicion en Y1 = " + (parseFloat(contenedor.style.top) + obtenerCordernadasTransform(contenedor).transformY));

    // console.log("-------------------------------");

    // console.log("Posicion en X2 = " + (parseFloat(contenedor.style.left) + obtenerCordernadasTransform(contenedor).transformX + parseFloat(contenedor.style.width)));
    // console.log("Posicion en Y2 = " + (parseFloat(contenedor.style.top) + obtenerCordernadasTransform(contenedor).transformY));

    // console.log("-------------------------------");

    // console.log("Posicion en X3 = " + (parseFloat(contenedor.style.left) + obtenerCordernadasTransform(contenedor).transformX + parseFloat(contenedor.style.width)));
    // console.log("Posicion en Y3 = " + (parseFloat(contenedor.style.top) + obtenerCordernadasTransform(contenedor).transformY + parseFloat(contenedor.style.height)  ));

    // console.log("-------------------------------");

    // console.log("Posicion en X4 = " + (parseFloat(contenedor.style.left) + obtenerCordernadasTransform(contenedor).transformX));
    // console.log("Posicion en Y4 = " + (parseFloat(contenedor.style.top) + obtenerCordernadasTransform(contenedor).transformY + parseFloat(contenedor.style.height)));


    // console.log(obtenerCordernadasBounding(contenedor).top);
    // console.log(obtenerCordernadasBounding(contenedor).right);
    // console.log(obtenerCordernadasBounding(contenedor).bottom);
    // console.log(obtenerCordernadasBounding(contenedor).left);
});