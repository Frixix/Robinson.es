// =============================
// CATÁLOGO UNIFICADO DE PROYECTOS
// Usado por proyecto.html?id=<slug>
// =============================

window.PROYECTOS_CATALOGO = {
    educokrea: {
        id: "educokrea",
        titulo: "EducoKrea · v2.1",
        subtitulo: "Ecosistema Integral de Gestión Educativa SaaS Multi-Tenant para colegios privados en Colombia",
        badge: "En producción · SaaS Multi-Tenant",
        privado: true,
        fecha: "Oct. 2026 – Actualidad",
        resumen:
            "Plataforma web SaaS multi-tenant en producción activa en el Gimnasio Martín Galeano (Bogotá). Diseñada para implementarse en distintos entornos —desde un demo interactivo hasta instancias aisladas por colegio y extensiones de rutas escolares— centraliza gestión documental, planeación académica, observador estudiantil (Ley 1620), inclusión PIAR (Decreto 1421), bóveda 2FA y escala SIEE del MEN.",
        metricas: [
            { valor: "15 módulos", etiqueta: "Operativos en producción" },
            { valor: "PostgreSQL RLS", etiqueta: "Aislamiento Multi-Tenant" },
            { valor: "Multi-despliegue", etiqueta: "Demo · Colegios · Rutas" }
        ],
        tecnologias: [
            { nombre: "React 19", clase: "tech-react", icono: "fa-brands fa-react" },
            { nombre: "Vite", clase: "tech-css", icono: "fa-solid fa-bolt" },
            { nombre: "Tailwind CSS", clase: "tech-tailwind", icono: "fa-solid fa-wind" },
            { nombre: "Supabase (PostgreSQL RLS)", clase: "tech-supabase", icono: "fa-solid fa-database" }
        ],
        caracteristicas: [
            "Desarrollo de 15 módulos operativos: gestión documental, recursos de aula, observador estudiantil (Ley 1620), inclusión PIAR (Decreto 1421), bóveda con doble factor y escala SIEE del MEN.",
            "Arquitectura multi-tenant con roles para rectoría, administración y docentes protegida con políticas de seguridad a nivel de fila (RLS) en PostgreSQL/Supabase.",
            "Migración del portal institucional a React 19, Vite, Tailwind CSS y React Router con diseño responsive optimizado.",
            "Soporte técnico continuo y evolución iterativa directa junto al equipo del colegio."
        ],
        enlaces: [
            { label: "Web oficial", url: "https://www.educokrea.com/", icono: "fa-solid fa-globe", tipo: "principal" },
            { label: "Probar demo", url: "https://demo.educokrea.com/", icono: "fa-solid fa-play", tipo: "secundario" },
            { label: "Colegio en producción", url: "https://gimnasiomartingaleano.educokrea.com/", icono: "fa-solid fa-school", tipo: "secundario" }
        ],
        imagenes: [
            {
                src: "img/proyectos/EducoKrea/inicio.jpg",
                descripcion: "Portal oficial de EducoKrea v2.1 — Plataforma SaaS Multi-Tenant para colegios privados en Colombia."
            },
            {
                src: "img/proyectos/EducoKrea/modulos.jpg",
                descripcion: "Módulos operativos en producción: Recursos de aula, Observador Ley 1620 e Inclusión PIAR (Decreto 1421)."
            }
        ],
        implementaciones: [
            {
                etiqueta: "Producción",
                estiloTag: "",
                icono: "fa-solid fa-school",
                titulo: "Gimnasio Martín Galeano",
                dominio: "gimnasiomartingaleano.educokrea.com",
                descripcion: "Instancia institucional activa operando sobre su propio espacio aislado (tenant) para rectoría, docentes y administración.",
                url: "https://gimnasiomartingaleano.educokrea.com/",
                cta: "Visitar colegio"
            },
            {
                etiqueta: "Sandbox",
                estiloTag: "tag-blue",
                icono: "fa-solid fa-play",
                titulo: "Entorno Demo Interactivo",
                dominio: "demo.educokrea.com",
                descripcion: "Implementación pública con datos simulados para explorar los 15 módulos y probar flujos directivos sin tocar producción.",
                url: "https://demo.educokrea.com/",
                cta: "Abrir demo"
            },
            {
                etiqueta: "Web Oficial",
                estiloTag: "",
                icono: "fa-solid fa-globe",
                titulo: "Portal Institucional",
                dominio: "educokrea.com",
                descripcion: "Sitio corporativo en React 19 + Vite + Tailwind que presenta arquitectura, módulos, escala SIEE y hoja de ruta.",
                url: "https://www.educokrea.com/",
                cta: "Ir al portal"
            },
            {
                etiqueta: "Ecosistema",
                estiloTag: "tag-blue",
                icono: "fa-solid fa-bus",
                titulo: "Rutas Escolares (Ruvi-Kairu)",
                dominio: "ruta.educokrea.com",
                descripcion: "Módulo complementario de monitoreo de rutas en tiempo real conectado al ecosistema y listo para nuevas sedes bajo <colegio>.educokrea.com.",
                url: "https://ruvikairu.vercel.app",
                cta: "Ver Ruvi-Kairu"
            }
        ],
        conceptoBD: {
            capas: [
                {
                    icono: "fa-solid fa-building-shield",
                    titulo: "1. Aislamiento Multi-Tenant",
                    descripcion: "Cada institución opera bajo un identificador lógico independiente (tenant_id), permitiendo múltiples colegios sobre la misma infraestructura sin mezcla de datos."
                },
                {
                    icono: "fa-solid fa-user-lock",
                    titulo: "2. Seguridad por Fila (PostgreSQL RLS)",
                    descripcion: "Los permisos (Rectoría, Administración, Docentes y Acudientes) se validan directamente en el motor de base de datos en cada consulta, blindando el acceso más allá del frontend."
                },
                {
                    icono: "fa-solid fa-shield-halved",
                    titulo: "3. Custodia & Trazabilidad",
                    descripcion: "Registro ordenado de radicaciones, historial de actuaciones institucionales y verificación adicional para documentos sensibles."
                }
            ],
            dominios: [
                { titulo: "Tenants & Perfiles", detalle: "Colegios, roles, sesiones y alcance de permisos." },
                { titulo: "Académico & SIEE", detalle: "Grados, áreas, ponderaciones y escala valorativa MEN." },
                { titulo: "Convivencia & PIAR", detalle: "Observador (Ley 1620) y ajustes razonables (Dec. 1421)." },
                { titulo: "Gestión Documental", detalle: "Planeaciones, circulares, acuses y bóveda institucional." },
                { titulo: "Extensión Logística", detalle: "Integración modular con rutas escolares y avisos." }
            ],
            notaPrivacidad:
                "Repositorio privado: se presenta únicamente la arquitectura conceptual y los despliegues públicos, sin exponer tablas internas, credenciales ni datos de la institución."
        }
    },

    ruvikairu: {
        id: "ruvikairu",
        titulo: "Ruvi-Kairu",
        subtitulo: "Plataforma de monitoreo de rutas escolares en tiempo real (Ecosistema EducoKrea)",
        badge: "En vivo · Full Stack & Móvil",
        fecha: "Dic. 2026",
        resumen:
            "Sistema de seguimiento y seguridad para rutas escolares integrado al ecosistema EducoKrea. Construido en tres capas (app móvil en Flutter, panel web en React para colegios/familias y núcleo compartido) sobre una base de datos PostgreSQL en Supabase con estricto control de acceso por fila.",
        metricas: [
            { valor: "18 tablas", etiqueta: "Esquema PostgreSQL 16" },
            { valor: "60 reglas", etiqueta: "Políticas de seguridad RLS" },
            { valor: "3 capas", etiqueta: "Móvil · Web · Core compartido" }
        ],
        tecnologias: [
            { nombre: "Flutter", clase: "tech-flutter", icono: "fa-solid fa-mobile-screen" },
            { nombre: "React + Vite", clase: "tech-react", icono: "fa-brands fa-react" },
            { nombre: "TypeScript", clase: "tech-typescript", icono: "fa-solid fa-code" },
            { nombre: "Supabase RLS", clase: "tech-supabase", icono: "fa-solid fa-database" }
        ],
        caracteristicas: [
            "App móvil en Flutter (Android/iOS) y panel web en React + Vite conectado directo a Supabase.",
            "Base de datos PostgreSQL con 18 tablas y 60 políticas de seguridad por fila (RLS) probadas para aislar familias, monitoras y colegios.",
            "Seguimiento en tiempo real (Realtime), notificaciones push con Firebase Cloud Messaging y cálculo de llegada con Google Routes API.",
            "Compilación automatizada de APK y despliegue web mediante GitHub Actions."
        ],
        enlaces: [
            { label: "Abrir app en vivo", url: "https://ruvikairu.vercel.app", icono: "fa-solid fa-eye", tipo: "principal" },
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/Ruvi-Kairu", icono: "fa-brands fa-github", tipo: "secundario" }
        ],
        imagenes: [
            {
                src: "img/proyectos/RuviKairu/captura_vivo.png",
                descripcion: "Interfaz real en vivo de Ruvi-Kairu con acceso demo para familia, colegio y monitora."
            },
            {
                src: "img/proyectos/RuviKairu/portada.png",
                descripcion: "Resumen arquitectónico de Ruvi-Kairu: Flutter, React + Vite y Supabase con 18 tablas y 60 políticas RLS."
            }
        ],
        arquitecturaTitulo: "Estructura de capas",
        arquitecturaCodigo:
`apps/movil/          → App móvil Flutter (Android / iOS)
apps/web/            → Panel web React + Vite (colegios y familias)
packages/ruvi_core/  → Lógica compartida, perfiles y acceso a Supabase
supabase/migrations/ → 18 tablas + 60 políticas RLS (PostgreSQL 16)
.github/workflows/   → CI/CD automatizado para APK y web`
    },

    evalix: {
        id: "evalix",
        titulo: "Evalix",
        subtitulo: "Sistema web de ingreso y gestión de notas académicas",
        badge: "En vivo · React 19 + Supabase",
        fecha: "May. 2026",
        resumen:
            "Aplicación web enfocada en facilitar el registro y cálculo de notas escolares para docentes. Permite gestionar estudiantes, actividades evaluativas, promedios automáticos e importación de datos bajo una arquitectura frontend limpia separada en componentes, custom hooks y servicios.",
        tecnologias: [
            { nombre: "React 19", clase: "tech-react", icono: "fa-brands fa-react" },
            { nombre: "Vite", clase: "tech-css", icono: "fa-solid fa-bolt" },
            { nombre: "JavaScript", clase: "tech-javascript", icono: "fa-brands fa-js" },
            { nombre: "Supabase (PostgreSQL)", clase: "tech-supabase", icono: "fa-solid fa-database" }
        ],
        caracteristicas: [
            "Gestión de estudiantes, actividades académicas, fechas y registro ágil de calificaciones.",
            "Cálculo automático de promedios, estados y soporte para importación CSV.",
            "Arquitectura modular con componentes reutilizables, hooks y capa de services.",
            "Persistencia local combinada con integración en la nube usando Supabase y despliegue en Vercel."
        ],
        enlaces: [
            { label: "Abrir app en vivo", url: "https://evalix-iota.vercel.app/", icono: "fa-solid fa-eye", tipo: "principal" },
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/Evalix", icono: "fa-brands fa-github", tipo: "secundario" }
        ],
        imagenes: [
            {
                src: "img/proyectos/Evalix/captura_vivo.png",
                descripcion: "Interfaz real en vivo de Evalix: tabla de notas, actividades, estudiantes e importación CSV."
            },
            {
                src: "img/proyectos/Evalix/portada.png",
                descripcion: "Resumen técnico de Evalix construido con React 19, Vite y Supabase."
            }
        ]
    },

    football: {
        id: "football",
        titulo: "Football Probabilístico PRO",
        subtitulo: "Sistema cuantitativo de modelado estadístico Poisson & Dixon-Coles con interfaz en React",
        badge: "Data Science · Python + React",
        fecha: "Oct. 2026",
        resumen:
            "Sistema cuantitativo de análisis probabilístico para fútbol profesional. Combina modelos estadísticos bivariados calibrados con datos históricos reales, backtesting automatizado y una interfaz web moderna en React 19 para simular probabilidades frente a cuotas del mercado.",
        tecnologias: [
            { nombre: "Python 3.12", clase: "tech-python", icono: "fa-brands fa-python" },
            { nombre: "React 19", clase: "tech-react", icono: "fa-brands fa-react" },
            { nombre: "Vite", clase: "tech-css", icono: "fa-solid fa-bolt" },
            { nombre: "Pytest", clase: "tech-tkinter", icono: "fa-solid fa-vial" }
        ],
        caracteristicas: [
            "Motor estadístico basado en distribución de Poisson con corrección bivariada de Dixon-Coles.",
            "Cálculo automatizado de fuerzas ofensivas/defensivas, backtesting histórico y proceso nocturno de pronósticos.",
            "Suite de pruebas unitarias con Pytest para validar el motor estadístico y el procesamiento de datos.",
            "Frontend moderno en React 19 + Vite con cartelera de ligas y simulador de riesgo en tiempo real."
        ],
        enlaces: [
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/football-probabilistico", icono: "fa-brands fa-github", tipo: "principal" }
        ],
        imagenes: [
            {
                src: "img/proyectos/FootballProbabilistico/portada.png",
                descripcion: "Arquitectura de Football Probabilístico PRO: Python 3.12, Dixon-Coles, Pytest y React 19."
            }
        ],
        arquitecturaTitulo: "Arquitectura del sistema",
        arquitecturaCodigo:
`src/data/gestor_estadisticas.py → Extracción, caché y fuerzas ofensivas/defensivas
src/models/poisson.py           → Motor Poisson + corrección bivariada Dixon-Coles
tests/                          → Pruebas unitarias con Pytest
bodega.py + main.py             → Pipeline nocturno y servidor API
frontend/ (React 19 + Vite)     → Cartelera de ligas y simulador de riesgo`
    },

    factura: {
        id: "factura",
        titulo: "Facturación Electrónica",
        subtitulo: "Generador web de facturas descargables en PDF para pequeños negocios en Colombia",
        badge: "En vivo · Herramienta de Negocio",
        fecha: "Feb. 2026",
        resumen:
            "Aplicación web ligera diseñada para emprendedores y comercios locales que necesitan emitir facturas limpias en PDF sin complicaciones ni servidores externos. Incluye gestión de datos del emisor (NIT y régimen fiscal), clientes reutilizables, cálculo automático del IVA (19%) y medios de pago colombianos.",
        tecnologias: [
            { nombre: "HTML5", clase: "tech-html", icono: "fa-brands fa-html5" },
            { nombre: "CSS3", clase: "tech-css", icono: "fa-brands fa-css3-alt" },
            { nombre: "JavaScript ES6", clase: "tech-javascript", icono: "fa-brands fa-js" },
            { nombre: "jsPDF", clase: "tech-sqlite", icono: "fa-solid fa-file-pdf" }
        ],
        caracteristicas: [
            "Generación y descarga instantánea de facturas profesionales en formato PDF con jsPDF.",
            "Almacenamiento local de información del emisor (NIT, dirección, régimen) y base de clientes reutilizable.",
            "Cálculo automático de IVA al 19%, formato de moneda en pesos colombianos (COP) y medios de pago (Nequi, Daviplata, transferencia, efectivo).",
            "Modo oscuro integrado y persistencia en LocalStorage 100% desde el navegador."
        ],
        enlaces: [
            { label: "Usar app en vivo", url: "https://frixix.github.io/Factura/", icono: "fa-solid fa-eye", tipo: "principal" },
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/Factura", icono: "fa-brands fa-github", tipo: "secundario" }
        ],
        imagenes: [
            {
                src: "img/proyectos/Factura/captura_vivo.png",
                descripcion: "Interfaz real en vivo de Factura Online con datos de emisor, cliente, pago y modo oscuro."
            },
            {
                src: "img/proyectos/Factura/portada.png",
                descripcion: "Resumen de funcionalidades: PDF instantáneo, IVA 19% y formato COP."
            }
        ]
    },

    solven: {
        id: "solven",
        titulo: "Solven",
        subtitulo: "Aplicación web de finanzas personales con sincronización en la nube",
        badge: "En vivo · Finanzas Personales",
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
        badge: "Full Stack · PHP MVC + MySQL",
        fecha: "Sep. 2026",
        resumen:
            "Sistema web para el registro, consulta, edición y eliminación de pacientes desarrollado para la gestión de citas de exámenes laborales en la IPS Alma Vida, implementado sin frameworks para dominar a fondo el patrón MVC y la seguridad SQL.",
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
        imagenes: [
            {
                src: "img/proyectos/AlmaVida/portada.png",
                descripcion: "IPS Alma Vida — Sistema de gestión de pacientes en PHP nativo MVC, MySQL (PDO) y AJAX."
            }
        ],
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
        subtitulo: "Gestor de tareas gamificado tipo videojuego RPG en React 19",
        badge: "React 19 · Productividad RPG",
        fecha: "Abr. 2026",
        resumen:
            "Aplicación web que transforma tus tareas diarias en misiones estilo RPG. Cada tarea tiene dificultad y otorga puntos de experiencia (XP) para subir de nivel y desbloquear logros automáticos, con efectos de sonido y estética gamer minimalista.",
        tecnologias: [
            { nombre: "React 19", clase: "tech-react", icono: "fa-brands fa-react" },
            { nombre: "Vite", clase: "tech-css", icono: "fa-solid fa-bolt" },
            { nombre: "JavaScript", clase: "tech-javascript", icono: "fa-brands fa-js" },
            { nombre: "LocalStorage", clase: "tech-sqlite", icono: "fa-solid fa-hard-drive" }
        ],
        caracteristicas: [
            "Creación, edición y eliminación de misiones con dificultad, fechas límite y recompensas extra.",
            "Sistema de experiencia (XP), subida de nivel progresiva con sonido de level up y logros desbloqueables.",
            "Sistema de penalizaciones al editar o cancelar misiones para incentivar constancia.",
            "Interfaz RPG minimalista construida con CSS Variables y persistencia en LocalStorage."
        ],
        enlaces: [
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/TaskQuest", icono: "fa-brands fa-github", tipo: "principal" }
        ],
        imagenes: [
            {
                src: "img/proyectos/TaskQuest/portada.png",
                descripcion: "TaskQuest — Convierte tareas diarias en misiones RPG con XP, niveles y logros."
            }
        ]
    },

    masterwash: {
        id: "masterwash",
        titulo: "Master-Wash",
        subtitulo: "Landing page interactiva con doble tema (Autos / Motos) para centro de lavado",
        badge: "Frontend · Diseño Interactivo",
        fecha: "Abr. 2026",
        resumen:
            "Sitio web con enfoque visual agresivo e inmersivo diseñado para un centro de lavado especializado en motos y vehículos. Destaca por su cambio dinámico entre modo oscuro (autos) y modo claro (motos), galería horizontal y flujo de reservas.",
        tecnologias: [
            { nombre: "HTML5", clase: "tech-html", icono: "fa-brands fa-html5" },
            { nombre: "CSS3", clase: "tech-css", icono: "fa-brands fa-css3-alt" },
            { nombre: "JavaScript Puro", clase: "tech-javascript", icono: "fa-brands fa-js" }
        ],
        caracteristicas: [
            "Toggle interactivo que alterna identidad visual entre modo oscuro (autos) y modo claro (motos).",
            "Custom cursor con efecto de seguimiento, galería horizontal con scroll suave y contador animado de estadísticas.",
            "Formulario de reserva funcional y diseño completamente sin frameworks."
        ],
        enlaces: [
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/Master-Wash", icono: "fa-brands fa-github", tipo: "principal" }
        ],
        imagenes: [
            {
                src: "img/proyectos/MasterWash/portada.png",
                descripcion: "Master-Wash — Sitio interactivo para centro de lavado con doble tema y reservas."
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
        imagenes: [
            {
                src: "img/proyectos/TelegramDev/portada.png",
                descripcion: "Telegram Dev Agent — Automatización de desarrollo y despliegue desde el celular."
            }
        ],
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
        titulo: "Predictor de Ruleta 2026",
        subtitulo: "Aplicación web standalone para análisis de patrones C-D-E y estadísticas en el navegador",
        badge: "En vivo · Standalone JS",
        fecha: "Oct. 2026",
        resumen:
            "Aplicación web que se ejecuta íntegramente en el navegador sin backend ni dependencias externas. Traslada la lógica del motor RuletaPredictor a JavaScript puro para analizar patrones C-D-E, gestionar parámetros de martingala y guardar historial y bitácora en LocalStorage.",
        tecnologias: [
            { nombre: "HTML5", clase: "tech-html", icono: "fa-brands fa-html5" },
            { nombre: "CSS3", clase: "tech-css", icono: "fa-brands fa-css3-alt" },
            { nombre: "JavaScript Vanilla", clase: "tech-javascript", icono: "fa-brands fa-js" },
            { nombre: "LocalStorage", clase: "tech-sqlite", icono: "fa-solid fa-hard-drive" }
        ],
        caracteristicas: [
            "Motor de análisis de patrones C-D-E y configuración personalizada de martingala.",
            "Captura rápida de resultados (0–36) con historial, estadísticas, totales y bitácora en vivo.",
            "Persistencia automática del estado de sesión en LocalStorage, 100% offline-ready."
        ],
        enlaces: [
            { label: "Abrir app en vivo", url: "https://frixix.github.io/Rullet-2026/", icono: "fa-solid fa-eye", tipo: "principal" },
            { label: "Ver código en GitHub", url: "https://github.com/Frixix/Rullet-2026", icono: "fa-brands fa-github", tipo: "secundario" }
        ],
        imagenes: [
            {
                src: "img/proyectos/5_rullet-2026/Inicio_rulleta.jpg",
                descripcion: "Interfaz principal de Predictor de Ruleta 2026 con estadísticas, historial y análisis de patrones."
            }
        ]
    }
};

window.PROYECTOS_ORDEN = [
    "educokrea",
    "ruvikairu",
    "evalix",
    "football",
    "factura",
    "solven",
    "almavida",
    "taskquest",
    "masterwash",
    "telegramdev",
    "inventario",
    "notestack",
    "blackblade",
    "rullet-2026"
];
