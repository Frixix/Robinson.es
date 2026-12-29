// =============================
// MENU RESPONSIVE
// =============================
let menuVisible = false;

function mostrarOcultarMenu() {
    const nav = document.getElementById("nav");
    if (!nav) return;

    menuVisible = !menuVisible;
    nav.classList.toggle("responsive", menuVisible);
    document.querySelector(".nav-responsive")?.setAttribute("aria-expanded", String(menuVisible));
}

function seleccionar() {
    const nav = document.getElementById("nav");
    if (!nav) return;

    nav.classList.remove("responsive");
    menuVisible = false;
    document.querySelector(".nav-responsive")?.setAttribute("aria-expanded", "false");
}

document.addEventListener("keydown", (e) => { if (e.key === "Escape") seleccionar(); });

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
// SCROLL HEADER & SECCIÓN ACTIVA
// =============================

const headerEl = document.querySelector('.contenedor-header');
const seccionesConId = Array.from(document.querySelectorAll('section[id]'));
const navSectionLinks = Array.from(document.querySelectorAll('nav ul li a[href^="#"]'));

function actualizarScrollUI() {
    const recorrido = document.documentElement.scrollHeight - window.innerHeight;
    headerEl?.style.setProperty('--avance', recorrido > 0 ? (window.scrollY / recorrido).toFixed(4) : 0);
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
    '.avances',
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

// =============================
// COPIAR CORREO
// =============================

document.querySelectorAll('[data-copiar]').forEach(boton => {
    boton.addEventListener('click', async () => {
        const antes = boton.textContent;
        try {
            await navigator.clipboard.writeText(boton.dataset.copiar);
            boton.textContent = 'Copiado';
        } catch {
            boton.textContent = 'No se pudo copiar';
        }
        setTimeout(() => { boton.textContent = antes; }, 1800);
    });
});
