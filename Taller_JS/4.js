const prompt = require("prompt-sync")();
function verificarEdad(){

    let edad = Number(prompt("Ingrese su edad: "));

    if(edad >= 18){
        console.log("Puede ingresar");
    }else{
        console.log("Acceso denegado");
    }
}

verificarEdad();