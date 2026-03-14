const prompt = require("prompt-sync")();
function calculadora(){

    let num1 = Number(prompt("Numero 1: "));
    let num2 = Number(prompt("Numero 2: "));
    let operacion = prompt("Operacion (sumar, restar, multiplicar): ");

    if(operacion === "sumar"){
        console.log(num1 + num2);
    }
    else if(operacion === "restar"){
        console.log(num1 - num2);
    }
    else if(operacion === "multiplicar"){
        console.log(num1 * num2);
    }
}

calculadora();