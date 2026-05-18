let menu = true;
let funcao = 0;

while (menu == true) {
funcao = Number(prompt(`[1] - Inserir produto
[2] - Listar produtos
[3] - Sair
`));
  switch (funcao) {
    case 1:
      alert("Você escolheu iserir um produto.")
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