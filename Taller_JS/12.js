const prompt = require("prompt-sync")();
function cajero(){

    let saldo = Number(prompt("Saldo actual: "));
    let retiro = Number(prompt("Cantidad a retirar: "));

    if(saldo >= retiro){
        let nuevoSaldo = saldo - retiro;
        console.log("Nuevo saldo: " + nuevoSaldo);
    }else{
        console.log("Fondos insuficientes");
    }
}

cajero();