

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

// Ejemplo de uso:
var puntoOriginal = { x: 750, y: 250 };
var nuevoOrigen = { x: 750, y: 350 };
var anguloRotacion = 45;

var coordenadasRotadas = rotacionConNuevoOrigen(puntoOriginal.x, puntoOriginal.y, nuevoOrigen.x, nuevoOrigen.y, anguloRotacion);
console.log("Coordenadas rotadas:", coordenadasRotadas.x, coordenadasRotadas.y);
