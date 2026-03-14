const prompt = require("prompt-sync")();
function salario(){

    let horas = Number(prompt("Horas trabajadas: "));
    let valorHora = Number(prompt("Valor por hora: "));

    let total = horas * valorHora;

    console.log("Salario total: " + total);
}

salario();