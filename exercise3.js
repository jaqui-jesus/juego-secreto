//Crea una lista vacía llamada "listaGenerica".
let listaGenerica = [];

//Crea una lista de lenguajes de programación llamada "lenguagesDeProgramacion con los siguientes elementos: 'JavaScript', 'C', 'C++', 'Kotlin' y 'Python'.
let lenguajesDeProgramacion = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];

//Agrega a la lista "lenguagesDeProgramacion los siguientes elementos: 'Java', 'Ruby' y 'GoLang'.
lenguajesDeProgramacion.push = ['Java', 'Ruby', 'GoLang'];

//Crea una función que muestre en la consola todos los elementos de la lista "lenguagesDeProgramacion.
function mostrarLenguajes(){
    console.log(lenguajesDeProgramacion);
}
mostrarLenguajes();

//Crea una función que muestre en consola los elementos de la lista en inverso
function mostrarLenguajesInverso() {
    for (let i = lenguajesDeProgramacion.length - 1; i >= 0; i--) {
        console.log(lenguajesDeProgramacion[i]);
    }
}
mostrarLenguajesInverso();

//Crea una función que calcule el promedio de los elementos en una lista de números.
function calcularPromedio(listaNumeros) {
    let suma = 0;
    for (let numero of listaNumeros) {
        suma += numero;
    }
    return suma / listaNumeros.length;
}
let listaNumeros = [10, 20, 30, 40, 50];
calcularPromedio(listaNumeros);

//Crea una función que muestre en la consola el número más grande y el número más pequeño en una lista.
function mostrarMinMax(listaNumeros) {
    let mayor = listaNumeros[0];
    let menor = listaNumeros[0];

    for(let i = 1; i < listaNumeros.length; i++) {
        if (listaNumeros[i] > mayor) {
            mayor = listaNumeros[i];
        }
        if (listaNumeros[i] < menor) {
            menor = listaNumeros[i];
        }
    }
    console.log('Mayor:', mayor);
    console.log('Menor:', menor);
}

let numeros = [5, 3, 8, 1, 4];
mostrarMinMax(numeros); // Ejemplo de uso

//Crea una función que devuelva la suma de todos los elementos en una lista.
function sumarElementos(lista) {
    let suma = 0;
    for (let i = 0; i < lista.length; i++) {
        suma += lista[i];
    }
    return suma;
}
let numerosParaSumar = [1, 2, 3, 4, 5];
let resultadoSuma = sumarElementos(numerosParaSumar);
console.log('Suma de elementos:', resultadoSuma); // Imprimir el resultado de la suma

//Crea una función que devuelva la posición en la lista donde se encuentra un elemento pasado como parámetro, o -1 si no existe en la lista.
function encontrarPosicion(lista, elemento) {
    for (let i = 0; i < lista.length; i++) {
        if (lista[i] === elemento) {
            return i; // Retorna la posición del elemento
        }
    }
    return -1; // Retorna -1 si el elemento no se encuentra en la lista
}

//Crea una función que reciba dos listas de números del mismo tamaño y devuelva una nueva lista con la suma de los elementos uno a uno.
/*
function sumarListas(lista1, lista2) {
    if (lista1.length !== lista2.length) {
        throw new Error('Las listas deben tener el mismo tamaño');
    }
    let listaSuma = [];
    for (let i = 0; i < lista1.length; i++) {
        listaSuma.push(lista1[i] + lista2[i]);
    }
    return listaSuma;
}
let lista1 = [1, 2, 3];
let lista2 = [4, 5, 6];
console.log(sumarListas(lista1, lista2)); // Imprimir la nueva lista con la suma de los elementos
*/
function sumarListas(lista1, lista2) {
    return lista1.map((num, index) => num + lista2[index]);
}

const lista1 = [1, 2, 3];
const lista2 = [4, 5, 6];
const resultado = sumarListas(lista1, lista2);
console.log(resultado); 

//Crea una función que reciba una lista de números y devuelva una nueva lista con el cuadrado de cada número.
function cuadradoNumeros(lista) {
    let listaCuadrados = [];
    for (let numero of lista) {
        listaCuadrados.push(numero * numero);
    }
    return listaCuadrados;
}
let numerosParaCuadrar = [1, 2, 3, 4, 5];
console.log(cuadradoNumeros(numerosParaCuadrar)); // Imprimir