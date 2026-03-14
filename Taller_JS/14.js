const prompt = require("prompt-sync")();
const numeroMayor = () => {

    let num1 = Number(prompt("Numero 1: "));
    let num2 = Number(prompt("Numero 2: "));

    if(num1 > num2){
        console.log("El mayor es: " + num1);
    }else{
        console.log("El mayor es: " + num2);
    }

}

numeroMayor();