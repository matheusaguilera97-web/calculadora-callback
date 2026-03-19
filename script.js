let display = document.getElementById("display");

function adicionar(valor) {
  display.value += valor;
}

function limparDisplay() {
  display.value = "";
}

function apagarUltimo() {
  display.value = display.value.slice(0, -1);
}

function calcular() {
  try {
    display.value = eval(display.value);
  } catch (erro) {
    display.value = "Erro";
  }
}