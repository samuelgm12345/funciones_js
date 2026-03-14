const prompt = require("prompt-sync")();
function generarCorreo(){

    let nombre = prompt("Nombre: ");
    let apellido = prompt("Apellido: ");

    let correo = nombre + "." + apellido + "@email.com";

    console.log("Correo generado: " + correo);
}

generarCorreo();