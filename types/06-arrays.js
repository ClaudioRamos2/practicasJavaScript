let animales = ["perro", "gato", "conejo", "tortuga", "pez"];
console.log(animales[0]); // perro
console.log(animales[1]); // gato
console.log(animales[2]); // conejo
console.log(animales[3]); // tortuga
console.log(animales[4]); // pez    
console.log(animales); // [ 'perro', 'gato', 'conejo', 'tortuga', 'pez' ]

animales[0] = "loro";
console.log(animales); // [ 'loro', 'gato', 'conejo', 'tortuga', 'pez' ]
console.log(animales.length); // 5
console.log(typeof animales); // object