// TELAS
const tela0 = document.getElementById("tela0");
const tela1 = document.getElementById("tela1");
const tela2 = document.getElementById("tela2");
const tela3 = document.getElementById("tela3");
const tela4 = document.getElementById("tela4");
const tela5 = document.getElementById("tela5");
const telaFinal = document.getElementById("telaFinal");

// BOTÕES
const sim1 = document.getElementById("sim1");
const nao1 = document.getElementById("nao1");
const sim2 = document.getElementById("sim2");
const nao2 = document.getElementById("nao2");
const correta = document.getElementById("correta");
const opcoesCertas = document.querySelectorAll(".correta2");

// TELAS INICIAIS
tela0.addEventListener("click", () => {
  tela0.classList.remove("ativa");
  tela1.classList.add("ativa");
});

tela1.addEventListener("click", () => {
  tela1.classList.remove("ativa");
  tela2.classList.add("ativa");
});

// PERGUNTA 1
nao1.addEventListener("mouseenter", () => {
  nao1.innerText = "Sim";
  nao1.style.backgroundColor = "#4CAF50";
});

nao1.addEventListener("mouseleave", () => {
  nao1.innerText = "Não";
  nao1.style.backgroundColor = "#f44336";
});

sim1.addEventListener("click", () => {
  tela2.classList.remove("ativa");
  tela3.classList.add("ativa");
});

nao1.addEventListener("click", () => {
  tela2.classList.remove("ativa");
  tela3.classList.add("ativa");
});

// PERGUNTA 2
correta.addEventListener("click", () => {
  tela3.classList.remove("ativa");
  tela4.classList.add("ativa");
});

// PERGUNTA 3
opcoesCertas.forEach(opcao => {
  opcao.addEventListener("click", () => {
    tela4.classList.remove("ativa");
    tela5.classList.add("ativa");
  });
});

// BOTÃO FUJÃO
let jaIniciou = false;

nao2.addEventListener("mouseover", () => {
  if (!jaIniciou) {
    const rect = nao2.getBoundingClientRect();

    nao2.style.position = "absolute";
    nao2.style.left = rect.left + "px";
    nao2.style.top = rect.top + "px";

    nao2.getBoundingClientRect();
    nao2.style.transition = "all 0.3s ease";
    jaIniciou = true;
  }

  const largura = tela5.clientWidth - nao2.offsetWidth;
  const altura = tela5.clientHeight - nao2.offsetHeight;

  const x = Math.random() * largura;
  const y = Math.random() * altura;

  nao2.style.left = x + "px";
  nao2.style.top = y + "px";
});

// FINAL
sim2.addEventListener("click", () => {
  tela5.classList.remove("ativa");
  telaFinal.classList.add("ativa");
});