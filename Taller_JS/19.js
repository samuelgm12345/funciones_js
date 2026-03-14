const prompt = require("prompt-sync")();
const multiplicar = function(){

    let numero = Number(prompt("Numero: "));
    let multiplicador = Number(prompt("Multiplicador: "));

    let resultado = numero * multiplicador;

    console.log("Resultado: " + resultado);

}

multiplicar();