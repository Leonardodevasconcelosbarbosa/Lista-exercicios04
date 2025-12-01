var numero = parseInt(prompt("Digite um número inteiro:"));
var divisor = 2;
var ehPrimo = true;

// Números menores ou iguais a 1 NÃO são primos
if (numero <= 1) {
    ehPrimo = false;
} else {
    do {
        if (numero % divisor === 0) {
            ehPrimo = false;
            break; // Já sabemos que não é primo
        }
        divisor++;
    } while (divisor < numero);
}

if (ehPrimo) {
    alert(numero + " é um número primo.");
} else {
    alert(numero + " NÃO é um número primo.");
}
