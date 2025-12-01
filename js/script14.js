var numero = parseInt(prompt("Digite um número inteiro:"));
var fatorial = 1;
var i = 1;

do {
    fatorial *= i; // fatorial = fatorial * i
    i++;
} while (i <= numero);

alert("O fatorial de " + numero + " é: " + fatorial);
