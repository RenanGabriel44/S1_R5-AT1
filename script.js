let menu = true; // Variável que torna o menu true para o switch;
let funcao = 0; // Variável que guarda a função;

while (menu == true) { // Loop para continuar menu até o usuário escolher sair;
  funcao = Number(prompt(`[1] - Inserir produto 
[2] - Listar produtos
[3] - Sair
`)); // Alerta que você lista as funcionalidades disponíveis;
  switch (funcao) { // Switch com a resposta de cada escolha;
    case 1:
      alert("Você escolheu inserir um produto.")
      funcao = 0;
      break;
    case 2:
      alert("Você escolheu listar produtos.")
      funcao = 0;
      break;
    case 3:
      menu = false;
      break;

    default:
      alert("Você não escolheu uma opção válida.")
      break;
  }
}