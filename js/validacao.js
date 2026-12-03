/* Validação do formulário de contato. */

const formContato = document.querySelector("#contatoForm");

if (formContato) {
    const campoNome = document.querySelector("#nome");
    const campoEmail = document.querySelector("#email");
    const campoAssunto = document.querySelector("#assunto");
    const campoMensagem = document.querySelector("#mensagem");
    const resultadoContato = document.querySelector("#resultado");

    const erroNome = document.querySelector("#erro-nome");
    const erroEmail = document.querySelector("#erro-email");
    const erroAssunto = document.querySelector("#erro-assunto");
    const erroMensagem = document.querySelector("#erro-mensagem");

    function validarNome() {
        if (campoNome.value.trim().length < 3) {
            mostrarErroCampo(
                campoNome,
                erroNome,
                "Informe seu nome completo (mínimo de 3 caracteres)."
            );
            return false;
        }

        limparErroCampo(campoNome, erroNome);
        return true;
    }

    function validarEmail() {
        const email = campoEmail.value.trim();
        const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!formatoValido) {
            mostrarErroCampo(
                campoEmail,
                erroEmail,
                "Informe um e-mail válido (ex.: voce@exemplo.com)."
            );
            return false;
        }

        limparErroCampo(campoEmail, erroEmail);
        return true;
    }

    function validarAssunto() {
        if (campoAssunto.value === "") {
            mostrarErroCampo(
                campoAssunto,
                erroAssunto,
                "Selecione um assunto."
            );
            return false;
        }

        limparErroCampo(campoAssunto, erroAssunto);
        return true;
    }

    function validarMensagem() {
        if (campoMensagem.value.trim().length < 10) {
            mostrarErroCampo(
                campoMensagem,
                erroMensagem,
                "Escreva uma mensagem com pelo menos 10 caracteres."
            );
            return false;
        }

        limparErroCampo(campoMensagem, erroMensagem);
        return true;
    }

    campoNome.addEventListener("input", function () {
        if (campoNome.value.trim().length >= 3) {
            limparErroCampo(campoNome, erroNome);
        }
    });

    campoEmail.addEventListener("input", function () {
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campoEmail.value.trim())) {
            limparErroCampo(campoEmail, erroEmail);
        }
    });

    campoAssunto.addEventListener("change", function () {
        if (campoAssunto.value !== "") {
            limparErroCampo(campoAssunto, erroAssunto);
        }
    });

    campoMensagem.addEventListener("input", function () {
        if (campoMensagem.value.trim().length >= 10) {
            limparErroCampo(campoMensagem, erroMensagem);
        }
    });

    formContato.addEventListener("submit", function (evento) {
        evento.preventDefault();
        resultadoContato.textContent = "";

        const nomeValido = validarNome();
        const emailValido = validarEmail();
        const assuntoValido = validarAssunto();
        const mensagemValida = validarMensagem();

        if (!nomeValido) {
            campoNome.focus();
            return;
        }

        if (!emailValido) {
            campoEmail.focus();
            return;
        }

        if (!assuntoValido) {
            campoAssunto.focus();
            return;
        }

        if (!mensagemValida) {
            campoMensagem.focus();
            return;
        }

        const nome = campoNome.value.trim();
        const assunto = campoAssunto.options[campoAssunto.selectedIndex].textContent;

        resultadoContato.textContent =
            'Obrigado, ' + nome + '! Sua mensagem sobre "' + assunto + '" foi recebida.';

        formContato.reset();
    });
}
