# Estado del Proyecto

Documento de seguimiento del portafolio `Robinson.es`.

## Objetivo del proyecto

Construir y mejorar un portafolio web personal que sirva para presentar el perfil profesional de Robinson Rodriguez de forma clara, visualmente atractiva y confiable para reclutadores, clientes o colaboradores.

## Cómo actualizar el avance de un proyecto

1. Abrir `doc_js/proyectos-data.js` y buscar `PROYECTOS_AVANCE`.
2. Agregar una línea al comienzo de `avances` del proyecto: `{ fecha: "AAAA-MM-DD", texto: "Qué se hizo." }`.
3. Subir el cambio. La portada, "Últimos avances" y la página del proyecto se actualizan solas.

Para cambiar cuáles proyectos llevan tarjeta grande, editar `PROYECTOS_FOCO` en el mismo archivo.

## Lo que ya se ha hecho

### Diciembre de 2026

- Portada nueva con el avance más reciente, y sección "Últimos avances"
- Proyectos de primero, con foco en cinco y los demás en una lista corta
- Capturas reales: se quitaron cuatro imágenes que eran montajes
- Menú móvil accesible e imágenes más livianas
- Textura de bloques en `img/textura/`, tarjetas y botones con canto. Regla de estilo: colores sólidos, sin degradados. Azul petróleo y franjas blancas, inspirados en el tanque de la NKD Classic
- Entrada animada de los bloques de la portada (`doc_js/portada.js`), una vez por visita a la página
- Estilos nuevos en `styles/dinamico.css`; `html/proyectos.html` lleva a la página principal
- Ficha de la ruleta reescrita y proyecto SIRCD agregado

### Base del sitio

- Estructura principal del portafolio en una sola pagina
- Navegacion por secciones
- Secciones de inicio, sobre mi, skills, curriculum, portafolio y contacto
- Integracion de iconos con Font Awesome
- Integracion de Google Fonts
- Formulario de contacto conectado con Formspree

### Interactividad

- Menu responsive con apertura y cierre
- Animacion de barras de habilidades al hacer scroll
- Modal con detalle del proyecto principal
- Galeria de imagenes para el proyecto Inventario 2.0

### Organizacion visual

- Estilo visual oscuro con acentos azules y turquesa
- Tarjetas de proyectos
- Footer con enlaces sociales
- Version responsive base para pantallas pequenas

### Limpieza y mejoras recientes

- Cambio del título de la página y metadatos SEO / Open Graph
- Corrección del enlace de descarga del CV para usar HTML válido
- Unificación del número de teléfono y enlaces externos seguros (`rel="noopener noreferrer"`)
- Actualización de perfil profesional y sección Skills (React, JavaScript, Vite, Supabase, Cloudflare R2, Python, Git/GitHub)
- Actualización de la ficha y modal de Solven (sincronización en la nube con Supabase)
- Corrección de la tarjeta, galería y modal de `Rullet-2026` en `html/proyectos.html`
- Unificación del footer de `html/proyectos.html` con el de `index.html` (redes reales y copyright corregido)
- Eliminación de overlays duplicados, imágenes repetidas y errores de sintaxis en `styles/estilo.css`
- Alineación uniforme de botones en tarjetas de proyectos y modales con scroll adaptable en móvil
- Integración completa del ecosistema `EducoKrea` (implementaciones y concepto de base de datos sin exponer datos privados) y todos los repositorios públicos recientes en la pantalla principal (`index.html`) y `html/proyectos.html`
- Reemplazo de los modales flotantes por páginas individuales compartibles (`proyecto.html?id=<slug>`) con catálogo centralizado en `doc_js/proyectos-data.js`
- Limpieza visual de la sección de proyectos para mantener el estilo original sobrio de `Robinson.es` (eliminación de franjas neón, badges apilados, cajas KPI anidadas y portadas sintéticas repetitivas)
- Capturas reales de `Ruvi-Kairu` (nuevo mapa estilo app de movilidad y modo Kairu con GPS real, escáner QR y diseño móvil 100% SVG), `Master-Wash`, `Evalix` y `Factura`

## Archivos principales involucrados

- `index.html`
- `proyecto.html`
- `html/proyectos.html`
- `styles/estilo.css`
- `doc_js/script.js`
- `doc_js/proyectos-data.js`
- `doc_js/proyecto-detalle.js`
- `README.md`

## Fecha de actualizacion

28 de diciembre de 2026
