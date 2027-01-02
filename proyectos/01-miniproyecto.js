/**
 * Gestor de Treas (To - DO list en consola)
 *Maneja un estado centra(un array de treas y un contador de los dis automaticos)
 * */
let tareas = [];
let siguienteID = 1;
let opciones = 0;
let idBuscado = 0;
let prioridad = '';

//Function to be added for a task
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
    siguienteID++;
    tareas.push(objeto);
    console.log('Tarea agregada correctamente');
}

//Function to search for a task
function buscarTarea(arr, id) {
    const encontrada = arr.find(tarea => tarea.id === id);
    return encontrada ? encontrada : 'Tarea no encontrada';
}

//Function for completing a task
function completarTarea(fn, arr, id) {
    const encontrada = fn(arr, id);
    if (typeof encontrada === 'string') {
        return encontrada;
    }
    if (encontrada.completada) {
        return 'La tarea ya esta completada';
    }
    encontrada.completada = true;
    return 'Tarea completada con exito';
}

//Function to delete a task
function eliminarTarea(fn, arr, id) {
    const encontrada = fn(arr, id);
    if (typeof encontrada === 'string') {
        return encontrada;
    }

    const indice = arr.indexOf(encontrada);
    arr.splice(indice, 1);
    return 'Tarea eliminada correctamente';
}

//Function to validate options within a range
function obtenerTareaPrioridad(arr, priority) {
    if (!priority || priority.trim() === '') {
        return 'Prioridad inválida';
    }
    let validarPrioridad = arr.filter(tarea => tarea.prioridad.trim().toLowerCase() === priority.trim().toLowerCase());
    return (validarPrioridad.length > 0) ? validarPrioridad : 'Tareas no encontradas';
}

//Function to obtain a summary of the statistics
function obtenerResumen(arr){

    if (arr.length ===0){
        return 'Aun no hay tareas disponibles';
    }
    
    let resumen = {
        total: arr.length,
        completadas: 0,
        pendientes: 0,
        porcentajeCompletado:0,
    };

   for (const tarea of arr){
        if(tarea.completada){
            resumen.completadas++;
        }else{
            resumen.pendientes++;
        }
   }

   resumen.porcentajeCompletado = Number(((resumen.completadas / resumen.total) * 100).toFixed(2));
   return resumen;
}

console.log('Bienvenido a To - DO list en consola');
do {
    console.log('Que quieres hacer hoy');
    console.log('[1]...Agregar tarea');
    console.log('[2]...Buscar tarea');
    console.log('[3]...Completar tarea');
    console.log('[4]...Eliminar tarea');
    console.log('[5]...Obtener tareas por prioridad');
    console.log('[6]...Obtener resumen');
    console.log('[7]...Salir');
    opciones = parseInt(prompt('Ingrese la opcion con la cual quiere trabajar hoy'));
    switch (opciones) {
        case 1:
            console.log('Agregar tarea');
            agregarTarea();
            console.log('Tareas actuales', tareas);
            break;
        case 2:
            console.log('Buscar tarea');
            idBuscado = parseInt(prompt('Ingrese el id de la tarea: '));
            console.log(buscarTarea(tareas, idBuscado));
            break;
        case 3:
            console.log('Completar tareas');
            console.log('Tareas actuales', tareas);
            idBuscado = parseInt(prompt('Ingrese el id de la tarea: '));
            console.log(completarTarea(buscarTarea, tareas, idBuscado));
            break;
        case 4:
            console.log('Eliminar tarea');
            console.log('Tareas actuales', tareas);
            idBuscado = parseInt(prompt('Ingrese el id de la tarea: '));
            console.log(eliminarTarea(buscarTarea, tareas, idBuscado));
            break;
        case 5:
            console.log('Obtener tareas por prioridad');
            prioridad = prompt('Ingrese la prioridad( Baja, Media o Alta): ');
            console.log(obtenerTareaPrioridad(tareas, prioridad));
            break;
        case 6:
            console.log('Obtener resumen');
            console.log(obtenerResumen(tareas));
            break;
        case 7:
            break;
        default:
            console.log('Opción invalida');
    }

} while (opciones !== 7);



