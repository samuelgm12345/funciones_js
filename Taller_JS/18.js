const prompt = require("prompt-sync")();
function registro(){

    let nombre = prompt("Nombre: ");
    let edad = Number(prompt("Edad: "));
    let ciudad = prompt("Ciudad: ");

    console.log("Nombre: " + nombre);
    console.log("Edad: " + edad);
    console.log("Ciudad: " + ciudad);
}

registro();