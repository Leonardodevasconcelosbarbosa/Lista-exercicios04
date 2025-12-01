var a = 0;       // primeiro número
var b = 1;       // segundo número
var contador = 1;

alert(a);
alert(b);

do {
    var proximo = a + b;
    alert(proximo);

    a = b;
    b = proximo;

    contador++;
} while (contador <= 18); // Já mostramos os 2 primeiros, faltam 18
