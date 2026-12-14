//Declaracion de varibales
let id = "";
let nombre = "";
let apellido = "";
let nombreCompleto = "";
let edad = 0;
let altura = 0;
let peso = 0;
let imc = 0;

//Insercion de variables
nombre = prompt("Ingrese su nombre:");
apellido = prompt ("Ingrese su apellido: ");
nombreCompleto = nombre + " " + apellido;
edad = parseInt(prompt("Ingrese su edad: "));
altura = parseFloat(prompt("Ingrese su altura en metros: "));
peso = parseFloat(prompt("Ingrese su peso en kilogramos: "));


function calcularIMC(p,a) {
    return p / (a*a);
}

function mostrarDatos(nombre, apellido, edad, altura, peso, imc) {
    console.log("Nombre: " + nombre);
    console.log("Apellido: " + apellido);
    console.log("Edad: " + edad);
    console.log("Altura: " + altura);
    console.log("Peso: " + peso);
    console.log("IMC: " + imc);

}

imc = calcularIMC(peso, altura);
mostrarDatos(nombre, apellido, edad, altura, peso, imc);










