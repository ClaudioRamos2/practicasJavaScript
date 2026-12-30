/**
 * Suma solo de numeros pares 
 * Dado un array de numeros, cra una funcion sumarPars que devuleva la suma unicamente de los numeros que sean pares
 */

let array = [1,2,3,4,5,6,7,8,9,10];

function sumarPares (arr) {
let par = 0;
    for (let numero of arr) {
        if (numero%2 === 0){
            par += numero;
        }   
    }
    return par;
}
console.log(sumarPares(array));