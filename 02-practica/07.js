/**
 * Buscar y aplicar aumento
 * Contamos con una lista de empleados, crar una funcion para aumentar salario que 
 * use .find() para buscar al empleado por su id
 * si no existe devuelva 'Empleado no encontrado'
 * si el porcentaje es menor o igual a 0, devuelava 'Porcentaje invalido'
 * si todo esta bien, sume ese porcetaje al salario del empelado y devuelva el objeto actualizado
 */

let empleados = [
    {id: 1, nombre: 'Carlos', salario: 1000},
    {id: 2, nombre: 'Elena', salario: 1500},
    {id: 3, nombre: 'Sofía', salario: 1200},
];

function aumentarSalario(arr,id, porcentaje) {
    const encontrado = arr.find(empelado => empelado.id === id);
    if (!encontrado){
        return 'Empleado no encontrado';
    }

    if (porcentaje <= 0){
        return 'Porcentaje invalido';
    } 
    encontrado.salario += encontrado.salario*porcentaje;
    return encontrado;
}

console.log (aumentarSalario(empleados,1,0.1));