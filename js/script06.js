var numero = parseInt(prompt("Digite um número inteiro positivo:"));
var divisor = 1;

do {
    if (numero % divisor === 0) {
        alert(divisor);
    }
    divisor++;
} while (divisor <= numero);
