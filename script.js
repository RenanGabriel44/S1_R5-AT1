let total = 0;
let num;
let soma = 0;
let media;

do { // Começo do Loop;
  num = Number(prompt("Digite os números de desejados (use o 0 para encerrar):"))
  while (isNaN(num)) {
    alert("Opção inválida!")
  }
  soma += num;
  if (num != 0) { // O != confere se a variável é diferente do valor aidicionado (0);
    total = total + 1;
  }
} while (num != 0); // Feito para repetir o loop, caso não colocado o 0;

media = soma / total;

alert(`A quantidade total de números desejados foi de: ${total}. 
A soma dos números desejados foi de: ${soma}.
A média dos números desejados foi de: ${media}. `)
