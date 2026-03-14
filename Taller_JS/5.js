const prompt = require("prompt-sync")();
function compra(){

    let producto = prompt("Producto: ");
    let precio = Number(prompt("Precio: "));
    let cantidad = Number(prompt("Cantidad: "));

    let total = precio * cantidad;

    console.log("Producto: " + producto);
    console.log("Total a pagar: " + total);
}

compra();