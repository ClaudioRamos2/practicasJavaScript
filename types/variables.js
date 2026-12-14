// Declaración de variables
let nombre;
let nombreCompleto;

//Tipos de datos: Primitivos, de referencia
/*   
    Primitivos> number, string, boolean, null, undefined.
    Referencia> object, array, function.
*/

//La memoria de las variables se divide en dos partes: Stack (pila) y Heap (Montón). La pila almacena variables de tipo primitivo y la memoria del montón almacena variables de tipo referencia.

/*
Conocer esto terminos nos sirven para cuatro cosas claves al programa:

1. Evitar conmutaciones accidentales de variables.
   - Stack(Copia por valor): Guarda datos simples y de tamaño fijo (numeros, booleanos, de cadena, variables locales). Si haces b = a, se crea 
   una copia independiente de a en b. Si cambias a, b no cambia.
   - Heap(Copia por referencia):Guarda estructuras de datos complejas o dinámicas (objetos, arreglos, funciones). Si haces b = a, b y a apuntan al mismo objeto en memoria. Si cambias a, b también cambia.

2.Diagnoticar errores fatales rapidamente.
   - Stack Overflow: Ocurre cuando llenas la pila de lalmadas, casi siempre por una funcion recursiva infinita o sin condiciones de salida. Esto provoca que el programa se bloquee y se detenga.
   - Memory Leak: Ocurre cuando se pierde la referencia a un objeto en memoria, pero este sigue ocupando espacio en el heap. Esto provoca que el programa consuma más memoria de la necesaria y puede llevar a un fallo de memoria.

3. Optimizar el rendmienteo del programa.
   Caracteristica      Stack        Head
   Velocidad           Alta         Baja
   Gestion de memoria  Automatica   Manual
   Tamaño              Limitado     Ilimitado

4. Dominar lenguajes de bajo nivel como C y C++.
    Entender como funciona la memoria en JavaScript te ayuda a comprender cómo funcionan otros lenguajes de programación de bajo nivel, como C y C++. Esto te permite escribir código más eficiente y optimizado en esos lenguajes, ya que tendrás un mejor entendimiento de cómo se gestionan los recursos en memoria.
    
*/