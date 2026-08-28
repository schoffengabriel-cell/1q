// Seleção de elementos
const btnTemaEscuro = document.querySelector(".btn-tema-escuro");
const botoesLerMateria = document.querySelectorAll(".btn-ler-materia");
const modal = document.getElementById("modal-leitura");
const modalTitulo = document.getElementById("modal-titulo");
const fecharModal = document.querySelector(".fechar-modal");

// Alternar tema claro / escuro
btnTemaEscuro.addEventListener("click", mudaTema);

function mudaTema() {
    const corpoPagina = document.body;
    corpoPagina.classList.toggle("tema-escuro");
}

// Funcionalidade de "Ler artigo completo"
botoesLerMateria.forEach(botao => {
    botao.addEventListener("click", function(event) {
        event.preventDefault(); // Impede o link de recarregar a página (#)
        const tituloArtigo = this.getAttribute("data-titulo");
        
        // Exibe modal informativo com o conteúdo
        modalTitulo.textContent = tituloArtigo;
        modal.style.display = "flex";
    });
});

// Fechar modal ao clicar no 'X'
fecharModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// Fechar modal ao clicar fora do conteúdo
window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});
