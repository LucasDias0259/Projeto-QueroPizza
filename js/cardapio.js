/* Filtro de pesquisa e botões de pedido do cardápio. */

const campoBusca = document.querySelector("#busca");
const cardsCardapio = document.querySelectorAll(".card[data-tipo]");
const gruposCardapio = document.querySelectorAll(".grupo-cardapio");
const contadorResultados = document.querySelector("#contador-resultados");
const semResultados = document.querySelector("#sem-resultados");
const botoesPedido = document.querySelectorAll("[data-pizza]");

function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function filtrarCardapio() {
    const termoDigitado = campoBusca.value.trim();
    const termo = normalizarTexto(termoDigitado);
    let visiveis = 0;

    cardsCardapio.forEach(function (card) {
        const combina = normalizarTexto(card.textContent).includes(termo);
        card.classList.toggle("card--oculto", !combina);

        if (combina) {
            visiveis += 1;
        }
    });

    gruposCardapio.forEach(function (grupo) {
        const temItemVisivel = Array.from(grupo.querySelectorAll(".card[data-tipo]")).some(
            function (card) {
                return !card.classList.contains("card--oculto");
            }
        );
        grupo.classList.toggle("grupo-oculto", !temItemVisivel);
    });

    if (termo === "") {
        contadorResultados.textContent = cardsCardapio.length + " itens no cardápio";
    } else if (visiveis === 0) {
        contadorResultados.textContent =
            'Nenhum item encontrado para "' + termoDigitado + '".';
    } else {
        contadorResultados.textContent =
            visiveis + (visiveis === 1 ? " item encontrado" : " itens encontrados");
    }

    semResultados.hidden = visiveis !== 0;
}

campoBusca.addEventListener("input", filtrarCardapio);
filtrarCardapio();

botoesPedido.forEach(function (botao) {
    botao.addEventListener("click", function () {
        const pizza = botao.getAttribute("data-pizza");
        window.location.href = "pedido.html?pizza=" + encodeURIComponent(pizza);
    });
});
