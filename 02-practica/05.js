/**
 * Reporte de estudiantes
 * Con una lista de estudiantes y sus notas, crar una funcion que devuelva
 * un array con los nombres de los estudiantes cuyo promedio sea mayor o igual a 70
 */

let estudiantes = [
    {nombre: 'Ana', notas: [80, 90, 80]},
    {nombre: 'Luis', notas: [50, 60, 55]},
    {nombre: 'Martha', notas: [75, 60, 50]},
];

function aprobarNotas(arr) {
  return arr.filter(estudiante => {
    const suma = estudiante.notas.reduce((total, nota) => total + nota,0);
    const promedio = suma /estudiante.notas.length;
    return promedio>= 70;
  }).map(estudiante => estudiante.nombre);
}
console.log(aprobarNotas(estudiantes));
