const prompt = require("prompt-sync")();
function descuento(){

    let precio = Number(prompt("Precio: "));
    let descuento = Number(prompt("Descuento (%): "));

    let precioFinal = precio - (precio * descuento / 100);

    console.log("Precio final: " + precioFinal);
}

descuento();