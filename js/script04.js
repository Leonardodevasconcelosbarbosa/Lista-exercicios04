var contador = 1;
var soma = 0;

do {
    let numero = parseInt(prompt("Digite o " + contador + "º número:"));
    soma += numero;
    contador++;
} while (contador <= 5);

let media = soma / 5;

alert("A média dos números é: " + media);