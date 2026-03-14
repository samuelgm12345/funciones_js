const prompt = require("prompt-sync")();

function suma(){
    let num1 = Number(prompt("Digite Numero 1: "));
    let num2 = Number(prompt("Digite Numero 2: "));
    let resultado = num1 + num2;
    console.log("El Resultado de la Suma: " + resultado);

}
suma();