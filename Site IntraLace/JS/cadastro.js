
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("schoolForm");

    if (!formulario) return;

    const CHAVE = "intralace_escolas_cadastradas";

    const mensagemSucesso = document.getElementById("mensagemSucesso");
    const mensagemErro = document.getElementById("mensagemErro");
    const botaoEnviar = formulario.querySelector(".school-submit");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        mensagemSucesso.style.display = "none";
        mensagemErro.style.display = "none";

        const nome = document.getElementById("nome").value.trim();
        const tipo = document.getElementById("tipo").value;
        const cidade = document.getElementById("cidade").value.trim();
        const estado = document.getElementById("estado").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        if (!nome || !tipo || !cidade || !estado) {
            mensagemErro.textContent = "Preencha todos os campos obrigatórios.";
            mensagemErro.style.display = "block";
            return;
        }

        let escolas = [];

        try {
            escolas = JSON.parse(localStorage.getItem(CHAVE) || "[]");

            if (!Array.isArray(escolas)) {
                escolas = [];
            }
        } catch (erro) {
            console.error("Erro ao ler os cadastros:", erro);
            escolas = [];
        }

        const nomeNormalizado = nome.toLocaleLowerCase("pt-BR");
        const cidadeNormalizada = cidade.toLocaleLowerCase("pt-BR");

        const duplicada = escolas.some(escola =>
            escola.nome.trim().toLocaleLowerCase("pt-BR") === nomeNormalizado &&
            escola.cidade.trim().toLocaleLowerCase("pt-BR") === cidadeNormalizada
        );

        if (duplicada) {
            mensagemErro.textContent = "Essa escola já foi cadastrada.";
            mensagemErro.style.display = "block";
            return;
        }

        const novaEscola = {
            id: Date.now(),
            nome,
            tipo,
            cidade,
            estado,
            email,
            descricao: mensagem,
            verificada: false,
            dataCadastro: new Date().toISOString()
        };

        escolas.push(novaEscola);

        try {
            localStorage.setItem(CHAVE, JSON.stringify(escolas));
        } catch (erro) {
            console.error("Erro ao salvar a escola:", erro);
            mensagemErro.textContent = "Não foi possível salvar. Verifique o espaço disponível no navegador.";
            mensagemErro.style.display = "block";
            return;
        }

        mensagemSucesso.textContent = "Escola cadastrada com sucesso! Ela já foi adicionada à biblioteca.";
        mensagemSucesso.style.display = "block";

        formulario.reset();

        const campoCidade = document.getElementById("cidade");
        const campoEstado = document.getElementById("estado");

        if (campoCidade) campoCidade.value = "Camaçari";
        if (campoEstado) campoEstado.value = "BA";

        if (botaoEnviar) {
            botaoEnviar.disabled = true;
            botaoEnviar.textContent = "Cadastro realizado!";
        }

        setTimeout(() => {
            window.location.href = "escolas.html";
        }, 1500);
    });
});
