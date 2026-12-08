const cep = document.getElementById("cep");
const buscar = document.getElementById("buscar");
const limpar = document.getElementById("limpar");
const aviso = document.getElementById("aviso");
const endereco = document.getElementById("endereco");

buscar.addEventListener("click", function () {

    let numeros = cep.value.replace("-", "").trim();

    aviso.textContent = "";
    endereco.hidden = true;

    if (numeros.length !== 8 || isNaN(numeros)) {
        aviso.textContent = "O CEP precisa ter 8 números.";
        return;
    }

    aviso.textContent = "Buscando...";

    fetch(`https://viacep.com.br/ws/${numeros}/json/`)
        .then(resposta => resposta.json())
        .then(dados => {

            if (dados.erro) {
                aviso.textContent = "CEP não encontrado.";
                return;
            }

            document.getElementById("rua").textContent = dados.logradouro;
            document.getElementById("bairro").textContent = dados.bairro;
            document.getElementById("cidade").textContent = dados.localidade;
            document.getElementById("estado").textContent = dados.uf;
            document.getElementById("ddd").textContent = dados.ddd;

            aviso.textContent = "";
            endereco.hidden = false;
        })
        .catch(() => {
            aviso.textContent = "Não foi possível buscar. Confira a internet.";
        });

});

limpar.addEventListener("click", function () {
    cep.value = "";
    aviso.textContent = "";
    endereco.hidden = true;
});