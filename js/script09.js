var contador = 1;
var somaIdades = 0;

do {
    var nome = prompt("Digite o nome da " + contador + "ª pessoa:");
    var idade = parseInt(prompt("Digite a idade de " + nome + ":"));

    somaIdades += idade;
    contador++;

} while (contador <= 5);

var media = somaIdades / 5;

alert("A média das idades é: " + media);
