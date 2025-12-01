var numero = parseInt(prompt("Digite um número inteiro:"));
var contador = 1;

do {
    alert(numero + " x " + contador + " = " + (numero * contador));
    contador++;
} while (contador <= 10);
