let equacoes = " "; // Variável para guardar as informações;
let num = Number(prompt("Insira o número desejado:")); // Variável para guardar o número desejado;
let multiplicacao; // Variável para guardar as equações;

for (let i = 1; i <= 10; i++) {

  multiplicacao = num * i; // Multiplica o desejado número de 1 à 10;
  equacoes += `${num} * ${i} = ${multiplicacao}.    `; // Transformas as multiplicações de forma sequencial, formando a tabuada;
}

alert(equacoes) // alerta que mostra a tabuada
