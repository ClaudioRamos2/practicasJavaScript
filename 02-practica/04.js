/**
 * Sin usar sort() crear una funcion que reciba un array de numeros 
 * y devuelva el segundo numero mas grande distinto 
 */

numeros = [10, 45, 30, 46];

function segundoMayor(arr) {
    let mayor = 0;
    let segunMayor = 0;
    for (let elemento of arr) {
        if (elemento > mayor) {
            segunMayor = mayor;
            mayor = elemento;

        } else {
            if (elemento > segunMayor && elemento < mayor) {
                segunMayor = elemento;
            }
        }

    }
    return segunMayor === -Infinity ? null : segunMayor;
}

console.log(segundoMayor(numeros));

/***
 * const numeros = [10, 45, 30, 46];

function segundoMayor(arr) {
    // 1. Elimina duplicados con Set y convierte de nuevo a arreglo
    const unicos = [...new Set(arr)];

    // 2. Si hay menos de 2 números distintos, no existe un segundo mayor
    if (unicos.length < 2) {
        return null;
    }

    // 3. Ordena de mayor a menor
    unicos.sort((a, b) => b - a);

    // 4. El índice 0 es el mayor, el índice 1 es el segundo mayor
    return unicos[1];
}

console.log(segundoMayor(numeros));          // 45
console.log(segundoMayor([10, 45, 45, 30])); // 30
console.log(segundoMayor([-10, -5, -20]));   // -10
console.log(segundoMayor([7, 7, 7]));        // null
 * 
 * 
 */