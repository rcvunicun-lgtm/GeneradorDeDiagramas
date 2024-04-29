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
const anguloRotacion = 45;
const resultado = calcularPosicionMouse(anguloRotacion, event.clientX, event.clientY, x2Rotado, y2Rotado);
console.log("El mouse está " + resultado + " de la caja.");
