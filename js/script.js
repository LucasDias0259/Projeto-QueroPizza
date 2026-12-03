/* Alternância entre tema claro e escuro. */

const botaoTema = document.querySelector("#alternar-tema");

function aplicarTema(temaEscuro) {
    document.body.classList.toggle("tema-escuro", temaEscuro);

    if (!botaoTema) {
        return;
    }

    botaoTema.setAttribute("aria-pressed", String(temaEscuro));
    botaoTema.textContent = temaEscuro ? "Tema claro" : "Tema escuro";
    botaoTema.setAttribute(
        "aria-label",
        temaEscuro ? "Ativar tema claro" : "Ativar tema escuro"
    );
}

let temaEscuro = false;

try {
    temaEscuro = localStorage.getItem("tema") === "escuro";
} catch (erro) {
    temaEscuro = false;
}

aplicarTema(temaEscuro);

if (botaoTema) {
    botaoTema.addEventListener("click", function () {
        temaEscuro = !temaEscuro;
        aplicarTema(temaEscuro);

        try {
            localStorage.setItem("tema", temaEscuro ? "escuro" : "claro");
        } catch (erro) {
            // Se o navegador bloquear o armazenamento, o tema continua funcionando na página.
        }
    });
}
