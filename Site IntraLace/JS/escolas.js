
const grid = document.getElementById("schoolsGrid");
const searchInput = document.getElementById("searchSchool");
const count = document.getElementById("schoolCount");
const filterButtons = document.querySelectorAll(".schools-filters button");

const CHAVE = "intralace_escolas_cadastradas";

// As 21 escolas originais serão carregadas desta lista.
const escolasIniciais = window.escolasIniciais || [];

let escolas = [];
let filtroAtual = "Todas";

function carregarEscolas() {
    try {
        const cadastradas = JSON.parse(
            localStorage.getItem(CHAVE) || "[]"
        );

        escolas = [...escolasIniciais, ...cadastradas];

        mostrarEscolas();
    } catch (error) {
        console.error("Erro ao carregar escolas:", error);

        grid.innerHTML = `
            <div class="school-empty">
                <strong>Não foi possível carregar as escolas.</strong>
                Tente atualizar a página.
            </div>
        `;
    }
}

function mostrarEscolas() {
    const pesquisa = searchInput.value.trim().toLowerCase();

    const filtradas = escolas.filter(escola => {
        const nome = String(escola.nome || "").toLowerCase();
        const cidade = String(escola.cidade || "").toLowerCase();

        const correspondePesquisa =
            nome.includes(pesquisa) || cidade.includes(pesquisa);

        const correspondeTipo =
            filtroAtual === "Todas" ||
            escola.tipo === filtroAtual;

        return correspondePesquisa && correspondeTipo;
    });

    count.textContent =
        `${filtradas.length} instituição(ões) encontrada(s)`;

    if (filtradas.length === 0) {
        grid.innerHTML = `
            <div class="school-empty">
                <strong>Nenhuma escola encontrada.</strong>
                Tente pesquisar por outro nome ou categoria.
            </div>
        `;
        return;
    }

    grid.innerHTML = filtradas.map(escola => `
        <article class="school-item">
            <div class="school-logo">
                ${
                    escola.logo_url
                    ? `<img src="${escapeHTML(escola.logo_url)}"
                        alt="Logo de ${escapeHTML(escola.nome)}"
                        style="width:100%;height:100%;object-fit:contain;border-radius:12px;">`
                    : "🏫"
                }
            </div>

            <span class="school-tag">
                ${escapeHTML(escola.tipo || "Instituição")}
            </span>

            <h3>${escapeHTML(escola.nome)}</h3>

            <p>
                ${escapeHTML(escola.descricao || "Instituição participante do IntraLace.")}
            </p>

            <p class="school-location">
                📍 ${escapeHTML(escola.cidade || "")},
                ${escapeHTML(escola.estado || "")}
            </p>

            ${
                escola.verificada
                ? `<span class="school-tag">✓ Verificada</span>`
                : ""
            }
        </article>
    `).join("");
}

function escapeHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

searchInput.addEventListener("input", mostrarEscolas);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filtroAtual = button.dataset.filter;

        filterButtons.forEach(item =>
            item.classList.remove("active")
        );

        button.classList.add("active");
        mostrarEscolas();
    });
});

carregarEscolas();
