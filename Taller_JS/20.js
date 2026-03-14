const prompt = require("prompt-sync")();
const puntos = () => {

    let puntosJugador = Number(prompt("Ingrese puntos: "));

    if(puntosJugador > 1000){
        console.log("Nivel avanzado");
    }else{
        console.log("Nivel principiante");
    }

}

puntos();