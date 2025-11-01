function loadExternalWidget() {
    (function(d, script) {
        if (d.querySelector('script[src="https://w.app/widget-v1/LnJHru.js"]')) {
            return;
        }
        script = d.createElement('script');
        script.type = 'text/javascript';
        script.async = true;
        script.src = 'https://w.app/widget-v1/LnJHru.js';
        d.getElementsByTagName('head')[0].appendChild(script);
    }(document));
}

// Dados dos parceiros
const partners = [
    {
        name: "Dadá Bijuterias",
        logo: "imagem lojas parceiras/images.png",
        followers: "24,5K",
        growth: "+427% em leads",
        instagramUrl: "https://www.instagram.com/dbijouteriascz",
        description: "Acessórios | Moda | Tendências"
    },
    {
        name: "BL.advogadas",
        logo: "imagem lojas parceiras/bl.jpg",
        followers: "4,5K",
        growth: "+312% em 60 dias",
        instagramUrl: "https://www.instagram.com/bl.advogadas",
        description: "Advocacia | Serviços Jurídicos"
    },
    {
        name: "Estrelas do Futuro",
        logo: "imagem lojas parceiras/estrela do futuro.jpg",
        followers: "6,7K",
        growth: "+275% alcance",
        instagramUrl: "https://www.instagram.com/estrelasdofuturo/",
        description: "Educação | Desenvolvimento"
    },
    {
        name: "O Boticário",
        logo: "imagem lojas parceiras/oboticario.jpg",
        followers: "13K",
        growth: "+189% em vendas",
        instagramUrl: "https://www.instagram.com/oboticario/",
        description: "Cosméticos | Beleza"
    },
    {
        name: "Avelloz Cajazeiras",
        logo: "imagem lojas parceiras/logo avelloz cz.jpg",
        followers: "1,8K",
        growth: "+155% seguidores",
        instagramUrl: "https://www.instagram.com/avellozcajazeiras.pb/",
        description: "Moda | Vestuário"
    },
    {
        name: "Kelly Variedades",
        logo: "imagem lojas parceiras/kelly variedades.jpg",
        followers: "4,1K",
        growth: "+98% engajamento",
        instagramUrl: "https://www.instagram.com/kellyvariedades50/",
        description: "Variedades | Acessórios"
    }
];

// Carregar particles.js
document.addEventListener('DOMContentLoaded', () => {
    // Carrega o widget de WhatsApp
    loadExternalWidget();

    // Detectar se é dispositivo mobile
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    // Configuração do Particles.js otimizada para mobile
    if (typeof particlesJS === 'function' || window.particlesJS) {
        particlesJS('particles-js', {
        particles: {
            number: {
                value: isMobile ? 40 : 80,
                density: {
                    enable: true,
                    value_area: isMobile ? 400 : 800
                }
            },
            color: {
                value: '#e60023'
            },
            shape: {
                type: 'circle'
            },
            opacity: {
                value: 0.5,
                random: true
            },
            size: {
                value: 3,
                random: true
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#e60023',
                opacity: 0.2,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'none',
                random: true,
                straight: false,
                out_mode: 'out',
                bounce: false
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'grab'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            }
        },
        retina_detect: true
            });
        } else {
            // se a lib de partículas não estiver disponível, escondemos o container para evitar espaço vazio
            const p = document.getElementById('particles-js');
            if (p) p.style.display = 'none';
        }

    // Animação dos números
    const animateValue = (element, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value + '%';
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };

    // Inicia a animação quando os elementos entrarem na viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = document.querySelectorAll('.stat-number');
                statNumbers.forEach(number => {
                    const value = parseInt(number.getAttribute('data-value'));
                    animateValue(number, 0, value, 2000);
                });
                observer.disconnect();
            }
        });
    });

    observer.observe(document.querySelector('.hero-stats'));
    
    // 1. Funcionalidade do Menu Hambúrguer
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const mainNav = document.getElementById('main-nav');
    const header = document.querySelector('header');

    if (hamburgerMenu && mainNav) {
        hamburgerMenu.addEventListener('click', () => {
            hamburgerMenu.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });

        // Fecha o menu ao clicar em um link
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburgerMenu.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });

        // Fecha o menu ao scrollar
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            // Toggle header visibility
            if (currentScroll > lastScroll && currentScroll > 100) {
                header.classList.add('header-hidden');
            } else {
                header.classList.remove('header-hidden');
            }
            
            // Close menu on scroll
            if (Math.abs(currentScroll - lastScroll) > 60) {
                hamburgerMenu.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
            
            lastScroll = currentScroll;
        });
    }

    // 2. Funcionalidade do Carrossel de Parceiros
    const carousel = document.querySelector('.partners-carousel');
    
    if (carousel) {
        // Limpa o carrossel
        carousel.innerHTML = '';
        
        // Cria os elementos dos parceiros
        partners.forEach((partner, index) => {
            const partnerItem = document.createElement('div');
            partnerItem.className = 'partner-item';
            if (index === 1) partnerItem.classList.add('featured'); // BL.advogadas como destaque
            
            partnerItem.innerHTML = `
                <div class="partner-header">
                    <img src="${partner.logo}" alt="${partner.name}" class="partner-logo circle-image">
                    <span class="growth-badge ${index === 1 ? 'premium' : ''}">${partner.growth}</span>
                </div>
                <div class="partner-content">
                    <h3 class="verified-name">
                        ${partner.name}
                        <img src="imagem lojas parceiras/Design sem nome (2).png" alt="Verificado" class="verified-icon">
                    </h3>
                    <div class="partner-stats">
                        <span class="stat">${partner.followers} Seguidores</span>
                    </div>
                    <p class="partner-description">${partner.description}</p>
                    <a href="${partner.instagramUrl}" target="_blank" class="btn-partner-link ${index === 1 ? 'featured' : ''}">
                        <span class="btn-text">Ver ${index === 1 ? 'Transformação' : 'Resultados'}</span>
                        <span class="btn-icon">→</span>
                    </a>
                </div>
            `;
            
            carousel.appendChild(partnerItem);
        });
        
        // Adiciona os clones para o carrossel infinito
        const itemsToClone = Array.from(carousel.children);
        const cloneCount = 3;
        
        // Clona os últimos itens e coloca no início
        for (let i = 0; i < cloneCount; i++) {
            const clone = itemsToClone[itemsToClone.length - 1 - i].cloneNode(true);
            clone.classList.add('clone');
            carousel.prepend(clone);
        }
        
        // Clona os primeiros itens e coloca no final
        for (let i = 0; i < cloneCount; i++) {
            const clone = itemsToClone[i].cloneNode(true);
            clone.classList.add('clone');
            carousel.appendChild(clone);
        }
        
        let currentIndex = cloneCount;
        const allItems = Array.from(carousel.children);
        
        const getItemWidth = () => {
            const firstItem = allItems[0];
            return firstItem ? firstItem.offsetWidth + 30 : 0;
        };
        
        const updateCarousel = (smooth = true) => {
            const itemWidth = getItemWidth();
            
            carousel.style.transition = smooth ? 'transform 0.5s ease' : 'none';
            carousel.style.transform = `translateX(${-currentIndex * itemWidth}px)`;
            
            if (!smooth) {
                void carousel.offsetWidth;
                carousel.style.transition = 'transform 0.5s ease';
            }
        };
        
        const moveToNext = () => {
            currentIndex++;
            updateCarousel(true);
            
            if (currentIndex >= allItems.length - cloneCount) {
                setTimeout(() => {
                    currentIndex = cloneCount;
                    updateCarousel(false);
                }, 500);
            }
        };
        
        // Inicializa o carrossel
        updateCarousel(false);
        
        // Auto-scroll
        let autoScrollInterval = setInterval(moveToNext, 900);
        
        carousel.addEventListener('mouseenter', () => {
            clearInterval(autoScrollInterval);
        });
        
        carousel.addEventListener('mouseleave', () => {
            autoScrollInterval = setInterval(moveToNext, 900);
        });
        
        // Ajuste de resize
        window.addEventListener('resize', () => {
            currentIndex = cloneCount;
            updateCarousel(false);
        });
    }

    // 3. Mostrar preço antigo e percentual de desconto nos pacotes (se data-original-price estiver presente)
    const formatBRL = (value) => {
        return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    };

    document.querySelectorAll('.package-card').forEach(card => {
        const originalAttr = card.getAttribute('data-original-price');
        if (!originalAttr) return; // nada a fazer

        // tenta extrair o preço atual do elemento .price dentro do cartão
        const priceEl = card.querySelector('.price');
        if (!priceEl) return;

        // extrai número do texto exibido (ex: "R$ 499,90/mês")
        const rawCurrent = priceEl.textContent || '';
        const numCurrent = parseFloat(rawCurrent.replace(/[R$\s\/mês\.]/g, '').replace(',', '.'));
        const numOriginal = parseFloat(String(originalAttr).replace(',', '.'));

        if (isNaN(numOriginal) || isNaN(numCurrent)) return;
        if (numOriginal <= numCurrent) return; // sem desconto

        const discount = Math.round(((numOriginal - numCurrent) / numOriginal) * 100);

        // criar elementos: preço antigo e selo
        const priceOld = document.createElement('span');
        priceOld.className = 'price-old';
        priceOld.textContent = formatBRL(numOriginal);

        const discountBadge = document.createElement('span');
        discountBadge.className = 'discount-badge';
        discountBadge.setAttribute('aria-hidden', 'true');
        discountBadge.textContent = `-${discount}%`;

        // inserir antes do .price
        priceEl.parentNode.insertBefore(priceOld, priceEl);
        priceEl.parentNode.insertBefore(discountBadge, priceEl.nextSibling);
    });

    // 4. Background 3D shapes for hero (entering/exiting) - spawn dynamically
    function spawnBgShapes(targetSelector, layerId) {
        try {
            const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (isMobile || prefersReduced) return;
            const target = document.querySelector(targetSelector);
            if (!target) return;
            let layer = layerId ? document.getElementById(layerId) : null;
            if (!layer) {
                layer = document.createElement('div');
                layer.className = 'bg-3d-layer';
                target.appendChild(layer);
            }
            // Parallax by mouse (smooth via raf)
            let targetX = 0, targetY = 0, curX = 0, curY = 0;
            const rect = () => target.getBoundingClientRect();
            const onMove = (e) => {
                const r = rect();
                const cx = r.left + r.width/2;
                const cy = r.top + r.height/2;
                targetX = (e.clientX - cx) * 0.02;
                targetY = (e.clientY - cy) * 0.02;
            };
            let rafId;
            const tick = () => {
                curX += (targetX - curX) * 0.12;
                curY += (targetY - curY) * 0.12;
                layer.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
                rafId = requestAnimationFrame(tick);
            };
            target.addEventListener('mousemove', onMove);
            tick();
            const shapeTypes = ['','circle','triangle','ring'];
            const createShape = () => {
                const s = document.createElement('div');
                s.className = 'bg-3d-shape';
                const sizeClass = ['small','medium','large'][Math.floor(Math.random()*3)];
                s.classList.add(sizeClass);
                const type = shapeTypes[Math.floor(Math.random()*shapeTypes.length)];
                if (type) s.classList.add(type);
                if (Math.random() > 0.7) s.classList.add('trail');
                const startX = (Math.random()*120 - 10) + 'vw';
                const z = (Math.random()*800 - 400) + 'px';
                const scale = (Math.random()*0.9)+0.6;
                const duration = (Math.random()*12)+8;
                s.style.setProperty('--x', startX);
                s.style.setProperty('--z', z);
                s.style.setProperty('--s', scale);
                s.style.setProperty('--d', duration + 's');
                s.style.setProperty('--r', ((Math.random()*6)+6) + 's');
                s.style.left = (Math.random()*120 - 10) + '%';
                s.style.top = (Math.random()*120 - 10) + '%';
                if (!s.classList.contains('ring') && !s.classList.contains('triangle')) {
                    const h = Math.floor(345 + Math.random()*30);
                    s.style.background = `linear-gradient(135deg, hsla(${h},80%,55%,0.12), hsla(${(h+120)%360},70%,55%,0.10))`;
                }
                layer.appendChild(s);
                const removeNode = () => { if(s.parentNode) s.parentNode.removeChild(s); };
                s.addEventListener('animationend', removeNode, { once: true });
                setTimeout(removeNode, (duration + 6) * 1000);
            };
            for (let i=0;i<8;i++) setTimeout(createShape, i * 420 + Math.random()*600);
            const spawnInterval = setInterval(() => {
                createShape();
            }, 900 + Math.random()*600);
            window.addEventListener('beforeunload', () => {
                clearInterval(spawnInterval);
                cancelAnimationFrame(rafId);
            });
        } catch (e) {
            console.warn('bg shapes init failed', e);
        }
    }
    // Hero section 3D shapes
    spawnBgShapes('.hero-section');
    // Partners section 3D shapes
    spawnBgShapes('.tech-3d-bg', 'partners-3d-bg');
});