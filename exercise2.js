//Crea una función que calcule el índice de masa corporal (IMC) de una persona a partir de su altura en metros y peso en kilogramos, que se recibirán como parámetros.
function calcularIMC(peso, altura) {
    let imc =  peso / (altura * altura);
    return imc;
}
let peso = 70; // peso en kilogramos
let altura = 1.75; // altura en metros  
let imc = calcularIMC(peso, altura);
console.log(`El IMC es: ${imc.toFixed(2)}`); // Imprime el IMC con dos decimales

//Crea una función que calcule el valor del factorial de un número pasado como parámetro.
function calcularFactorial(numero) {
    if (numero === 0 || numero === 1){
        return 1;
    } else {
        return numero * calcularFactorial(numero - 1);
    }
    }

 let numero = 5;
let resultadoFactorial = calcularFactorial(numero);
console.log(`El factorial de ${numero} es ${resultadoFactorial}`);

//Crear una función que convierta el valor en dolares pasado como parametro y devuelva el valor equivalente en pesos mexicanos
function convertirDolaresAPesos(dolares) {
    const tipoDeCambio = 19;
    return dolares * tipoDeCambio;
}
let dolares = 100;
let pesos = convertirDolaresAPesos(dolares);
console.log(`${dolares} dólares son equivalentes a ${pesos} pesos mexicanos`);

//Crea una función que muestre en pantalla el área y el perímetro de una sala rectangular, utilizando la altura y la anchura que se proporcionarán como parámetros.
function calcularAreaYPerimetro(altura, anchura) {
    let area = altura * anchura;
    let perimetro = 2 * (altura + anchura);
    console.log(`El área de la sala es: ${area} m²`);
    console.log(`El perímetro de la sala es: ${perimetro} m`);
}
let alturaSala = 5; // altura en metros
let anchuraSala = 4; // anchura en metros
console.log(`Calculando para una sala de ${alturaSala} m de altura y ${anchuraSala} m de anchura:`);
calcularAreaYPerimetro(alturaSala, anchuraSala);

//Crea una función que muestre en pantalla el área y el perímetro de una sala circular, utilizando su radio que se proporcionará como parámetro. Considera Pi = 3,14.
function calcularAreaYPerimetroCircular(radio) {
    const pi = 3.14;
    let area = pi * radio * radio;
    let perimetro = 2 * pi * radio;
    console.log(`El área de la sala circular es: ${area.toFixed(2)} m²`);
    console.log(`El perímetro de la sala circular es: ${perimetro.toFixed(2)} m`);
}
let radioSalaCircular = 3; // radio en metros
console.log(`Calculando para una sala circular de radio ${radioSalaCircular} m:`);
calcularAreaYPerimetroCircular(radioSalaCircular);

//Crea una función que muestre en pantalla la tabla de multiplicar de un número dado como parámetro.
function mostrarTablaMultiplicar(numero) {
    for (let i = 1; i <= 10; i++) {
        let resultado = numero * i;
        console.log(`${numero} x ${i} = ${resultado}`); 
    }
}
let numeroTabla = 8; // número para la tabla de multiplicar
mostrarTablaMultiplicar(numeroTabla);
