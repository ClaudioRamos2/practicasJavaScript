/**
 * Palabra mas larga
 * Crar una funcon que reciva un string como 'practicar javascript todos los días mejora la logica' y devuelva
 * la palabra que más letra
 */

function palabrasMasLarga(frase) {
    let palabras = frase.split(' ');
    let larga = '';
    for (let palabra of palabras) {
        if (palabra.length > larga.length){
            larga=palabra;
        }
    }
    return larga;
}

console.log(palabrasMasLarga('practicar javascript todos los dias mejora la logica'));