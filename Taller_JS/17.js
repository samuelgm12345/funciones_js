const prompt = require("prompt-sync")();
function iva(){

    let precio = Number(prompt("Precio del producto: "));

    let iva = precio * 0.19;
    let total = precio + iva;

    console.log("Precio: " + precio);
    console.log("IVA: " + iva);
    console.log("Total: " + total);
}

iva();