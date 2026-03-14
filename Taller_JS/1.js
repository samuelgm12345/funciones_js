const prompt = require("prompt-sync")();
function loginUsuario(){

    let usuario = prompt("Usuario: ");
    let password = prompt("Password: ");

    if(usuario === "samuel.gm" && password === "282828"){
        console.log("Bienvenido ");
    }else{
        console.log("Usuario o contraseña incorrectos");
    }
}

loginUsuario();