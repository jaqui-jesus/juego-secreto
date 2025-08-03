//Crear una función que muestre "¡Hola, mundo!" en la consola.
function saludar() {
    console.log("¡Hola, mundo!");
}
saludar();

//Crear una función que reciba un nombre como parámetro y muestre "¡Hola, [nombre]!" en la consola.
function mostrarNombre(nombre) {
    console.log(`Hola, ${nombre}!`);
}
mostrarNombre("Danna");

//Crear una función que reciba un número como parámetro y devuelva el doble de ese número.
function calcularDoble(numero){
    return numero * 2;
}
let resultado = calcularDoble(5);
console.log(resultado); // Imprime 10

//Crear una función que reciba tres números como parámetros y devuelva su promedio.
function calcularPromedio(num1, num2, num3) {
    return (num1 + num2 + num3) / 3;
}
let resultadoPromedio = calcularPromedio(5, 10, 15);
console.log(resultadoPromedio); // Imprime 10

//Crear una función que reciba dos números como parámetros y devuelva el mayor de ellos.
function numeroMayor(numero1, numero2) {
    return numero1 > numero2 ? numero1 : numero2;
}
let mayor = numeroMayor(10, 20);
console.log(mayor); // Imprime 20

//Crear una función que reciba un número como parámetro y devuelva el resultado de multiplicar ese número por sí mismo.
function numeroCuadrado(number) {
    return number * number;
}
let cuadrado = numeroCuadrado(4);
console.log(cuadrado); // Imprime 16