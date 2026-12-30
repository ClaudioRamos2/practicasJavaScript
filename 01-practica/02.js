/**
 * Validador de notas , cra una funcion evaluarNota(nota) que reciba un numero del 0 al 100 y devuleva un texto
 * 90 a 100: 'Excelente'
 * 80 a 89: 'Muy Bueno'
 * 70 a 79: 'Bueno'
 * 0 a 69: 'Reprobado'
 * 
 * Cualquier otro numero 'Nota invalida'
 */

function evaluarNota(nota) {
    if (nota >= 90 && nota <= 100) 
        return 'Excelente';

    if (nota>= 80 && nota <= 89)
        return 'Muy bueno';
    
    if (nota >= 70 && nota <= 79)
        return 'Bueno';
    
    if (nota >= 0 && nota <= 69)
        return 'Reprobado'
    else
        return 'Nota invalida';
}

console.log(evaluarNota(100));
