var limite = parseInt(prompt("Digite um número inteiro:"));

var a = 0;   // primeiro termo
var b = 1;   // segundo termo

alert(a);
alert(b);

do {
    let proximo = a + b;
    alert(proximo);

    a = b;
    b = proximo;

} while (b <= limite);
