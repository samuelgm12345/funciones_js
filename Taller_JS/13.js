const prompt = require("prompt-sync")();
const presentacion = function(){

    let nombre = prompt("Nombre: ");
    let profesion = prompt("Profesion: ");

    console.log(nombre + " es " + profesion);

}

presentacion();