/* Funções compartilhadas pelos formulários. */

function mostrarErroCampo(campo, elementoErro, mensagem) {
    campo.classList.add("campo-invalido");
    campo.setAttribute("aria-invalid", "true");
    elementoErro.textContent = mensagem;
}

function limparErroCampo(campo, elementoErro) {
    campo.classList.remove("campo-invalido");
    campo.removeAttribute("aria-invalid");
    elementoErro.textContent = "";
}
