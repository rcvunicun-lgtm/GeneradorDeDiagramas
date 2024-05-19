let contenedor = document.getElementsByClassName("contenedor")[0];

let posicionXinicial = parseFloat(contenedor.offsetLeft) + parseFloat(contenedor.clientWidth) / 2;
let posicionYinicial = parseFloat(contenedor.offsetTop) + parseFloat(contenedor.clientHeight) / 2;

let posicionXfinal;
let posicionYfinal;

let ancho;
let alto;

let hipotenusa;
let angulo;

let clickSostenido = false;

// Nota super importante
// Recordar colocar el boton de rotacion en el medio y sobre el elemento a rotar para que este no haga saltos abruptos sobre la pantalla.
// Asi como lo usa word o power point
window.addEventListener("mousemove", function (event) {

    if (clickSostenido) {

        posicionXfinal = event.clientX;
        posicionYfinal = event.clientY;
        ancho = (posicionXfinal - posicionXinicial);
        alto = (posicionYfinal - posicionYinicial) * - 1;
        hipotenusa = Math.sqrt(Math.pow(ancho, 2) + Math.pow(alto, 2));
        angulo = Math.asin(alto / hipotenusa) * 180 / Math.PI;

        // console.log(`(${posicionXinicial},${posicionYinicial})`);
        // console.log(`(${posicionXfinal},${posicionYfinal})`);
        // console.log("ancho = " + ancho);
        // console.log("alto = " + alto);
        // console.log("hipotenusa = " + hipotenusa);
        // console.log("Angulo = " + angulo);

        if (ancho > 0 && alto > 0) {
            contenedor.style.rotate = `-${angulo}deg`;

        } else if (ancho < 0 && alto > 0) {
            let diferencia = 90 - (angulo);
            let anguloNuevo = diferencia + 90;
            contenedor.style.rotate = `-${anguloNuevo}deg`;
            //  console.log("angulo = " + angulo);
            //  console.log("difere = " + diferencia);

        } else if (ancho < 0 && alto < 0) {
            let diferencia = 90 - (angulo);
            let anguloNuevo = diferencia + 90;
            contenedor.style.rotate = `-${anguloNuevo}deg`;
            //  console.log("angulo = " + angulo);
            //  console.log("difere = " + diferencia);

        } else if (ancho > 0 && alto < 0) {
            let diferencia = 90 + (angulo);
            let anguloNuevo = diferencia + 270;
            contenedor.style.rotate = `-${anguloNuevo}deg`;
            //  console.log("angulo = " + angulo);
            //  console.log("difere = " + diferencia);
        }
        console.log(Math.abs(parseFloat(contenedor.style.rotate)));
    }
});

window.addEventListener("mousedown", function (event) {
    clickSostenido = true;
});

window.addEventListener("mouseup", function (event) {
    clickSostenido = false;
});
