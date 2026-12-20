/**
 * tabla de multiplicar en array
 * Crear una funcion que devuelva un array con los resultados
 * de la tabla de multiplicar de numero desde 1 hasta limite.
 */

function generarTabla(numero,limite) {
    let arr = [];
    for (let i = 1; i <= limite; i++){
        arr.push(numero *i);
    }
    return arr;
}

console.log(generarTabla(3,5));