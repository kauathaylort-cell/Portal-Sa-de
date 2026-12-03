
const botao = document.getElementById("buscarEstados");
const resultado = document.getElementById("resultadoEstados");

botao.addEventListener("click", async function () {

    resultado.innerHTML = "<p>Carregando dados...</p>";

    botao.disabled = true;

    try {

        const response = await fetch(
            "https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome"
        );

        if (!response.ok) {
            throw new Error("Erro ao buscar os dados.");
        }

        const estados = await response.json();

        resultado.innerHTML = "";

        estados.forEach(function (estado) {

            const card = document.createElement("article");

            card.classList.add("card");

            const nome = document.createElement("h3");
            nome.textContent = estado.nome;

            const sigla = document.createElement("p");
            sigla.textContent = "Sigla: " + estado.sigla;

            const regiao = document.createElement("p");
            regiao.textContent = "Região: " + estado.regiao.nome;

            card.appendChild(nome);
            card.appendChild(sigla);
            card.appendChild(regiao);

            resultado.appendChild(card);

        });

    } catch (error) {

        resultado.innerHTML =
            "<p>Não foi possível carregar os dados. Verifique sua conexão.</p>";

        console.error("Erro:", error);

    } finally {

        botao.disabled = false;

    }

});
