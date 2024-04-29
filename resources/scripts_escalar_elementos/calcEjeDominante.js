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

// Determina el eje dominante para la detección de posición del mouse
const ejeDominante = calcularEjeDominante(45);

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