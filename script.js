// Funções das operações matemáticas
function soma(n1, n2) {
  if (isNaN(n1) || isNaN(n2)) {
    alert("Digite apenas números válidos!");
  } else {
    alert("O Resultado da soma é: " + (n1 + n2));
  }
}

function sub(n1, n2) {
  if (isNaN(n1) || isNaN(n2)) {
    alert("Digite apenas números válidos!");
  } else {
    alert("O Resultado da subtração é: " + (n1 - n2));
  }
}

function multi(n1, n2) {
  if (isNaN(n1) || isNaN(n2)) {
    alert("Digite apenas números válidos!");
  } else {
    alert("O Resultado da multiplicação é: " + (n1 * n2));
  }
}

function div(n1, n2) {
  if (isNaN(n1) || isNaN(n2)) {
    alert("Digite apenas números válidos!");
  } else if (n2 === 0) {
    alert("Não é possível dividir por zero!");
  } else {
    alert("O Resultado da divisão é: " + (n1 / n2));
  }
}

// Função para pedir os números
function numbers() {
  let n1 = Number(prompt("Digite o primeiro número:"));
  let n2 = Number(prompt("Digite o segundo número:"));
  return [n1, n2];
}

// Menu interativo
let active = true;

while (active) {
  let response = prompt(
    "Digite a operação:\n" +
    "1 - Somar\n" +
    "2 - Multiplicar\n" +
    "3 - Dividir\n" +
    "4 - Subtrair\n" +
    "5 - Sair"
  );

  if (response === "1" || response.toLowerCase() === "somar" || response.toLowerCase() === "soma") {
    let [n1, n2] = numbers();
    soma(n1, n2);
  } 
  else if (response === "2" || response.toLowerCase() === "multiplicar" || response.toLowerCase() === "multiplicação") {
    let [n1, n2] = numbers();
    multi(n1, n2);
  } 
  else if (response === "3" || response.toLowerCase() === "dividir" || response.toLowerCase() === "divisão") {
    let [n1, n2] = numbers();
    div(n1, n2);
  } 
  else if (response === "4" || response.toLowerCase() === "subtrair" || response.toLowerCase() === "subtração") {
    let [n1, n2] = numbers();
    sub(n1, n2);
  } 
  else if (response === "5" || response.toLowerCase() === "sair") {
    alert("Até logo!");
    active = false;
  } 
  else {
    alert("Digite uma opção válida!");
  }
}