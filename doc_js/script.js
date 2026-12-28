// =============================
// MENU RESPONSIVE
// =============================
let menuVisible = false;

function mostrarOcultarMenu() {
    const nav = document.getElementById("nav");
    if (!nav) return;

    menuVisible = !menuVisible;
    nav.classList.toggle("responsive", menuVisible);
}

function seleccionar() {
    const nav = document.getElementById("nav");
    if (!nav) return;

    nav.classList.remove("responsive");
    menuVisible = false;
}

// =============================
// PESTAÑAS CONTEXTUALES EDUCOKREA
// =============================

document.querySelectorAll('.educokrea-extra').forEach(bloque => {
    const tabs = bloque.querySelectorAll('.educokrea-tab');
    const panels = bloque.querySelectorAll('.educokrea-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-panel');
            tabs.forEach(t => {
                const active = t === tab;
                t.classList.toggle('activo', active);
                t.setAttribute('aria-selected', String(active));
            });
            panels.forEach(panel => {
                panel.classList.toggle('activo', panel.getAttribute('data-panel') === target);
            });
        });
    });
});

// =============================
// MENU RESPONSIVE (EVENTOS)
// =============================

const navResponsive = document.getElementById('nav-responsive');
const nav = document.getElementById('nav');

if (navResponsive && nav) {
    navResponsive.addEventListener('click', () => {
        menuVisible = !menuVisible;
        nav.classList.toggle('responsive', menuVisible);
    });
}

// Cerrar menú al hacer click
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (nav && nav.classList.contains('responsive')) {
            nav.classList.remove('responsive');
            menuVisible = false;
        }
    });
});

// =============================
// FILTROS DE PROYECTOS
// =============================

const filtroBtns = document.querySelectorAll('.filtro-btn');
const proyectosCards = document.querySelectorAll('.card-proyecto');
const noProyectos = document.getElementById('no-proyectos');
const gridProyectos = document.getElementById('grid-proyectos');
const contadorProyectos = document.getElementById('contador-proyectos');

function filtrarProyectos(categoria) {
    let visibles = 0;

    proyectosCards.forEach(card => {
        const categorias = (card.getAttribute('data-categoria') || '').split(/\s+/);

        if (categoria === 'todos' || categorias.includes(categoria)) {
            card.style.display = 'flex';
            card.style.transitionDelay = '0ms';
            card.classList.add('is-visible');
            visibles++;
        } else {
            card.style.display = 'none';
        }
    });

    if (contadorProyectos) {
        const total = proyectosCards.length;
        contadorProyectos.textContent = categoria === 'todos'
            ? `Mostrando ${visibles} proyectos (+ EducoKrea destacado)`
            : `Mostrando ${visibles} de ${total} proyectos`;
    }

    if (noProyectos) {
        if (visibles === 0) {
            noProyectos.style.display = 'block';
            if (gridProyectos) gridProyectos.style.minHeight = '300px';
        } else {
            noProyectos.style.display = 'none';
            if (gridProyectos) gridProyectos.style.minHeight = 'auto';
        }
    }
}

filtroBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filtroBtns.forEach(b => b.classList.remove('activo'));
        btn.classList.add('activo');

        const filtro = btn.getAttribute('data-filter');
        filtrarProyectos(filtro);
    });
});

// =============================
// SCROLL HEADER & SECCIÓN ACTIVA
// =============================

const headerEl = document.querySelector('.contenedor-header');
const seccionesConId = Array.from(document.querySelectorAll('section[id]'));
const navSectionLinks = Array.from(document.querySelectorAll('nav ul li a[href^="#"]'));

function actualizarScrollUI() {
    if (headerEl) {
        headerEl.classList.toggle('is-scrolled', window.scrollY > 40);
    }

    if (seccionesConId.length > 0 && navSectionLinks.length > 0) {
        const scrollPos = window.scrollY + 140;
        let actualId = seccionesConId[0].id;

        seccionesConId.forEach(sec => {
            if (sec.offsetTop <= scrollPos) {
                actualId = sec.id;
            }
        });

        navSectionLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${actualId}`);
        });
    }
}

window.addEventListener('scroll', actualizarScrollUI, { passive: true });
actualizarScrollUI();

// =============================
// ANIMACIONES SUTILES AL HACER SCROLL
// =============================

const revealSelectores = [
    '.sobremi h2',
    '.sobremi .col',
    '.skills h2',
    '.skills .skill-card',
    '.curriculum h2',
    '.curriculum .curriculum-highlight',
    '.curriculum .item',
    '.portfolio h2',
    '.proyecto-destacado',
    '.contacto h2',
    '.contacto .col'
];

const revealEls = document.querySelectorAll(revealSelectores.join(', '));
revealEls.forEach((el, idx) => {
    el.classList.add('reveal');
    const delay = (idx % 3) * 55;
    if (delay > 0) el.style.transitionDelay = `${delay}ms`;
});

const cardEls = document.querySelectorAll('.card-proyecto');
cardEls.forEach((card, idx) => {
    const delay = (idx % 3) * 60;
    if (delay > 0) card.style.transitionDelay = `${delay}ms`;
});

const todosAnimables = [...revealEls, ...cardEls];
const prefiereMenosMovimiento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function revelarElemento(target) {
    if (target.classList.contains('is-visible')) return;
    target.classList.add('is-visible');
    setTimeout(() => {
        target.style.transitionDelay = '0ms';
    }, 650);
}

function revelarEnOPorEncimaDelViewport() {
    const limite = window.innerHeight * 0.98;
    todosAnimables.forEach(el => {
        if (!el.classList.contains('is-visible')) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= limite) {
                revelarElemento(el);
            }
        }
    });
}

if ('IntersectionObserver' in window && !prefiereMenosMovimiento) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                revelarElemento(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.01, rootMargin: '0px 0px -10px 0px' });

    todosAnimables.forEach(el => observer.observe(el));
    window.addEventListener('scroll', revelarEnOPorEncimaDelViewport, { passive: true });
    window.addEventListener('resize', revelarEnOPorEncimaDelViewport, { passive: true });
    revelarEnOPorEncimaDelViewport();
} else {
    todosAnimables.forEach(el => el.classList.add('is-visible'));
}