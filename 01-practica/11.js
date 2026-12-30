/**
 * Contador de palabras
 * crar una funcion que reciba un string como 'hola munod hola javaScript mundo hola' y devuelva un objeto que indicque cuantas veces aparece cada palabra
 */

function contarPalabras(palabras) {
    let objeto = {};
    let texto = palabras.split(' ');
    for (palabra of texto) {
        if (palabra in objeto){
            objeto[palabra]++;
        }
        else {
            objeto[palabra] = 1;
        }
    }
    return objeto;

} 

console.log(contarPalabras('hola mundo hola javaScript mundo hola'));