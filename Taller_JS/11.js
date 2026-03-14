const prompt = require("prompt-sync")();
function calificaciones(){

    let nota = Number(prompt("Ingrese la nota: "));

    if(nota >= 3){
        console.log("Aprobado");
    }else{
        console.log("Reprobado");
    }
}

calificaciones();