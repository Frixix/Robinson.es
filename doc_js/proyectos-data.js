// =============================
// CATÁLOGO UNIFICADO DE PROYECTOS
// Usado por proyecto.html?id=<slug>
// =============================

window.PROYECTOS_CATALOGO = {
    educokrea: {
        id: "educokrea",
        titulo: "EducoKrea",
        subtitulo: "Plataforma web de gestión educativa para colegios privados en Colombia",
        badge: "En producción",
        privado: true,
        fecha: "Oct. 2026 – Actualidad",
        resumen:
            "Plataforma web multi-colegio que hoy opera en producción en el Gimnasio Martín Galeano (Bogotá). Está pensada para desplegarse por institución —desde un entorno demo abierto hasta sedes independientes y su módulo de rutas escolares— reuniendo 15 módulos operativos: gestión documental, planeación, observador (Ley 1620), inclusión PIAR (Decreto 1421), bóveda 2FA y escala SIEE.",
        tecnologias: [
            { nombre: "React 19", clase: "tech-react", icono: "fa-brands fa-react" },
            { nombre: "Vite", clase: "tech-css", icono: "fa-solid fa-bolt" },
            { nombre: "Tailwind CSS", clase: "tech-tailwind", icono: "fa-solid fa-wind" },
            { nombre: "Supabase (PostgreSQL RLS)", clase: "tech-supabase", icono: "fa-solid fa-database" }
        ],
        caracteristicas: [
            "15 módulos en uso real: gestión documental, recursos de aula, observador estudiantil (Ley 1620), inclusión PIAR (Decreto 1421), bóveda con doble factor y escala SIEE.",
            "Arquitectura multi-tenant con roles para rectoría, administración y docentes protegida con seguridad a nivel de fila (RLS) en PostgreSQL.",
            "Portal institucional construido en React 19, Vite, Tailwind CSS y React Router con diseño responsive.",
            "171 pruebas automáticas que revisan actas, notas, permisos y documentos.",
            "Mantenimiento directo y mejoras continuas junto al equipo administrativo y docente del colegio."
        ],
        enlaces: [
            { label: "Web oficial", url: "https://www.educokrea.com/", icono: "fa-solid fa-globe", tipo: "principal" },
            { label: "Ver los 15 módulos", url: "https://www.educokrea.com/modulos", icono: "fa-solid fa-table-cells-large", tipo: "secundario" },
            { label: "Colegio en producción", url: "https://gimnasiomartingaleano.educokrea.com/", icono: "fa-solid fa-school", tipo: "secundario" }
        ],
        imagenes: [
            {
                src: "img/proyectos/EducoKrea/inicio.jpg",
                descripcion: "Portal principal de EducoKrea para colegios privados en Colombia."
            },
            {
                src: "img/proyectos/EducoKrea/modulos.jpg",
                descripcion: "Módulos en producción: recursos de aula, observador Ley 1620 e inclusión PIAR (Decreto 1421)."
            }
        ],
        implementaciones: [
            {
                etiqueta: "Producción",
                estiloTag: "",
                icono: "fa-solid fa-school",
                titulo: "Gimnasio Martín Galeano",
                dominio: "gimnasiomartingaleano.educokrea.com",
                descripcion: "Instancia institucional activa operando en su espacio aislado para rectoría, docentes y administración.",
                url: "https://gimnasiomartingaleano.educokrea.com/",
                cta: "Visitar colegio"
            },
            {
                etiqueta: "Demo",
                estiloTag: "tag-blue",
                icono: "fa-solid fa-play",
                titulo: "Entorno Demo",
                dominio: "demo.educokrea.com",
                descripcion: "Colegio de prueba, sin información real. Se entra con clave: escríbeme y te la comparto.",
                url: "https://demo.educokrea.com/",
                cta: "Abrir demo"
            },
            {
                etiqueta: "Web",
                estiloTag: "",
                icono: "fa-solid fa-globe",
                titulo: "Portal Institucional",
                dominio: "educokrea.com",
                descripcion: "Sitio informativo en React 19 y Vite donde se presentan los módulos, la escala SIEE y la arquitectura.",
                url: "https://www.educokrea.com/",
                cta: "Ir al portal"
            },
            {
                etiqueta: "Rutas",
                estiloTag: "tag-blue",
                icono: "fa-solid fa-bus",
                titulo: "Ruvi-Kairu (Rutas Escolares)",
                dominio: "ruta.educokrea.com",
                descripcion: "Aplicación de seguimiento en vivo de rutas escolares conectada al proyecto y lista para cada sede.",
                url: "https://ruvikairu.vercel.app",
                cta: "Ver Ruvi-Kairu"
            }
        ],
        conceptoBD: {
            capas: [
                {
                    icono: "fa-solid fa-building-shield",
                    titulo: "1. Aislamiento por colegio",
                    descripcion: "Cada institución trabaja bajo su propio tenant_id sobre la misma base, evitando cualquier mezcla de información."
                },
                {
                    icono: "fa-solid fa-user-lock",
                    titulo: "2. Reglas por fila (PostgreSQL RLS)",
                    descripcion: "Los permisos de rectoría, administración, docentes y acudientes se validan directo en PostgreSQL en cada consulta."
                },
                {
                    icono: "fa-solid fa-shield-halved",
                    titulo: "3. Trazabilidad documental",
                    descripcion: "Historial ordenado de radicaciones, actuaciones y verificación adicional para documentos sensibles."
                }
            ],
            dominios: [
                { titulo: "Colegios y perfiles", detalle: "Roles, sesiones y alcance por sede." },
                { titulo: "Académico y SIEE", detalle: "Grados, áreas, ponderaciones y escala MEN." },
                { titulo: "Convivencia y PIAR", detalle: "Observador (Ley 1620) y ajustes razonables (Dec. 1421)." },
                { titulo: "Documental", detalle: "Planeaciones, circulares, acuses y bóveda." },
                { titulo: "Rutas escolares", detalle: "Integración con seguimiento en vivo y avisos." }
            ],
            notaPrivacidad:
                "Repositorio privado: solo se muestra el concepto general de la base de datos y los enlaces públicos, sin tablas internas ni información de la institución."
        }
    },

    ruvikairu: {
        id: "ruvikairu",
        titulo: "Ruvi-Kairu",
        subtitulo: "Seguimiento en vivo de rutas escolares con mapa tipo app de movilidad y GPS real",
        badge: "En vivo · Web & Móvil",
        fecha: "Dic. 2026",
        resumen:
            "Aplicación de monitoreo de rutas escolares pensada primero para celular, con dos perfiles integrados: Ruvi para familias (mapa a pantalla completa con trazado real por calles, tiempo estimado de llegada, progreso parada por parada y placa del vehículo) y Kairu para monitoras/conductores (GPS real del dispositivo, escáner de carnet QR con cámara, check-in en un toque y reporte de novedades), además del panel del colegio sobre PostgreSQL con 18 tablas y 60 reglas RLS.",
        tecnologias: [
            { nombre: "React + Vite", clase: "tech-react", icono: "fa-brands fa-react" },
            { nombre: "TypeScript", clase: "tech-typescript", icono: "fa-solid fa-code" },
            { nombre: "Flutter", clase: "tech-flutter", icono: "fa-solid fa-mobile-screen" },
            { nombre: "Supabase RLS", clase: "tech-supabase", icono: "fa-solid fa-database" }
        ],
        caracteristicas: [
            "Vista Familia estilo app de movilidad: mapa a pantalla completa en modo claro/nocturno, trazado real por calles (OSRM), panel inferior deslizable, ETA en vivo y ficha del conductor.",
            "Modo Conductor / Monitora (Kairu): transmisión de GPS real del celular (Geolocation), escáner QR con cámara trasera, registro de subida/bajada en un toque y reporte de novedades.",
            "Panel Colegio pensado para celular y escritorio con barra de navegación móvil, tablas adaptadas a tarjetas, carnets QR y seguimiento de rutas activas.",
            "Base de datos PostgreSQL en Supabase con 18 tablas y 60 políticas RLS, más app Flutter y despliegue continuo en Vercel."
        ],
        enlaces: [
            { label: "Abrir app en vivo", url: "https://ruvikairu.vercel.app", icono: "fa-solid fa-eye", tipo: "principal" },
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/Ruvi-Kairu", icono: "fa-brands fa-github", tipo: "secundario" }
        ],
        imagenes: [
            {
                src: "img/proyectos/RuviKairu/captura_vivo.jpg",
                descripcion: "Vista Familia de Ruvi-Kairu: mapa a pantalla completa, trazado por calles, tiempo estimado, paradas y datos del vehículo."
            },
            {
                src: "img/proyectos/RuviKairu/kairu_conductor.jpg",
                descripcion: "Modo Conductor/Monitora (Kairu): mapa nocturno con GPS real activo, check-in de estudiantes, escáner QR y reporte de novedades."
            }
        ],
        arquitecturaTitulo: "Estructura de capas",
        arquitecturaCodigo:
`apps/web/            → Web React + TypeScript (Familia, Kairu GPS real y Colegio)
apps/movil/          → App móvil Flutter (Android / iOS)
packages/ruvi_core/  → Perfiles, utilidades y acceso compartido a Supabase
supabase/migrations/ → 18 tablas + 60 políticas RLS (PostgreSQL 16)
.github/workflows/   → Compilación automática de APK y despliegue web`
    },

    evalix: {
        id: "evalix",
        titulo: "Evalix",
        subtitulo: "Aplicación web para registro y gestión de notas académicas",
        badge: "En vivo · React 19 + Supabase",
        fecha: "May. 2026",
        resumen:
            "Aplicación web para llevar el control de estudiantes, actividades y calificaciones de forma rápida. Calcula promedios automáticamente, permite importar listas en CSV y está organizada por componentes, custom hooks y servicios.",
        tecnologias: [
            { nombre: "React 19", clase: "tech-react", icono: "fa-brands fa-react" },
            { nombre: "Vite", clase: "tech-css", icono: "fa-solid fa-bolt" },
            { nombre: "JavaScript", clase: "tech-javascript", icono: "fa-brands fa-js" },
            { nombre: "Supabase (PostgreSQL)", clase: "tech-supabase", icono: "fa-solid fa-database" }
        ],
        caracteristicas: [
            "Gestión de estudiantes, actividades académicas, fechas y registro ágil de calificaciones.",
            "Cálculo automático de promedios, estados y soporte para importación CSV.",
            "Estructura modular con componentes reutilizables, hooks y servicios.",
            "Integración con Supabase y despliegue público en Vercel."
        ],
        enlaces: [
            { label: "Abrir app en vivo", url: "https://evalix-iota.vercel.app/", icono: "fa-solid fa-eye", tipo: "principal" },
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/Evalix", icono: "fa-brands fa-github", tipo: "secundario" }
        ],
        imagenes: [
            {
                src: "img/proyectos/Evalix/captura_vivo.png",
                descripcion: "Interfaz en vivo de Evalix: tabla de notas, actividades, estudiantes e importación CSV."
            }
        ]
    },

    football: {
        id: "football",
        titulo: "Football Probabilístico PRO",
        subtitulo: "Modelo estadístico de fútbol (Poisson y Dixon-Coles) en Python con interfaz en React",
        badge: "Python + React",
        fecha: "Oct. 2026",
        resumen:
            "Herramienta de análisis estadístico para partidos de fútbol. Combina modelos de Poisson con corrección de Dixon-Coles calibrados con resultados históricos, pruebas automatizadas con Pytest y una interfaz en React para revisar probabilidades y marcadores.",
        tecnologias: [
            { nombre: "Python 3.12", clase: "tech-python", icono: "fa-brands fa-python" },
            { nombre: "React 19", clase: "tech-react", icono: "fa-brands fa-react" },
            { nombre: "Vite", clase: "tech-css", icono: "fa-solid fa-bolt" },
            { nombre: "Pytest", clase: "tech-tkinter", icono: "fa-solid fa-vial" }
        ],
        caracteristicas: [
            "Motor de cálculo basado en distribución de Poisson con corrección bivariada de Dixon-Coles.",
            "Cálculo de fuerzas ofensivas/defensivas y backtesting sobre históricos de partidos.",
            "Pruebas unitarias con Pytest para validar el modelo y el manejo de datos.",
            "Interfaz web en React 19 + Vite para consultar ligas y simular resultados."
        ],
        enlaces: [
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/football-probabilistico", icono: "fa-brands fa-github", tipo: "principal" }
        ],
        imagenes: [
            {
                src: "img/proyectos/FootballProbabilistico/interfaz.jpg",
                descripcion: "Interfaz real en React, con equipos inventados y probabilidades calculadas por el modelo."
            }
        ],
        arquitecturaTitulo: "Arquitectura del sistema",
        arquitecturaCodigo:
`src/data/gestor_estadisticas.py → Extracción, caché y fuerzas ofensivas/defensivas
src/models/poisson.py           → Motor Poisson + corrección bivariada Dixon-Coles
tests/                          → Pruebas unitarias con Pytest
bodega.py + main.py             → Pipeline de datos y servidor API
frontend/ (React 19 + Vite)     → Cartelera de ligas y simulador`
    },

    factura: {
        id: "factura",
        titulo: "Facturación Electrónica",
        subtitulo: "Generador web de facturas descargables en PDF para negocios pequeños",
        badge: "En vivo · JavaScript",
        fecha: "Feb. 2026",
        resumen:
            "Aplicación web pensada para negocios y emprendedores que necesitan generar facturas limpias en PDF directo desde el navegador. Guarda datos del emisor (NIT y régimen), clientes frecuentes, calcula IVA del 19% en pesos colombianos y soporta modo oscuro.",
        tecnologias: [
            { nombre: "HTML5", clase: "tech-html", icono: "fa-brands fa-html5" },
            { nombre: "CSS3", clase: "tech-css", icono: "fa-brands fa-css3-alt" },
            { nombre: "JavaScript ES6", clase: "tech-javascript", icono: "fa-brands fa-js" },
            { nombre: "jsPDF", clase: "tech-sqlite", icono: "fa-solid fa-file-pdf" }
        ],
        caracteristicas: [
            "Descarga inmediata de facturas en PDF con jsPDF sin depender de servidores.",
            "Guardado local del emisor (NIT, dirección, régimen) y base de clientes en LocalStorage.",
            "Cálculo automático de IVA (19%), formato en pesos colombianos (COP) y medios de pago (Nequi, Daviplata, transferencia, efectivo).",
            "Modo oscuro integrado y diseño responsive."
        ],
        enlaces: [
            { label: "Usar app en vivo", url: "https://frixix.github.io/Factura/", icono: "fa-solid fa-eye", tipo: "principal" },
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/Factura", icono: "fa-brands fa-github", tipo: "secundario" }
        ],
        imagenes: [
            {
                src: "img/proyectos/Factura/captura_vivo.png",
                descripcion: "Interfaz en vivo de Factura Online con datos de emisor, cliente, pago y modo oscuro."
            }
        ]
    },

    solven: {
        id: "solven",
        titulo: "Solven",
        subtitulo: "Aplicación web de finanzas personales con sincronización en la nube",
        badge: "En vivo · Finanzas",
        fecha: "Jun. 2026",
        resumen:
            "Aplicación web personal para controlar ingresos, gastos, balance histórico, categorías y metas mensuales en pesos colombianos (COP), con sincronización en la nube usando Supabase.",
        tecnologias: [
            { nombre: "HTML5", clase: "tech-html", icono: "fa-brands fa-html5" },
            { nombre: "CSS3", clase: "tech-css", icono: "fa-brands fa-css3-alt" },
            { nombre: "JavaScript", clase: "tech-javascript", icono: "fa-brands fa-js" },
            { nombre: "Supabase", clase: "tech-supabase", icono: "fa-solid fa-database" }
        ],
        caracteristicas: [
            "Registro, edición y eliminación de ingresos y gastos con categorías dinámicas.",
            "Sincronización de datos en la nube con Supabase.",
            "Formato de moneda en pesos colombianos (COP) con formateo en vivo mientras se escribe.",
            "Resumen mensual, balance histórico, comparación contra el mes anterior y meta financiera mensual con barra de progreso.",
            "Filtros por tipo, categoría y búsqueda rápida por descripción."
        ],
        enlaces: [
            { label: "Abrir app en vivo", url: "https://frixix.github.io/Solven/", icono: "fa-solid fa-eye", tipo: "principal" },
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/Solven", icono: "fa-brands fa-github", tipo: "secundario" }
        ],
        imagenes: [
            { src: "img/proyectos/Solven/solven.jpg", descripcion: "Vista general de Solven." },
            { src: "img/proyectos/Solven/pantalla-principal.jpg", descripcion: "Resumen de ingresos, gastos y balance." },
            { src: "img/proyectos/Solven/area-de-transaccion.jpg", descripcion: "Registro y gestión de transacciones en COP." },
            { src: "img/proyectos/Solven/filtro-categoria.jpg", descripcion: "Filtros por categoría y tipo de movimiento." },
            { src: "img/proyectos/Solven/historial-transacciones.jpg", descripcion: "Historial detallado de transacciones." }
        ]
    },

    almavida: {
        id: "almavida",
        titulo: "IPS Alma Vida",
        subtitulo: "Módulo web de gestión de pacientes en PHP nativo bajo patrón MVC y MySQL",
        badge: "PHP MVC + MySQL",
        fecha: "Sep. 2026",
        resumen:
            "Sistema web para el registro, consulta, edición y eliminación de pacientes desarrollado para la gestión de citas de exámenes laborales en la IPS Alma Vida, implementado en PHP puro sin frameworks para dominar el patrón MVC y las consultas seguras con PDO.",
        tecnologias: [
            { nombre: "PHP (MVC)", clase: "tech-php", icono: "fa-brands fa-php" },
            { nombre: "MySQL (PDO)", clase: "tech-sqlite", icono: "fa-solid fa-database" },
            { nombre: "JavaScript (AJAX)", clase: "tech-javascript", icono: "fa-brands fa-js" },
            { nombre: "HTML5 & CSS3", clase: "tech-html", icono: "fa-brands fa-html5" }
        ],
        caracteristicas: [
            "Arquitectura MVC en PHP nativo con Front Controller único (index.php) y vistas compartidas.",
            "Conexión segura a MySQL con PDO y sentencias preparadas contra inyección SQL.",
            "Módulo completo de autenticación de usuarios y CRUD de pacientes.",
            "Validaciones dinámicas en cliente y peticiones asíncronas con Fetch API."
        ],
        enlaces: [
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/Alma-Vida", icono: "fa-brands fa-github", tipo: "principal" }
        ],
        imagenes: [],
        arquitecturaTitulo: "Estructura MVC",
        arquitecturaCodigo:
`config/database.php     → Conexión PDO a MySQL
models/                 → Paciente.php (CRUD SQL) y Usuario.php (Auth)
controllers/            → PacienteController.php y AuthController.php
views/                  → layout/, auth/login.php y pacientes/
assets/js/validaciones  → Validación cliente + AJAX Fetch
index.php               → Front Controller (enrutador único)`
    },

    taskquest: {
        id: "taskquest",
        titulo: "TaskQuest",
        subtitulo: "Gestor de tareas estilo RPG con niveles y experiencia en React 19",
        badge: "React 19",
        fecha: "Abr. 2026",
        resumen:
            "Aplicación web que convierte las tareas diarias en misiones. Cada tarea tiene dificultad, suma puntos de experiencia (XP) para subir de nivel y desbloquea logros guardando el progreso en LocalStorage.",
        tecnologias: [
            { nombre: "React 19", clase: "tech-react", icono: "fa-brands fa-react" },
            { nombre: "Vite", clase: "tech-css", icono: "fa-solid fa-bolt" },
            { nombre: "JavaScript", clase: "tech-javascript", icono: "fa-brands fa-js" },
            { nombre: "LocalStorage", clase: "tech-sqlite", icono: "fa-solid fa-hard-drive" }
        ],
        caracteristicas: [
            "Creación, edición y eliminación de tareas con dificultad y recompensas de experiencia.",
            "Sistema de niveles progresivos, sonido al subir de nivel y logros desbloqueables.",
            "Penalizaciones al cancelar tareas para fomentar disciplina diaria.",
            "Estilos construidos con variables CSS y persistencia directa en LocalStorage."
        ],
        enlaces: [
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/TaskQuest", icono: "fa-brands fa-github", tipo: "principal" }
        ],
        imagenes: []
    },

    masterwash: {
        id: "masterwash",
        titulo: "Master-Wash",
        subtitulo: "Sitio web con doble tema (Autos / Motos) para centro de lavado",
        badge: "Frontend · HTML/CSS/JS",
        fecha: "Abr. 2026",
        resumen:
            "Sitio web para un centro de lavado especializado en autos y motos. Permite cambiar dinámicamente entre tema oscuro (autos) y claro (motos), incluye galería horizontal, contadores y formulario de reservas sin usar frameworks.",
        tecnologias: [
            { nombre: "HTML5", clase: "tech-html", icono: "fa-brands fa-html5" },
            { nombre: "CSS3", clase: "tech-css", icono: "fa-brands fa-css3-alt" },
            { nombre: "JavaScript Puro", clase: "tech-javascript", icono: "fa-brands fa-js" }
        ],
        caracteristicas: [
            "Cambio de tema visual entre modo oscuro (autos) y modo claro (motos).",
            "Cursor personalizado, galería horizontal con desplazamiento suave y estadísticas animadas.",
            "Formulario de reservas construido con HTML, CSS y JavaScript puro."
        ],
        enlaces: [
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/Master-Wash", icono: "fa-brands fa-github", tipo: "principal" }
        ],
        imagenes: [
            {
                src: "img/proyectos/MasterWash/captura_vivo.jpg",
                descripcion: "Captura real de la portada de Master-Wash en modo oscuro para autos."
            }
        ]
    },

    telegramdev: {
        id: "telegramdev",
        titulo: "Telegram Dev Agent",
        subtitulo: "Arquitectura de desarrollo y despliegue asistido por IA controlado desde Telegram",
        badge: "Automatización · Flujo Móvil",
        fecha: "May. 2026",
        resumen:
            "Proyecto de experimentación enfocado en automatizar tareas de programación, edición y despliegue de proyectos web enviando comandos directamente desde Telegram, permitiendo avanzar en código desde el celular sin depender de un PC.",
        tecnologias: [
            { nombre: "JavaScript", clase: "tech-javascript", icono: "fa-brands fa-js" },
            { nombre: "Telegram Bot", clase: "tech-css", icono: "fa-brands fa-telegram" },
            { nombre: "GitHub Flow", clase: "tech-git", icono: "fa-brands fa-github" }
        ],
        caracteristicas: [
            "Diseño de flujo conversacional para operar repositorios y despliegues desde mensajería móvil.",
            "Integración conceptual entre Telegram, agentes de IA y flujo de publicación en GitHub.",
            "Documentación de arquitectura y prototipo inicial en repositorio público."
        ],
        enlaces: [
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/telegram-dev", icono: "fa-brands fa-github", tipo: "principal" }
        ],
        imagenes: [],
        arquitecturaTitulo: "Flujo del sistema",
        arquitecturaCodigo:
`Telegram (Celular)
   ↓
Bot / Agente IA
   ↓
Repositorio GitHub
   ↓
Despliegue Web Automático`
    },

    inventario: {
        id: "inventario",
        titulo: "Sistema de Inventario 2.0",
        subtitulo: "Aplicación de escritorio en Python, Tkinter y SQLite para control de stock y movimientos",
        badge: "Escritorio · Python + SQLite",
        fecha: "Mar. 2026",
        resumen:
            "Sistema completo de gestión de inventario desarrollado con Python, interfaz gráfica en Tkinter y base de datos relacional SQLite. Pensado para llevar control real de productos, stock mínimo, entradas, salidas, historial y reportes exportables a Excel.",
        tecnologias: [
            { nombre: "Python", clase: "tech-python", icono: "fa-brands fa-python" },
            { nombre: "Tkinter", clase: "tech-tkinter", icono: "fa-regular fa-window-maximize" },
            { nombre: "SQLite", clase: "tech-sqlite", icono: "fa-solid fa-database" }
        ],
        caracteristicas: [
            "CRUD completo de productos con código, precio de venta, stock actual y alertas de stock mínimo.",
            "Registro detallado de movimientos de entrada y salida asociados a clientes y fechas.",
            "Búsqueda avanzada, historial de operaciones y exportación de reportes a Excel."
        ],
        enlaces: [
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/Inventario-2.0", icono: "fa-brands fa-github", tipo: "principal" }
        ],
        imagenes: [
            { src: "img/proyectos/Inventario_2.0/inventario_inicio.jpg", descripcion: "Pantalla principal del sistema de inventario." },
            { src: "img/proyectos/Inventario_2.0/registro_producto.jpg", descripcion: "Formulario de registro de nuevos productos." },
            { src: "img/proyectos/Inventario_2.0/entrada_inventario.jpg", descripcion: "Gestión y registro de entradas de inventario." },
            { src: "img/proyectos/Inventario_2.0/salida_inventario.jpg", descripcion: "Control de salidas de inventario." },
            { src: "img/proyectos/Inventario_2.0/historial_salidas.jpg", descripcion: "Historial completo de operaciones." }
        ],
        arquitecturaTitulo: "Modelo de base de datos (SQLite)",
        arquitecturaCodigo:
`PRODUCTOS
---------
id (PK)
codigo
nombre
precio_venta
stock_actual
stock_minimo

MOVIMIENTOS
-----------
producto_id (FK)
cliente_id (FK)
tipo_movimiento
cantidad
fecha`
    },

    notestack: {
        id: "notestack",
        titulo: "NoteStack",
        subtitulo: "Aplicación web SPA modular para organizar cuadernos y notas en el navegador",
        badge: "En vivo · SPA JavaScript",
        fecha: "Abr. 2026",
        resumen:
            "Aplicación web tipo Single Page Application construida con HTML, CSS y JavaScript puro que permite crear cuadernos, editar notas, buscar al instante y guardar cambios automáticamente en LocalStorage siguiendo una arquitectura modular por capas.",
        tecnologias: [
            { nombre: "HTML5", clase: "tech-html", icono: "fa-brands fa-html5" },
            { nombre: "CSS3", clase: "tech-css", icono: "fa-brands fa-css3-alt" },
            { nombre: "JavaScript", clase: "tech-javascript", icono: "fa-brands fa-js" }
        ],
        caracteristicas: [
            "Creación, organización y edición fluida de cuadernos y notas.",
            "Búsqueda rápida y guardado automático en LocalStorage sin recargar la página.",
            "Arquitectura modular limpia (UI → Controller → Services → Storage) y diseño 100% responsive."
        ],
        enlaces: [
            { label: "Abrir app en vivo", url: "https://frixix.github.io/NoteStack/", icono: "fa-solid fa-eye", tipo: "principal" },
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/NoteStack", icono: "fa-brands fa-github", tipo: "secundario" }
        ],
        imagenes: [
            { src: "img/proyectos/Notestack/pantalla_principal.jpg", descripcion: "Pantalla principal de NoteStack." },
            { src: "img/proyectos/Notestack/cuaderno.jpg", descripcion: "Organización de cuadernos." },
            { src: "img/proyectos/Notestack/notas.jpg", descripcion: "Listado y búsqueda rápida de notas." },
            { src: "img/proyectos/Notestack/cuerpo_cuaderno.jpg", descripcion: "Edición de contenido dentro de una nota." }
        ],
        arquitecturaTitulo: "Arquitectura modular",
        arquitecturaCodigo:
`UI (Renderizado y eventos)
 │
 ├── Controller (Coordinación de flujo)
 │
 ├── Services (Reglas de negocio)
 │
 └── Storage (Persistencia en LocalStorage)`
    },

    blackblade: {
        id: "blackblade",
        titulo: "BlackBlade Barbería",
        subtitulo: "Landing page comercial para barberías con agendamiento directo por WhatsApp",
        badge: "En vivo · Landing Comercial",
        fecha: "Mar. 2026",
        resumen:
            "Sitio web moderno enfocado en potenciar la presencia digital de barberías locales. Presenta catálogo de servicios con precios, galería de cortes, selección de barberos, mapa integrado y agendamiento de citas con mensajes prellenados por WhatsApp.",
        tecnologias: [
            { nombre: "HTML5", clase: "tech-html", icono: "fa-brands fa-html5" },
            { nombre: "CSS3", clase: "tech-css", icono: "fa-brands fa-css3-alt" },
            { nombre: "JavaScript", clase: "tech-javascript", icono: "fa-brands fa-js" }
        ],
        caracteristicas: [
            "Sistema de agendamiento directo por WhatsApp con datos personalizados.",
            "Catálogo de servicios, selección de barberos especializados y galería de estilos.",
            "Integración con Google Maps y diseño responsive reutilizable para negocios locales."
        ],
        enlaces: [
            { label: "Ver sitio en vivo", url: "https://frixix.github.io/BlackBlade/", icono: "fa-solid fa-eye", tipo: "principal" },
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/BlackBlade", icono: "fa-brands fa-github", tipo: "secundario" }
        ],
        imagenes: [
            { src: "img/proyectos/blackblade/inicio.jpg", descripcion: "Pantalla principal de BlackBlade con llamado a la acción." },
            { src: "img/proyectos/blackblade/servicios.jpg", descripcion: "Catálogo de cortes y tratamientos disponibles." },
            { src: "img/proyectos/blackblade/agendar-cita.jpg", descripcion: "Formulario para agendar citas vía WhatsApp." },
            { src: "img/proyectos/blackblade/galeria.jpg", descripcion: "Galería de trabajos realizados y estilos." },
            { src: "img/proyectos/blackblade/ubicacion.jpg", descripcion: "Ubicación integrada con mapa y datos del local." },
            { src: "img/proyectos/blackblade/footer.jpg", descripcion: "Pie de página con redes sociales y contacto." }
        ]
    },

    "rullet-2026": {
        id: "rullet-2026",
        titulo: "Laboratorio de Ruleta",
        subtitulo: "Análisis estadístico para saber si una ruleta física está desviada",
        badge: "En vivo · JavaScript",
        fecha: "Abr. 2026 – Actualidad",
        resumen:
            "Aplicación web que estudia la ruleta con estadística. Busca ruedas inclinadas o con zonas cargadas, separa la ventaja real de la suerte y compara cada patrón contra el azar. Trae un radar que analiza 16 ruletas en vivo con cerca de 800.000 tiradas públicas. Es un proyecto de análisis: por defecto recomienda no apostar.",
        tecnologias: [
            { nombre: "JavaScript (ES Modules)", clase: "tech-javascript", icono: "fa-brands fa-js" },
            { nombre: "HTML5", clase: "tech-html", icono: "fa-brands fa-html5" },
            { nombre: "CSS3", clase: "tech-css", icono: "fa-brands fa-css3-alt" },
            { nombre: "API REST", clase: "tech-supabase", icono: "fa-solid fa-plug" }
        ],
        caracteristicas: [
            "Detección de cilindros inclinados y zonas cargadas, calibrada con miles de ruletas simuladas.",
            "Radar que lee una API pública, ordena las ruletas de más rara a más normal y vigila una zona con datos nuevos.",
            "Buscador de patrones que separa los datos de búsqueda de los de examen, para no confundir suerte con ventaja.",
            "Registro de tiradas de un toque, importación y exportación CSV, y copias de respaldo en JSON.",
            "Funciona en el navegador, sin servidor propio y con dos temas visuales."
        ],
        enlaces: [
            { label: "Abrir app en vivo", url: "https://frixix.github.io/Rullet-2026/", icono: "fa-solid fa-eye", tipo: "principal" },
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/Rullet-2026", icono: "fa-brands fa-github", tipo: "secundario" }
        ],
        imagenes: [
            { src: "img/proyectos/Rullet2026/inicio.jpg", descripcion: "Portada con 1.749 tiradas reales de 2021 y la recomendación según las pruebas." },
            { src: "img/proyectos/Rullet2026/radar.jpg", descripcion: "Radar de ruletas en vivo con datos públicos de LiveCasinoData.com (CC BY 4.0)." },
            { src: "img/proyectos/Rullet2026/modo_sueno.jpg", descripcion: "Simulador de crecimiento o pérdida según el porcentaje de acierto." }
        ]
    },

    sircd: {
        id: "sircd",
        titulo: "SIRCD",
        subtitulo: "Reserva de canchas deportivas en web, celular y escritorio",
        badge: "Trabajo en equipo · CUN",
        fecha: "Nov. – Dic. 2026",
        resumen:
            "Sistema de reserva de canchas deportivas para la clase de Arquitectura de Software, hecho entre cuatro personas. Son tres aplicaciones que comparten una sola base de datos en Supabase: web en PHP, móvil en Kotlin y escritorio en Python. Yo desarrollé la aplicación de escritorio y los scripts de la base en Supabase.",
        tecnologias: [
            { nombre: "Python", clase: "tech-python", icono: "fa-brands fa-python" },
            { nombre: "CustomTkinter", clase: "tech-tkinter", icono: "fa-regular fa-window-maximize" },
            { nombre: "PostgreSQL (Supabase)", clase: "tech-supabase", icono: "fa-solid fa-database" }
        ],
        caracteristicas: [
            "Aplicación de escritorio con ingreso, escenarios, reservas, tarifas y reportes, entregada como ejecutable de Windows.",
            "Reintentos de conexión y modo local cuando no hay base de datos.",
            "Bloqueo de horas pasadas al reservar.",
            "Una sola base de datos para las tres aplicaciones, con diagramas de contexto, contenedores, capas y despliegue."
        ],
        enlaces: [
            { label: "Abrir la web del equipo", url: "https://sircd-canchas.vercel.app", icono: "fa-solid fa-eye", tipo: "principal" },
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/Entregable_Arquitectura_De_Software", icono: "fa-brands fa-github", tipo: "secundario" }
        ],
        imagenes: [
            { src: "img/proyectos/SIRCD/escritorio.jpg", descripcion: "Escenarios deportivos en la aplicación de escritorio, con datos de demostración." },
            { src: "img/proyectos/SIRCD/ingreso.jpg", descripcion: "Ingreso para usuarios institucionales y externos." }
        ]
    }
};

// Orden general. EducoKrea va aparte, como proyecto principal.
window.PROYECTOS_ORDEN = [
    "educokrea", "ruvikairu", "rullet-2026", "sircd", "football", "solven", "evalix", "almavida",
    "notestack", "factura", "inventario", "blackblade", "taskquest", "masterwash", "telegramdev"
];

// Los que llevan tarjeta grande en la portada. Los datos salen de cada repositorio.
window.PROYECTOS_FOCO = {
    ruvikairu: {
        problema: "Las familias no saben dónde va la ruta del colegio ni cuándo llega.",
        datos: ["18 tablas y 60 reglas de acceso", "Web y app móvil en Flutter", "Demo abierta, sin registro"]
    },
    "rullet-2026": {
        problema: "Saber si una ruleta está desviada de verdad o si solo es suerte.",
        datos: ["16 ruletas en vivo analizadas", "Unas 800.000 tiradas públicas", "Calibrado con simulaciones"]
    },
    sircd: {
        problema: "Reservar una cancha desde la web, el celular o el computador, sin cruces.",
        datos: ["3 apps, una sola base de datos", "Equipo de 4 personas", "Yo hice la app de escritorio"]
    },
    football: {
        problema: "Estimar un partido con un modelo que se pueda revisar, no con corazonadas.",
        datos: ["Poisson con ajuste Dixon-Coles", "22 pruebas en Python", "Mide sus propios aciertos"]
    }
};

// =============================
// ESTADO Y AVANCES
// Para actualizar un proyecto, agrega su avance aquí (fecha AAAA-MM-DD).
// Aparece solo en la portada, en Últimos avances y en su página.
// estado: "produccion" | "vivo" | "desarrollo" | "codigo"
// =============================
window.PROYECTOS_AVANCE = {
    educokrea: {
        estado: "produccion",
        avances: [
            { fecha: "2026-12-30", texto: "Al exportar el archivo del Decreto 1075 ya no se repiten documentos." },
            { fecha: "2026-12-29", texto: "Botones más fáciles de tocar en el celular." },
            { fecha: "2026-12-26", texto: "Los documentos salen en formato APA y se leen completos en el celular." },
            { fecha: "2026-12-26", texto: "La agenda del colegio se puede ver en Google Calendar." }
        ]
    },
    ruvikairu: {
        estado: "vivo",
        corto: "Rutas escolares en vivo para el celular: mapa para la familia y modo conductor con GPS real y lector QR.",
        avances: [
            { fecha: "2026-12-28", texto: "Modo conductor con GPS real, lector QR y registro en un toque." },
            { fecha: "2026-12-28", texto: "Vista de la familia con mapa completo y trazado por calles." },
            { fecha: "2026-12-11", texto: "Panel del colegio para armar el piloto." }
        ]
    },
    "rullet-2026": {
        estado: "vivo",
        corto: "Estadística para saber si una ruleta física está desviada, con un radar que analiza 16 ruletas en vivo.",
        avances: [
            { fecha: "2026-12-28", texto: "Registro de tiradas de un solo toque, con opción de deshacer." },
            { fecha: "2026-12-27", texto: "Radar que analiza 16 ruletas en vivo con datos públicos." },
            { fecha: "2026-12-27", texto: "Detección de ruedas inclinadas, calibrada con simulaciones." }
        ]
    },
    sircd: {
        estado: "vivo",
        corto: "Reserva de canchas en web, celular y escritorio, hecha en equipo. Yo desarrollo la app de escritorio.",
        avances: [
            { fecha: "2026-12-29", texto: "Web y API publicadas; las tres apps usan la misma base en Supabase." },
            { fecha: "2026-12-14", texto: "Interfaz gráfica de la app de escritorio y conexión con la base de datos." }
        ]
    },
    football: {
        estado: "codigo",
        corto: "Probabilidades de partidos con modelos Poisson y Dixon-Coles, pruebas en Pytest e interfaz en React.",
        avances: [
            { fecha: "2026-10-15", texto: "Búsqueda global de equipos y soporte para varios grupos." },
            { fecha: "2026-10-13", texto: "Botón para actualizar partidos jugados y medir los aciertos." }
        ]
    },
    evalix: {
        estado: "vivo",
        corto: "Registro de estudiantes, actividades y notas, con promedios automáticos e importación desde CSV.",
        avances: [{ fecha: "2026-05-08", texto: "Sincronización de las notas con Supabase." }]
    },
    solven: {
        estado: "vivo",
        corto: "Finanzas personales en pesos colombianos: ingresos, gastos, metas del mes y sincronización en la nube.",
        avances: [
            { fecha: "2026-05-30", texto: "Ingreso con cuenta de Google." },
            { fecha: "2026-05-28", texto: "Formato de pesos colombianos mientras se escribe." }
        ]
    },
    almavida: {
        estado: "codigo",
        corto: "Gestión de pacientes para una IPS en PHP con patrón MVC, MySQL y consultas preparadas.",
        avances: [{ fecha: "2026-09-13", texto: "Primera versión publicada." }]
    },
    factura: {
        estado: "vivo",
        corto: "Facturas en PDF desde el navegador, con IVA del 19 %, datos del cliente y pagos en COP.",
        avances: [{ fecha: "2026-01-25", texto: "Fecha automática y datos para facturación electrónica." }]
    },
    notestack: {
        estado: "vivo",
        corto: "Cuadernos y notas con búsqueda y guardado automático, en JavaScript puro y por capas.",
        avances: [{ fecha: "2026-04-10", texto: "El panel de notas se puede ocultar o mostrar." }]
    },
    taskquest: {
        estado: "codigo",
        corto: "Tus tareas como misiones de un RPG: ganas experiencia, subes de nivel y desbloqueas logros.",
        avances: [{ fecha: "2026-04-21", texto: "Logros y sonido al subir de nivel." }]
    },
    blackblade: {
        estado: "vivo",
        corto: "Sitio para barberías con servicios, galería, mapa y citas por WhatsApp.",
        avances: [{ fecha: "2026-03-31", texto: "Versión 1 terminada." }]
    },
    inventario: {
        estado: "codigo",
        corto: "Inventario de escritorio en Python y SQLite: entradas, salidas, historial y reportes en Excel.",
        avances: [{ fecha: "2026-03-03", texto: "Nueva interfaz gráfica y corrección del arranque." }]
    },
    masterwash: {
        estado: "codigo",
        corto: "Sitio para un lavadero de autos y motos, con un tema visual para cada uno.",
        avances: [{ fecha: "2026-04-02", texto: "Primera versión del sitio." }]
    },
    telegramdev: {
        estado: "codigo",
        corto: "Prototipo para manejar repositorios y despliegues desde Telegram, con el celular.",
        avances: [{ fecha: "2026-05-21", texto: "Se definió el trabajo de cada agente." }]
    }
};
