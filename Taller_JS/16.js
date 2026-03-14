const prompt = require("prompt-sync")();
const caracteres = () => {

    let texto = prompt("Ingrese texto: ");

    console.log("Cantidad de caracteres: " + texto.length);

}

caracteres();