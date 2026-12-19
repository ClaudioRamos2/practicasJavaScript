function Punto(x, y) {
    this.x = x;
    this.y = y;
    this.dibujar = function () { console.log('Dibujando...'); }


}
/*
No volver a usar esto jajaja
const Point = new Function('x', 'y', ` this.x = x;
    this.y = y;
    this.dibujar = function() { console.log('Dibujando...');}`);


const p = new Point(1,2);
console.log(p);
*/

//Extender objetos
let punto = {z:7 };

//Punto.call(punto,1,2);
Punto.apply(punto,[1,2]);
console.log(punto);

/**
 * Las funciones se pueden crar con el constructor de Function pero mejor no hacerlo,
 * existen un metodos llamado aplly y call que nos permiten extender objetos que hayamos definido antes, call los argumentos se pasan uno a uno
 * mientras qe en apply los argumentos se pasan como un array
 */
