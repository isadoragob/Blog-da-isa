// ==========================================
// 1. SISTEMA DE FILTRO DE ABAS (NAVEGAÇÃO)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll("nav a");
    const artigos = document.querySelectorAll("main article");

    links.forEach(link => {
        link.addEventListener("click", (e) => {
            // Se for um link interno fictício (com #), impede o comportamento padrão
            if (link.getAttribute("href") === "#") {
                e.preventDefault();
                
                // Remove a classe ativa de todos e adiciona no clicado
                links.forEach(l => l.style.backgroundColor = "");
                links.forEach(l => l.style.color = "");
                link.style.backgroundColor = "#ffcc00";
                link.style.color = "#111";

                const textoLink = link.textContent.trim();

                // Filtragem simples simulada por texto do menu
                artigos.forEach(artigo => {
                    const titulo = artigo.querySelector("h2").textContent.toLowerCase();
                    
                    if (textoLink === "Início" || textoLink === "Notícias") {
                        artigo.style.display = "block";
                    } else if (textoLink === "História das Copas" && !titulo.includes("zebra")) {
                        artigo.style.display = "none"; // Esconde o que não é história
                    } else if (textoLink === "História das Copas" && titulo.includes("zebra")) {
                        artigo.style.display = "block"; // Mostra post de história/zebra
                    }
                });
            }
        });
    });

    // ==========================================
    // 2. EFEITO DE SURGIR AO ROLAR A TELA (FADE-IN)
    // ==========================================
    // Configura o estilo inicial dos artigos via JS para não quebrar sem script
    artigos.forEach(artigo => {
        artigo.style.opacity = "0";
        artigo.style.transform = "translateY(20px)";
        artigo.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
    });

    const checarScroll = () => {
        artigos.forEach(artigo => {
            const posicaoArtigo = artigo.getBoundingClientRect().top;
            const tamanhoTela = window.innerHeight * 0.85;

            if (posicaoArtigo < tamanhoTela) {
                artigo.style.opacity = "1";
                artigo.style.transform = "translateY(0)";
            }
        });
    };

    // Executa uma vez ao carregar e depois no scroll
    checarScroll();
    window.addEventListener("scroll", checarScroll);
});

// ==========================================
// 3. INTERAÇÃO DOS RESULTADOS DA SIDEBAR (SIMULAÇÃO)
// ==========================================
// Exibe um alerta com detalhes ao clicar em um placar da barra lateral
const placares = document.querySelectorAll("aside p strong");
placares.forEach(placar => {
    placar.style.cursor = "pointer";
    placar.addEventListener("click", () => {
        alert("Fim de papo! Clique na aba 'Notícias' para ver a crônica completa do jogo.");
    });
});