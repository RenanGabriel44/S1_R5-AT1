let equacoes = " "; 
let num = Number(prompt("Insira o número desejado:"));
let multiplicacao;

for (let i = 1; i <= 10; i++) {

  multiplicacao = num * i; 
  equacoes += `${num} * ${i} = ${multiplicacao}.    `; 
}

alert(equacoes)
