/**
 * ==========================================
 * SCRIPT PRINCIPAL - O Coração
 * ==========================================
 * Funcionalidades:
 * - Animação de entrada das seções ao rolar
 * - Smooth scroll para links internos
 * - Destacar link ativo na navegação
 * - Botão voltar ao topo
 * - Barra de progresso de leitura
 */

// ==========================================
// ANIMAÇÃO DE ENTRADA DAS SEÇÕES
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});

// ==========================================
// BARRA DE PROGRESSO DE LEITURA
// ==========================================
function criarBarraProgresso() {
    const barra = document.createElement('div');
    barra.id = 'reading-progress';
    barra.setAttribute('role', 'progressbar');
    barra.setAttribute('aria-label', 'Progresso de leitura');
    barra.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #00ff88, #00cc6a);
        z-index: 9999;
        transition: width 0.1s ease;
        box-shadow: 0 0 10px rgba(0, 255, 136, 0.6);
    `;
    document.body.appendChild(barra);
}

function atualizarBarraProgresso() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const barra = document.getElementById('reading-progress');
    if (barra) {
        barra.style.width = scrolled + '%';
    }
}

// ==========================================
// BOTÃO VOLTAR AO TOPO
// ==========================================
function criarBotaoTopo() {
    const botao = document.createElement('button');
    botao.id = 'back-to-top';
    botao.setAttribute('aria-label', 'Voltar ao topo');
    botao.innerHTML = '<i class="bi bi-arrow-up-circle-fill"></i>';
    botao.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        display: none;
        z-index: 99;
        background: linear-gradient(135deg, #00ff88, #00cc6a);
        border: none;
        color: #000;
        font-size: 1.5rem;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 255, 136, 0.4);
        transition: all 0.3s ease;
    `;
    botao.addEventListener('mouseover', () => {
        botao.style.transform = 'scale(1.1)';
    });
    botao.addEventListener('mouseout', () => {
        botao.style.transform = 'scale(1)';
    });
    botao.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    document.body.appendChild(botao);
}

function atualizarBotaoTopo() {
    const botao = document.getElementById('back-to-top');
    if (botao) {
        if (window.pageYOffset > 300) {
            botao.style.display = 'block';
        } else {
            botao.style.display = 'none';
        }
    }
}

// ==========================================
// SMOOTH SCROLL PARA LINKS INTERNOS
// ==========================================
function configurarSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==========================================
// EVENT LISTENER DE SCROLL
// ==========================================
window.addEventListener('scroll', () => {
    atualizarBarraProgresso();
    atualizarBotaoTopo();
});

// ==========================================
// INICIALIZAÇÃO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    criarBarraProgresso();
    criarBotaoTopo();
    configurarSmoothScroll();
});
