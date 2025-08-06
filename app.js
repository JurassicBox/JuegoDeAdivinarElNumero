let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
      let elementoHTML = document.querySelector(elemento);
      elementoHTML.innerHTML = texto;
      return;
}

function verificarIntento() {
      let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
      console.log(intentos);
      if (numeroDeUsuario === numeroSecreto) {
            asignarTextoElemento(`p`, `¡Correcto! El número secreto era ${numeroSecreto}. Acertaste en ${intentos} ${intentos === 1 ? 'intento' : 'intentos'}.`);
            document.getElementById('reiniciar').removeAttribute('disabled');
      } else {
           if (numeroDeUsuario < numeroSecreto) {
                 asignarTextoElemento(`p`, `Incorrecto. El número secreto es mayor que ${numeroDeUsuario}.`);
           } else {
                 asignarTextoElemento(`p`, `Incorrecto. El número secreto es menor que ${numeroDeUsuario}.`);
           }
           intentos++;
           limpiarCaja();
      }
      return;
}

function limpiarCaja() {
      document.querySelector('#valorUsuario').value = '';
      
}

function generarNumeroSecreto() {
      let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

      console.log(numeroGenerado);
      console.log(listaNumerosSorteados);

      //si ya sorteamos todos los números posibles, reiniciar la lista
          if (listaNumerosSorteados.length == numeroMaximo) {
      asignarTextoElemento(`p`, 'Todos los números han sido sorteados. Reiniciando...');
      } else {
//Si el número ya fue sorteado, generar otro
      if (listaNumerosSorteados.includes(numeroGenerado)) {
      return generarNumeroSecreto();
          } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
          }
     }

}

function condicionesIniciales() {
      asignarTextoElemento(`h1`, `Juego del Número Secreto`);
      asignarTextoElemento(`p`, `Adivina el número secreto entre 1 y ${numeroMaximo}.`);
      numeroSecreto = generarNumeroSecreto();
      intentos = 1;
}

function reiniciarJuego() {
      //limmpiarCaja
      limpiarCaja();
      //IndicarMensajeDeIntervaloDeNumeros
      //GenerarNuevoNumeroSecreto
      //ReiniciarIntentos
      condicionesIniciales();
      //DeshabilitarBotonReiniciar
      document.querySelector('#reiniciar').setAttribute('disabled', 'true');

}

condicionesIniciales();