const botaoMenu = document.getElementById("botaoMenu");
const botaoTema = document.getElementById("botaoTema");
const menu = document.getElementById("menu");
const formularioContato = document.getElementById("formularioContato");
const mensagemFormulario = document.getElementById("mensagemFormulario");

if (localStorage.getItem("tema") === "escuro") {
  document.body.classList.add("tema-escuro");
  botaoTema.textContent = "Tema claro";
}

botaoMenu.addEventListener("click", () => {
  // Abre e fecha o menu em telas menores.
  menu.classList.toggle("aberto");
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
  });
});

botaoTema.addEventListener("click", () => {
  // Alterna a classe do body para trocar as cores entre tema claro e escuro.
  document.body.classList.toggle("tema-escuro");

  const temaEscuroAtivo = document.body.classList.contains("tema-escuro");
  botaoTema.textContent = temaEscuroAtivo ? "Tema claro" : "Tema escuro";
  localStorage.setItem("tema", temaEscuroAtivo ? "escuro" : "claro");
});

formularioContato.addEventListener("submit", (event) => {
  // Impede o envio padrão para validar os campos antes de mostrar a mensagem.
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  mensagemFormulario.className = "mensagem-formulario";

  if (!nome || !email || !mensagem) {
    mensagemFormulario.textContent = "Preencha todos os campos antes de enviar.";
    mensagemFormulario.classList.add("erro");
    return;
  }

  if (!emailValido.test(email)) {
    mensagemFormulario.textContent = "Digite um e-mail válido.";
    mensagemFormulario.classList.add("erro");
    return;
  }

  mensagemFormulario.textContent = "Mensagem enviada com sucesso!";
  mensagemFormulario.classList.add("sucesso");
  formularioContato.reset();
});
