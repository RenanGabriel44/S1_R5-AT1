let soma = 0; // Variável da soma total;
let equacoes = " "; // Variável para as equações da soma;


for (let i = 1; i <= 10; i++) { // Loop para soma de 0 à 10;

  soma += i; // Soma dos número;
  equacoes += `${soma - i} + ${i} = ${soma}.    `; // Tira da soma cada número do i, depois adiciona o valor de i para montar a equação;
  
}

alert(`O resultado final da soma dos números de 0 à 10 é de: ${soma}. Enquanto a soma por etapas é: ${equacoes}`); // alerta que mostra todo o resultado final;