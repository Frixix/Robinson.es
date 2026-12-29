// =============================
// RENDERIZADOR DE PÁGINA INDIVIDUAL DE PROYECTO
// Lee ?id=<slug> desde la URL y renderiza proyecto.html
// =============================

(function () {
    const root = document.getElementById("detalle-root");
    const catalogo = window.PROYECTOS_CATALOGO || {};
    const orden = window.PROYECTOS_ORDEN || Object.keys(catalogo);
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const idParam = (params.get("id") || "").trim().toLowerCase();
    const proyecto = catalogo[idParam] || null;

    const esc = (str) =>
        String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");

    if (!proyecto) {
        document.title = "Proyecto no encontrado | Robinson Rodríguez";
        root.innerHTML = `
            <div class="detalle-topbar">
                <a href="./index.html#portfolio" class="detalle-back">
                    <i class="fa-solid fa-arrow-left"></i> Volver al portafolio
                </a>
            </div>
            <div class="detalle-notfound">
                <i class="fa-solid fa-compass"></i>
                <h1>Proyecto no encontrado</h1>
                <p>El enlace que abriste no coincide con ningún proyecto del portafolio. Puedes explorar todos mis proyectos disponibles desde la página principal.</p>
                <div class="destacado-acciones" style="justify-content: center;">
                    <a href="./index.html#portfolio" class="destacado-btn-principal">
                        <i class="fa-solid fa-table-cells-large"></i> Ver todos los proyectos
                    </a>
                </div>
            </div>
        `;
        return;
    }

    document.title = `${proyecto.titulo} | Robinson Rodríguez`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", proyecto.subtitulo || proyecto.resumen);

    // Calcular anterior y siguiente en el catálogo
    const idxActual = orden.indexOf(proyecto.id);
    const prevId = idxActual > 0 ? orden[idxActual - 1] : orden[orden.length - 1];
    const nextId = idxActual >= 0 && idxActual < orden.length - 1 ? orden[idxActual + 1] : orden[0];
    const prevProj = catalogo[prevId];
    const nextProj = catalogo[nextId];

    const techsHTML = (proyecto.tecnologias || []).map(t => `
        <span class="tech-pill ${esc(t.clase)}"><i class="${esc(t.icono)}"></i> ${esc(t.nombre)}</span>
    `).join("");

    const accionesHTML = (proyecto.enlaces || []).map(e => `
        <a href="${esc(e.url)}" class="${e.tipo === "principal" ? "destacado-btn-principal" : "destacado-btn-secundario"}" target="_blank" rel="noopener noreferrer">
            <i class="${esc(e.icono)}"></i> ${esc(e.label)}
        </a>
    `).join("");

    const imagenes = proyecto.imagenes || [];
    const tieneVarias = imagenes.length > 1;

    const galeriaHTML = imagenes.length ? `
        <section class="detalle-galeria-wrap" aria-label="Galería del proyecto">
            <div class="detalle-visor">
                ${tieneVarias ? `<button type="button" class="visor-nav visor-prev" id="visor-prev" aria-label="Imagen anterior"><i class="fa-solid fa-chevron-left"></i></button>` : ""}
                <img id="detalle-img-principal" src="./${esc(imagenes[0].src)}" alt="${esc(proyecto.titulo)}">
                ${tieneVarias ? `<button type="button" class="visor-nav visor-next" id="visor-next" aria-label="Imagen siguiente"><i class="fa-solid fa-chevron-right"></i></button>` : ""}
                ${tieneVarias ? `<span class="visor-badge" id="visor-contador">1 / ${imagenes.length}</span>` : ""}
            </div>
            <p class="detalle-caption" id="detalle-caption">${esc(imagenes[0].descripcion)}</p>
            ${tieneVarias ? `
                <div class="detalle-thumbs" id="detalle-thumbs">
                    ${imagenes.map((img, i) => `
                        <button type="button" class="detalle-thumb ${i === 0 ? "activo" : ""}" data-index="${i}" aria-label="Ver imagen ${i + 1}">
                            <img src="./${esc(img.src)}" alt="${esc(img.descripcion)}">
                        </button>
                    `).join("")}
                </div>
            ` : ""}
        </section>
    ` : "";

    const caracteristicasHTML = (proyecto.caracteristicas || []).map(item => `
        <li><i class="fa-solid fa-circle-check"></i><span>${esc(item)}</span></li>
    `).join("");

    const arquitecturaHTML = proyecto.arquitecturaCodigo ? `
        <section class="detalle-bloque">
            <h2><i class="fa-solid fa-sitemap"></i> ${esc(proyecto.arquitecturaTitulo || "Arquitectura")}</h2>
            <pre class="detalle-pre">${esc(proyecto.arquitecturaCodigo)}</pre>
        </section>
    ` : "";

    const implementacionesHTML = (proyecto.implementaciones && proyecto.implementaciones.length) ? `
        <section class="detalle-bloque">
            <h2><i class="fa-solid fa-layer-group"></i> Implementaciones del ecosistema</h2>
            <div class="implementaciones-grid">
                ${proyecto.implementaciones.map(imp => `
                    <div class="impl-card">
                        <div class="impl-head">
                            <span class="impl-tag ${esc(imp.estiloTag)}">${esc(imp.etiqueta)}</span>
                            <i class="${esc(imp.icono)}" style="color: var(--color-primary);"></i>
                        </div>
                        <h4>${esc(imp.titulo)}</h4>
                        <div class="impl-domain">${esc(imp.dominio)}</div>
                        <p>${esc(imp.descripcion)}</p>
                        <a class="impl-link" href="${esc(imp.url)}" target="_blank" rel="noopener noreferrer">
                            ${esc(imp.cta)} <i class="fa-solid fa-arrow-up-right-from-square"></i>
                        </a>
                    </div>
                `).join("")}
            </div>
        </section>
    ` : "";

    const conceptoBDHTML = proyecto.conceptoBD ? `
        <section class="detalle-bloque">
            <h2><i class="fa-solid fa-database"></i> Concepto de Base de Datos &amp; Seguridad RLS</h2>
            <div class="db-concepto-wrap">
                <div class="db-capas">
                    ${proyecto.conceptoBD.capas.map(c => `
                        <div class="db-capa">
                            <h4><i class="${esc(c.icono)}"></i> ${esc(c.titulo)}</h4>
                            <p>${esc(c.descripcion)}</p>
                        </div>
                    `).join("")}
                </div>
                <div class="db-dominios">
                    ${proyecto.conceptoBD.dominios.map(d => `
                        <div class="db-dominio">
                            <strong>${esc(d.titulo)}</strong>
                            ${esc(d.detalle)}
                        </div>
                    `).join("")}
                </div>
                <div class="privacidad-nota">
                    <i class="fa-solid fa-lock"></i>
                    <span>${esc(proyecto.conceptoBD.notaPrivacidad)}</span>
                </div>
            </div>
        </section>
    ` : "";

    const ui = window.AVANCES_UI;
    const avances = window.PROYECTOS_AVANCE?.[proyecto.id]?.avances || [];
    const avancesHTML = ui && avances.length ? `
        <section class="detalle-bloque avances avances--detalle">
            <h2><i class="fa-solid fa-code-commit"></i> Últimos avances ${ui.estado(proyecto.id)}</h2>
            <ol>${avances.map(a => `<li><time datetime="${esc(a.fecha)}">${esc(ui.dia(a.fecha))}</time> <span>${esc(a.texto)}</span></li>`).join("")}</ol>
        </section>
    ` : "";

    root.innerHTML = `
        <div class="detalle-topbar">
            <a href="./index.html#portfolio" class="detalle-back">
                <i class="fa-solid fa-arrow-left"></i> Volver al portafolio
            </a>
            <button type="button" class="detalle-share" id="btn-copiar-enlace">
                <i class="fa-solid fa-link"></i> <span>Copiar enlace</span>
            </button>
        </div>

        <header class="detalle-hero">
            <div class="detalle-kicker">
                <span>${esc(proyecto.badge)}</span>
                ${proyecto.fecha ? `<span class="kicker-sep">/</span><span class="kicker-muted">${esc(proyecto.fecha)}</span>` : ""}
                ${proyecto.privado ? `<span class="kicker-sep">/</span><span class="kicker-muted"><i class="fa-solid fa-lock"></i> Repositorio privado</span>` : ""}
            </div>
            <h1>${esc(proyecto.titulo)}</h1>
            <p class="detalle-subtitulo">${esc(proyecto.subtitulo)}</p>
            <div class="tecnologias">${techsHTML}</div>
            <div class="destacado-acciones detalle-acciones">${accionesHTML}</div>
        </header>

        ${galeriaHTML}
        ${avancesHTML}

        <div class="detalle-grid-info">
            <section class="detalle-bloque">
                <h2><i class="fa-solid fa-file-lines"></i> Contexto del proyecto</h2>
                <p class="detalle-texto">${esc(proyecto.resumen)}</p>
            </section>

            <section class="detalle-bloque">
                <h2><i class="fa-solid fa-list-check"></i> Características y aportes clave</h2>
                <ul class="detalle-lista">${caracteristicasHTML}</ul>
            </section>
        </div>

        ${implementacionesHTML}
        ${conceptoBDHTML}
        ${arquitecturaHTML}

        <nav class="detalle-paginacion" aria-label="Otros proyectos">
            <a href="./proyecto.html?id=${encodeURIComponent(prevId)}" class="pag-card">
                <span class="pag-dir"><i class="fa-solid fa-arrow-left"></i> Proyecto anterior</span>
                <strong>${esc(prevProj.titulo)}</strong>
            </a>
            <a href="./proyecto.html?id=${encodeURIComponent(nextId)}" class="pag-card pag-next">
                <span class="pag-dir">Siguiente proyecto <i class="fa-solid fa-arrow-right"></i></span>
                <strong>${esc(nextProj.titulo)}</strong>
            </a>
        </nav>
    `;

    // Interactividad de la galería
    if (tieneVarias) {
        let indice = 0;
        const imgEl = document.getElementById("detalle-img-principal");
        const captionEl = document.getElementById("detalle-caption");
        const contadorEl = document.getElementById("visor-contador");
        const thumbs = Array.from(document.querySelectorAll(".detalle-thumb"));

        function mostrar(nuevoIndice) {
            indice = (nuevoIndice + imagenes.length) % imagenes.length;
            imgEl.classList.add("is-switching");
            setTimeout(() => {
                imgEl.src = `./${imagenes[indice].src}`;
                captionEl.textContent = imagenes[indice].descripcion;
                if (contadorEl) contadorEl.textContent = `${indice + 1} / ${imagenes.length}`;
                thumbs.forEach((t, i) => t.classList.toggle("activo", i === indice));
                imgEl.classList.remove("is-switching");
            }, 90);
        }

        document.getElementById("visor-prev")?.addEventListener("click", () => mostrar(indice - 1));
        document.getElementById("visor-next")?.addEventListener("click", () => mostrar(indice + 1));
        thumbs.forEach(t => {
            t.addEventListener("click", () => mostrar(Number(t.getAttribute("data-index"))));
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "ArrowRight") mostrar(indice + 1);
            if (e.key === "ArrowLeft") mostrar(indice - 1);
        });
    }

    // Copiar enlace compartible
    const btnCopiar = document.getElementById("btn-copiar-enlace");
    if (btnCopiar) {
        btnCopiar.addEventListener("click", async () => {
            const label = btnCopiar.querySelector("span");
            const url = window.location.href;
            try {
                await navigator.clipboard.writeText(url);
                if (label) label.textContent = "¡Enlace copiado!";
                btnCopiar.classList.add("copiado");
                setTimeout(() => {
                    if (label) label.textContent = "Copiar enlace";
                    btnCopiar.classList.remove("copiado");
                }, 2000);
            } catch {
                if (label) label.textContent = url;
            }
        });
    }
})();
