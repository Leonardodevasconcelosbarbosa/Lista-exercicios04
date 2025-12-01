var somaIdades = 0;
var contador = 0;
var nome;

do {
    nome = prompt("Digite o nome da pessoa (ou 'fim' para encerrar):");

    if (nome !== "fim") {
        let idade = parseInt(prompt("Digite a idade de " + nome + ":"));
        somaIdades += idade;
        contador++;
    }

} while (nome.toLowerCase() !== "fim");

if (contador > 0) {
    let media = somaIdades / contador;
    alert("A média das idades é: " + media);
} else {
    alert("Nenhuma idade foi informada.");
}
