const prompt = require("prompt-sync")();
function temperatura(){

    let celsius = Number(prompt("Grados Celsius: "));

    let fahrenheit = (celsius * 9/5) + 32;

    console.log("Fahrenheit: " + fahrenheit);
}

temperatura();