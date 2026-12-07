const botao = document.querySelector("#botao");
const mensagem = document.querySelector("#mensagem");
const card = document.querySelector(".card");

botao.addEventListener("click", () => {
  card.classList.toggle("ativo");

  if (card.classList.contains("ativo")) {
    mensagem.textContent = "RRRRRRRRRRRR!";
    botao.textContent = "Desativar";
  } else {
    mensagem.textContent = "";
    botao.textContent = "Ativar motosserra";
  }
});
