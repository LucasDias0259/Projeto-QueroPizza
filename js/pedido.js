/* Cálculo do total, bebidas, forma de pagamento e confirmação do pedido. */

const formPedido = document.querySelector("#pedidoForm");
const campoPizza = document.querySelector("#pizzaEscolhida");
const campoQuantidade = document.querySelector("#quantidade");
const campoTotal = document.querySelector("#total");
const camposBebida = document.querySelectorAll(".quantidade-bebida");
const radiosPagamento = document.querySelectorAll('input[name="pagamento"]');
const dadosCartao = document.querySelector("#dados-cartao");
const dadosDinheiro = document.querySelector("#dados-dinheiro");
const numeroCartao = document.querySelector("#numeroCartao");
const nomeCartao = document.querySelector("#nomeCartao");
const validadeCartao = document.querySelector("#validadeCartao");
const cvvCartao = document.querySelector("#cvvCartao");
const campoTroco = document.querySelector("#troco");
const resultadoPedido = document.querySelector("#resultado");

const errosCartao = {
    numero: document.querySelector("#erro-numero-cartao"),
    nome: document.querySelector("#erro-nome-cartao"),
    validade: document.querySelector("#erro-validade-cartao"),
    cvv: document.querySelector("#erro-cvv-cartao"),
    troco: document.querySelector("#erro-troco")
};

function extrairPreco(textoPizza) {
    const partes = textoPizza.split("R$");

    if (partes.length < 2) {
        return 0;
    }

    return parseFloat(partes[1].trim().replace(/\./g, "").replace(",", "."));
}

function formatarReal(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function lerQuantidade(valor, maximo) {
    const numero = parseInt(valor, 10);

    if (isNaN(numero) || numero < 0) {
        return 0;
    }

    return Math.min(numero, maximo);
}

function calcularTotal() {
    const precoPizza = extrairPreco(campoPizza.value);
    const quantidadePizza = lerQuantidade(campoQuantidade.value, 20);
    let total = precoPizza * quantidadePizza;

    camposBebida.forEach(function (campo) {
        const quantidade = lerQuantidade(campo.value, 10);
        const preco = parseFloat(campo.dataset.preco);
        total += preco * quantidade;
    });

    campoTotal.textContent = formatarReal(total);
    return total;
}

function converterValor(valor) {
    const texto = valor.trim();

    if (texto === "") {
        return 0;
    }

    if (texto.includes(",")) {
        return parseFloat(texto.replace(/\./g, "").replace(",", "."));
    }

    return parseFloat(texto);
}

function obterFormaPagamento() {
    const selecionado = document.querySelector('input[name="pagamento"]:checked');
    return selecionado ? selecionado.value : "";
}

function limparErrosCartao() {
    limparErroCampo(numeroCartao, errosCartao.numero);
    limparErroCampo(nomeCartao, errosCartao.nome);
    limparErroCampo(validadeCartao, errosCartao.validade);
    limparErroCampo(cvvCartao, errosCartao.cvv);
}

function atualizarCamposPagamento() {
    const forma = obterFormaPagamento();
    const usaCartao = forma === "credito" || forma === "debito";

    dadosCartao.hidden = !usaCartao;
    dadosDinheiro.hidden = forma !== "dinheiro";

    if (!usaCartao) {
        limparErrosCartao();
    }

    if (forma !== "dinheiro") {
        limparErroCampo(campoTroco, errosCartao.troco);
    }
}

function validarNumeroCartao() {
    const digitos = numeroCartao.value.replace(/\D/g, "");

    if (digitos.length !== 16) {
        mostrarErroCampo(
            numeroCartao,
            errosCartao.numero,
            "Informe os 16 dígitos do cartão."
        );
        return false;
    }

    limparErroCampo(numeroCartao, errosCartao.numero);
    return true;
}

function validarNomeCartao() {
    if (nomeCartao.value.trim().length < 3) {
        mostrarErroCampo(
            nomeCartao,
            errosCartao.nome,
            "Informe o nome impresso no cartão."
        );
        return false;
    }

    limparErroCampo(nomeCartao, errosCartao.nome);
    return true;
}

function validarValidadeCartao() {
    const valor = validadeCartao.value.trim();
    const partes = valor.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);

    if (!partes) {
        mostrarErroCampo(
            validadeCartao,
            errosCartao.validade,
            "Informe a validade no formato MM/AA."
        );
        return false;
    }

    const mes = parseInt(partes[1], 10);
    const ano = 2000 + parseInt(partes[2], 10);
    const ultimoDiaDoMes = new Date(ano, mes, 0, 23, 59, 59);

    if (ultimoDiaDoMes < new Date()) {
        mostrarErroCampo(
            validadeCartao,
            errosCartao.validade,
            "Informe uma validade futura."
        );
        return false;
    }

    limparErroCampo(validadeCartao, errosCartao.validade);
    return true;
}

function validarCvvCartao() {
    if (!/^\d{3,4}$/.test(cvvCartao.value)) {
        mostrarErroCampo(
            cvvCartao,
            errosCartao.cvv,
            "Informe um CVV de 3 ou 4 dígitos."
        );
        return false;
    }

    limparErroCampo(cvvCartao, errosCartao.cvv);
    return true;
}

function validarDadosCartao() {
    const numeroValido = validarNumeroCartao();
    const nomeValido = validarNomeCartao();
    const validadeValida = validarValidadeCartao();
    const cvvValido = validarCvvCartao();

    if (!numeroValido) {
        numeroCartao.focus();
        return false;
    }

    if (!nomeValido) {
        nomeCartao.focus();
        return false;
    }

    if (!validadeValida) {
        validadeCartao.focus();
        return false;
    }

    if (!cvvValido) {
        cvvCartao.focus();
        return false;
    }

    return true;
}

function validarTroco(total) {
    const valor = campoTroco.value.trim();

    if (valor === "") {
        limparErroCampo(campoTroco, errosCartao.troco);
        return true;
    }

    const troco = converterValor(valor);

    if (isNaN(troco) || troco < total) {
        mostrarErroCampo(
            campoTroco,
            errosCartao.troco,
            "O troco deve ser igual ou maior que o total do pedido."
        );
        campoTroco.focus();
        return false;
    }

    limparErroCampo(campoTroco, errosCartao.troco);
    return true;
}

function descreverBebidas() {
    const escolhidas = [];

    camposBebida.forEach(function (campo) {
        const quantidade = lerQuantidade(campo.value, 10);

        if (quantidade > 0) {
            escolhidas.push(quantidade + " x " + campo.dataset.nome);
        }
    });

    return escolhidas.length > 0 ? escolhidas.join(", ") : "Nenhuma";
}

function descreverPagamento() {
    const forma = obterFormaPagamento();

    if (forma === "dinheiro") {
        return "Dinheiro";
    }

    if (forma === "credito" || forma === "debito") {
        const digitos = numeroCartao.value.replace(/\D/g, "");
        const final = digitos.slice(-4);
        const nomeForma = forma === "credito" ? "Cartão de crédito" : "Cartão de débito";
        return nomeForma + " (final " + final + ")";
    }

    return "Não informado";
}

// Preenche a pizza vinda do cardápio, se houver.
const parametros = new URLSearchParams(window.location.search);
const pizzaDaUrl = parametros.get("pizza");

if (pizzaDaUrl) {
    campoPizza.value = pizzaDaUrl;
}

// Máscaras dos campos simulados do cartão.
numeroCartao.addEventListener("input", function () {
    const digitos = numeroCartao.value.replace(/\D/g, "").slice(0, 16);
    numeroCartao.value = digitos.replace(/(\d{4})(?=\d)/g, "$1 ");
    limparErroCampo(numeroCartao, errosCartao.numero);
});

nomeCartao.addEventListener("input", function () {
    limparErroCampo(nomeCartao, errosCartao.nome);
});

validadeCartao.addEventListener("input", function () {
    const digitos = validadeCartao.value.replace(/\D/g, "").slice(0, 4);
    validadeCartao.value =
        digitos.length > 2 ? digitos.slice(0, 2) + "/" + digitos.slice(2) : digitos;
    limparErroCampo(validadeCartao, errosCartao.validade);
});

cvvCartao.addEventListener("input", function () {
    cvvCartao.value = cvvCartao.value.replace(/\D/g, "").slice(0, 4);
    limparErroCampo(cvvCartao, errosCartao.cvv);
});

campoTroco.addEventListener("input", function () {
    limparErroCampo(campoTroco, errosCartao.troco);
});

radiosPagamento.forEach(function (radio) {
    radio.addEventListener("change", atualizarCamposPagamento);
});

campoPizza.addEventListener("change", calcularTotal);
campoQuantidade.addEventListener("input", calcularTotal);

camposBebida.forEach(function (campo) {
    campo.addEventListener("input", calcularTotal);
});

atualizarCamposPagamento();
calcularTotal();

formPedido.addEventListener("submit", function (evento) {
    evento.preventDefault();
    resultadoPedido.textContent = "";

    const total = calcularTotal();
    const forma = obterFormaPagamento();
    const usaCartao = forma === "credito" || forma === "debito";

    if (usaCartao && !validarDadosCartao()) {
        return;
    }

    if (forma === "dinheiro" && !validarTroco(total)) {
        return;
    }

    const nome = document.querySelector("#nome").value.trim();
    const quantidade = campoQuantidade.value;
    const pizza = campoPizza.value;
    const endereco = document.querySelector("#endereco").value.trim();
    const bebidas = descreverBebidas();
    let pagamento = descreverPagamento();

    if (forma === "dinheiro" && campoTroco.value.trim() !== "") {
        pagamento += " (troco para " + formatarReal(converterValor(campoTroco.value)) + ")";
    }

    resultadoPedido.textContent =
        "Obrigado, " + nome + "! Seu pedido de " + quantidade + " x " + pizza +
        " foi recebido. Bebidas: " + bebidas + ". Total: " + formatarReal(total) +
        ". Pagamento: " + pagamento + ". Entregaremos em: " + endereco + ".";

    formPedido.reset();
    atualizarCamposPagamento();
    calcularTotal();
});
