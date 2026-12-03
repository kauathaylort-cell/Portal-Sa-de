
const formulario = document.getElementById("formContato");
const resposta = document.getElementById("resposta");

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (!nome || !email || !mensagem) {

        resposta.textContent = "Preencha todos os campos.";

        return;

    }

    resposta.textContent =
        "Obrigado, " + nome + "! Seu formulário foi validado.";

    formulario.reset();

});
