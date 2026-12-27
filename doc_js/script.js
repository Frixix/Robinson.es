// =============================
// MENU RESPONSIVE
// =============================
const BASE = window.location.hostname === "frixix.github.io"
    ? "/Robinson.es/"
    : "/";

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
// DATOS DE PROYECTOS
// =============================

const proyectosData = {
    educokrea: {
        modalId: "modal-educokrea",
        imagenes: [
            `${BASE}img/proyectos/EducoKrea/inicio.jpg`,
            `${BASE}img/proyectos/EducoKrea/modulos.jpg`
        ],
        descripciones: [
            "Portal oficial de EducoKrea v2.1 — Plataforma SaaS Multi-Tenant para colegios privados en Colombia.",
            "Módulos operativos en producción: Recursos de aula, Observador Ley 1620 e Inclusión PIAR (Decreto 1421)."
        ]
    },

    ruvikairu: {
        modalId: "modal-ruvikairu",
        imagenes: [
            `${BASE}img/proyectos/RuviKairu/captura_vivo.png`,
            `${BASE}img/proyectos/RuviKairu/portada.png`
        ],
        descripciones: [
            "Interfaz real en vivo de Ruvi-Kairu (acceso para familias, colegio y monitoras).",
            "Resumen arquitectónico de Ruvi-Kairu: Flutter, React + Vite y Supabase con 18 tablas y 60 políticas RLS."
        ]
    },

    evalix: {
        modalId: "modal-evalix",
        imagenes: [
            `${BASE}img/proyectos/Evalix/captura_vivo.png`,
            `${BASE}img/proyectos/Evalix/portada.png`
        ],
        descripciones: [
            "Interfaz real en vivo de Evalix: tabla de notas, actividades, estudiantes e importación CSV.",
            "Resumen técnico de Evalix construido con React 19, Vite y Supabase."
        ]
    },

    football: {
        modalId: "modal-football",
        imagenes: [
            `${BASE}img/proyectos/FootballProbabilistico/portada.png`
        ],
        descripciones: [
            "Football Probabilístico PRO — Motor estadístico Poisson/Dixon-Coles en Python con interfaz interactiva en React 19."
        ]
    },

    almavida: {
        modalId: "modal-almavida",
        imagenes: [
            `${BASE}img/proyectos/AlmaVida/portada.png`
        ],
        descripciones: [
            "IPS Alma Vida — Sistema de gestión de pacientes en PHP nativo bajo patrón MVC, MySQL (PDO) y AJAX."
        ]
    },

    taskquest: {
        modalId: "modal-taskquest",
        imagenes: [
            `${BASE}img/proyectos/TaskQuest/portada.png`
        ],
        descripciones: [
            "TaskQuest — Aplicación web gamificada en React 19 que convierte tareas diarias en misiones RPG con XP y logros."
        ]
    },

    inventario: {
        modalId: "modal-inventario",
        imagenes: [
            `${BASE}img/proyectos/Inventario_2.0/inventario_inicio.jpg`,
            `${BASE}img/proyectos/Inventario_2.0/registro_producto.jpg`,
            `${BASE}img/proyectos/Inventario_2.0/entrada_inventario.jpg`,
            `${BASE}img/proyectos/Inventario_2.0/salida_inventario.jpg`,
            `${BASE}img/proyectos/Inventario_2.0/historial_salidas.jpg`
        ],
        descripciones: [
            "Pantalla principal del sistema de inventario.",
            "Formulario de registro de nuevos productos.",
            "Gestión y registro de entradas de inventario.",
            "Control de salidas de inventario.",
            "Historial completo de operaciones."
        ]
    },

    notestack: {
        modalId: "modal-notestack",
        imagenes: [
            `${BASE}img/proyectos/Notestack/pantalla_principal.jpg`,
            `${BASE}img/proyectos/Notestack/cuaderno.jpg`,
            `${BASE}img/proyectos/Notestack/notas.jpg`,
            `${BASE}img/proyectos/Notestack/cuerpo_cuaderno.jpg`
        ],
        descripciones: [
            "Pantalla principal de NoteStack.",
            "Organización de cuadernos.",
            "Búsqueda de notas.",
            "Edición de contenido."
        ]
    },

    solven: {
        modalId: "modal-solven",
        imagenes: [
            `${BASE}img/proyectos/Solven/solven.jpg`,
            `${BASE}img/proyectos/Solven/pantalla-principal.jpg`,
            `${BASE}img/proyectos/Solven/area-de-transaccion.jpg`,
            `${BASE}img/proyectos/Solven/filtro-categoria.jpg`,
            `${BASE}img/proyectos/Solven/historial-transacciones.jpg`
        ],
        descripciones: [
            "Vista general de Solven.",
            "Resumen de ingresos y gastos.",
            "Gestión de transacciones.",
            "Filtros por categoría.",
            "Historial detallado de transacciones."
        ]
    },

    blackblade: {
        modalId: "modal-blackblade",
        imagenes: [
            `${BASE}img/proyectos/blackblade/inicio.jpg`,
            `${BASE}img/proyectos/blackblade/servicios.jpg`,
            `${BASE}img/proyectos/blackblade/agendar-cita.jpg`,
            `${BASE}img/proyectos/blackblade/galeria.jpg`,
            `${BASE}img/proyectos/blackblade/ubicacion.jpg`,
            `${BASE}img/proyectos/blackblade/footer.jpg`
        ],
        descripciones: [
            "Pantalla principal del sitio BlackBlade con presentación visual y llamado a la acción.",
            "Sección de servicios donde se detallan los cortes y tratamientos disponibles.",
            "Formulario para agendar citas de manera rápida y sencilla.",
            "Galería de trabajos realizados que muestra resultados y estilos.",
            "Sección de ubicación con mapa y datos del local.",
            "Pie de página con información adicional, redes sociales y contacto."
        ]
    },

    "rullet-2026": {
        modalId: "modal-rullet-2026",
        imagenes: [
            `${BASE}img/proyectos/5_rullet-2026/Inicio_rulleta.jpg`
        ],
        descripciones: [
            "Interfaz principal de Predictor de Ruleta 2026 con estadísticas, historial y análisis de patrones."
        ]
    },

    factura: {
        modalId: "modal-factura",
        imagenes: [
            `${BASE}img/proyectos/Factura/captura_vivo.png`,
            `${BASE}img/proyectos/Factura/portada.png`
        ],
        descripciones: [
            "Interfaz real en vivo de Factura Online: datos del emisor, cliente, modo oscuro y generación de PDF.",
            "Resumen de funcionalidades: IVA 19%, formato COP y persistencia en LocalStorage."
        ]
    },

    masterwash: {
        modalId: "modal-masterwash",
        imagenes: [
            `${BASE}img/proyectos/MasterWash/portada.png`
        ],
        descripciones: [
            "Master-Wash — Sitio web para centro de lavado de autos y motos con modo oscuro/claro, galería horizontal y reservas."
        ]
    },

    telegramdev: {
        modalId: "modal-telegramdev",
        imagenes: [
            `${BASE}img/proyectos/TelegramDev/portada.png`
        ],
        descripciones: [
            "Telegram Dev Agent — Flujo de desarrollo y despliegue asistido por IA controlado desde Telegram sin PC."
        ]
    }

};

// =============================
// ESTADO GLOBAL 
// =============================

const estado = {
    proyectoActual: null,
    indiceImagen: 0
};

// =============================
// HELPERS
// =============================

const getProyecto = (nombre) => proyectosData[nombre] ?? null;
const getElemento = (id) => document.getElementById(id);

// =============================
// MODALES
// =============================

function abrirModal(nombreProyecto) {
    const proyecto = getProyecto(nombreProyecto);
    if (!proyecto) return;

    cerrarTodosLosModales();

    estado.proyectoActual = nombreProyecto;

    const modal = getElemento(proyecto.modalId);
    if (modal) {
        modal.style.display = "flex";
        modal.classList.add("modal-open");
    }
}

function cerrarModal(nombreProyecto) {
    const proyecto = getProyecto(nombreProyecto);
    if (!proyecto) return;

    const modal = getElemento(proyecto.modalId);
    if (modal) {
        modal.style.display = "none";
        modal.classList.remove("modal-open");
    }
}

function cerrarTodosLosModales() {
    Object.values(proyectosData).forEach(({ modalId }) => {
        const modal = getElemento(modalId);
        if (modal) {
            modal.style.display = "none";
            modal.classList.remove("modal-open");
        }
    });
}

// =============================
// GALERÍA
// =============================

function abrirGaleria(nombreProyecto) {
    const proyecto = getProyecto(nombreProyecto);
    if (!proyecto) return;

    estado.proyectoActual = nombreProyecto;
    estado.indiceImagen = 0;

    const modal = getElemento("modal-galeria");
    if (modal) {
        modal.style.display = "flex";
        modal.classList.add("modal-open");
    }

    actualizarGaleria(false);
}

function cerrarGaleria() {
    const modal = getElemento("modal-galeria");
    if (modal) {
        modal.style.display = "none";
        modal.classList.remove("modal-open");
    }
}

function abrirDescripcion() {
    cerrarGaleria();

    if (!estado.proyectoActual) return;

    abrirModal(estado.proyectoActual);
}

function actualizarGaleria(conTransicion = true) {
    const proyecto = getProyecto(estado.proyectoActual);
    if (!proyecto) return;

    const imagen = getElemento("imagen-galeria");
    const descripcion = getElemento("descripcion-imagen");

    if (!imagen || !descripcion) return;

    const total = proyecto.imagenes.length;
    const texto = proyecto.descripciones[estado.indiceImagen] || "";
    const siguienteSrc = proyecto.imagenes[estado.indiceImagen];
    const siguienteTexto = total > 1
        ? `${texto} (${estado.indiceImagen + 1}/${total})`
        : texto;

    if (!conTransicion) {
        imagen.classList.remove("is-switching");
        imagen.src = siguienteSrc;
        descripcion.textContent = siguienteTexto;
        return;
    }

    imagen.classList.add("is-switching");
    setTimeout(() => {
        imagen.src = siguienteSrc;
        descripcion.textContent = siguienteTexto;
        imagen.classList.remove("is-switching");
    }, 110);
}

function cambiarImagen(direccion) {
    const proyecto = getProyecto(estado.proyectoActual);
    if (!proyecto) return;

    const total = proyecto.imagenes.length;
    if (total <= 1) return;

    estado.indiceImagen =
        (estado.indiceImagen + direccion + total) % total;

    actualizarGaleria(true);
}

const imagenSiguiente = () => cambiarImagen(1);
const imagenAnterior = () => cambiarImagen(-1);

// =============================
// EVENTOS GLOBALES
// =============================

// Teclado: ESC para cerrar, flechas para navegar en galería
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        cerrarGaleria();
        cerrarTodosLosModales();
        return;
    }

    const modalGaleria = getElemento("modal-galeria");
    if (modalGaleria && modalGaleria.style.display === "flex") {
        if (e.key === "ArrowRight") imagenSiguiente();
        if (e.key === "ArrowLeft") imagenAnterior();
    }
});

// Click fuera del modal
window.addEventListener("click", (e) => {
    document.querySelectorAll(".modal").forEach(modal => {
        if (e.target === modal) {
            modal.style.display = "none";
            modal.classList.remove("modal-open");
        }
    });
});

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