/*
let titulo = document.querySelector('h1');
titulo.innerHTML = 'Juego del número secreto'; // manipular el DOM para cambiar el título

let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un número del 1 al 10'; // manipular el DOM para cambiar el párrafo
*/
let numeroSecreto = 0; // generar un número secreto al cargar la página    
//console.log(numeroSecreto); // imprimir el número secreto en la consola para depuración
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto; // manipular el DOM para cambiar el contenido del elemento
    return;
}

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if (numeroUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled'); // habilitar el botón de reinicio
    } else {
        if (numeroUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número es menor');
        } else {
            asignarTextoElemento('p', 'El número es mayor');
        }
    }
    intentos++;
    limpiarCaja(); // limpiar la caja de texto después de cada intento
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
    //let valorCaja = document.querySelector('#valorUsuario');
    //valorCaja.value = ''; // limpiar la caja de texto
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1; // generar un número secreto aleatorio entre 1 y 10
    // Verificar si el número ya ha sido sorteado
    //si ya sorteamos todos los numeros reiniciar el juego
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles.'); // informar al usuario que ya se han sorteado todos los números
    }else {
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto(); // si el número ya ha sido sorteado, llamar a la función recursivamente para generar otro número
    }else {
        listaNumerosSorteados.push(numeroGenerado); // agregar el número a la lista de números sorteados
        return numeroGenerado; // devolver el número secreto generado
    }
    }
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto!'); // cambiar el título
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`); // cambiar el párrafo
    numeroSecreto = generarNumeroSecreto(); // generar un nuevo número secreto
    intentos = 1; // reiniciar el contador de intentos
    console.log(numeroSecreto); // imprimir el número secreto en la consola para depuración
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números
    //Generar número aleatorio
    //Inicializar intentos
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');


}

condicionesIniciales(); // llamar a la función para mostrar los mensajes iniciales

