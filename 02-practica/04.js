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