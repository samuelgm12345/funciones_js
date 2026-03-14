const prompt = require("prompt-sync")();
const parImpar = () => {

    let numero = Number(prompt("Ingrese un numero: "));

    if(numero % 2 === 0){
        console.log("Es par");
    }else{
        console.log("Es impar");
    }

}

parImpar();