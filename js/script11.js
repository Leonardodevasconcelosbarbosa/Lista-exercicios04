var numero = parseInt(prompt("Digite um número inteiro:"));
var soma = 0;
var i = 1;

do {
    if (i % 2 === 0) {  
        soma += i;
    }
    i++;
} while (i <= numero);

alert("A soma dos números pares de 1 até " + numero + " é: " + soma);
