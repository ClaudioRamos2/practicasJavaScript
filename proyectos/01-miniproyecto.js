/**
 * Gestor de Treas (To - DO list en consola)
 *Maneja un estado centra(un array de treas y un contador de los dis automaticos)
 * */

let tareas = [];
let siguienteID = 1;



//Funcion para agregar tareas
function agregarTarea() {
    let title = '';
    let priority = '';
    let opnPrioridad = 0;
    do {
        title = prompt("Ingrese el titulo de la tarea: ");
        if (title.trim() === '') {
            console.log('El titulo no puede estar vacio');
        }

    } while (title.trim() === '');
    console.log('Prioridades');
    console.log('[1]..Baja');
    console.log('[2]..Media');
    console.log('[3]..Alta ');
    do {
        opnPrioridad = parseInt(prompt('Ingrese una de las prioridades disponibles: '));
        switch (opnPrioridad) {
            case 1:
                priority = 'Baja';
                break;
            case 2:
                priority = 'Media';
                break;
            case 3:
                priority = 'Alta';
                break;
            default:
                console.log('Opcion invalida');
        }
    } while (opnPrioridad < 1 || opnPrioridad > 3 || isNaN(opnPrioridad));
    const objeto = {
        id: siguienteID,
        titulo: title.trim(),
        prioridad: priority,
        completada: false
    };
    siguienteID ++;
    tareas.push(objeto);
    console.log('Tarea agregada correctamente');
}

agregarTarea();
console.log(tareas);



