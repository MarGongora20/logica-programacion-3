const prompt = require('prompt-sync')();

let numero = parseInt(prompt("Ingrese el número del que desea conocer su factorial: "));
let contador = 0;
let operasion = 1;
let resultado = 1;

while (contador != numero) {
    console.log(resultado+" * "+operasion);
    resultado = resultado * operasion;
    operasion ++;
    contador ++;
}
console.log("El resultado de la factorización de "+numero+" es: "+resultado);