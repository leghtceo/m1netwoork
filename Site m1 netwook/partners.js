// Dados dos parceiros
const partners = [
    {
        name: "Parceiro 1",
        logo: "path/to/logo1.jpg",
        followers: "10K",
        link: "#"
    },
    {
        name: "Parceiro 2",
        logo: "path/to/logo2.jpg",
        followers: "15K",
        link: "#"
    },
    // Adicione mais parceiros conforme necessário
];

// Função para criar os elementos do carrossel
function createPartnerElements() {
    const carousel = document.getElementById('partnersCarousel');

    partners.forEach(partner => {
        const partnerItem = document.createElement('div');
        partnerItem.className = 'partner-item';

        partnerItem.innerHTML = `
            <img src="${partner.logo}" alt="${partner.name}" class="partner-logo circle-image">
            <h3>${partner.name}</h3>
            <span class="followers-count">${partner.followers} seguidores</span>
            <a href="${partner.link}" class="btn-partner-link">
                Ver Perfil
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
            </a>
        `;

        carousel.appendChild(partnerItem);
    });
}

// Função para inicializar o carrossel
function initPartnersCarousel() {
    const carousel = document.getElementById('partnersCarousel');
    let isDown = false;
    let startX;
    let scrollLeft;

    carousel.addEventListener('mousedown', (e) => {
        isDown = true;
        carousel.style.cursor = 'grabbing';
        startX = e.pageX - carousel.offsetLeft;
        scrollLeft = carousel.scrollLeft;
    });

    carousel.addEventListener('mouseleave', () => {
        isDown = false;
        carousel.style.cursor = 'grab';
    });

    carousel.addEventListener('mouseup', () => {
        isDown = false;
        carousel.style.cursor = 'grab';
    });

    carousel.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - carousel.offsetLeft;
        const walk = (x - startX) * 2;
        carousel.scrollLeft = scrollLeft - walk;
    });

    // Auto-scroll
    let scrollInterval;
    const startAutoScroll = () => {
        scrollInterval = setInterval(() => {
            carousel.scrollLeft += 1;
            if (carousel.scrollLeft >= (carousel.scrollWidth - carousel.clientWidth)) {
                carousel.scrollLeft = 0;
            }
        }, 30);
    };

    const stopAutoScroll = () => {
        clearInterval(scrollInterval);
    };

    carousel.addEventListener('mouseenter', stopAutoScroll);
    carousel.addEventListener('mouseleave', startAutoScroll);

    // Iniciar auto-scroll
    startAutoScroll();
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    createPartnerElements();
    initPartnersCarousel();
});