const prompt = require("prompt-sync")();
function envio(){

    let ciudad = prompt("Ciudad: ");
    let valor = Number(prompt("Valor de la compra: "));

    if(valor > 100000){
        console.log("Envio gratis a " + ciudad);
    }else{
        console.log("El envio tiene costo");
    }
}

envio();