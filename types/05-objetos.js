let nombre = "Juan";
let genero = "Masculino";
let edad = 10;

let  persona = {
    nombre: "Juan",
    genero: "Masculino",
    edad: 10,
}
console.log(persona.nombre); // Juan
console.log(persona.genero); // Masculino
console.log(persona.edad); // 10

persona.nombre = "Pedro";
console.log(persona); // { nombre: 'Pedro', genero: 'Masculino', edad: 10 }
console.log(persona['nombre']); // Pedro   

delete persona.edad;
console.log(persona); // { nombre: 'Pedro', genero: 'Masculino' }   
