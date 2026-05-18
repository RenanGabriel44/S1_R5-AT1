let soma = 0;
let so = " ";


for (let i = 1; i <= 10; i++) {

  soma += i;
  so += `${soma - i} + ${i} = ${soma}.    `;
  
}

alert(`A soma dos números de 1 até 10 é: ${soma} e ${so}`);