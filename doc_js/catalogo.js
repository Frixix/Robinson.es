// =============================
// PROYECTOS Y AVANCES DE LA PORTADA
// Se dibujan con los datos de proyectos-data.js
// =============================

(function () {
    const catalogo = window.PROYECTOS_CATALOGO || {};
    const avance = window.PROYECTOS_AVANCE || {};
    const orden = (window.PROYECTOS_ORDEN || []).filter(id => catalogo[id]);
    const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ESTADOS = {
        produccion: 'En producción',
        vivo: 'En vivo',
        desarrollo: 'En desarrollo',
        codigo: 'Código publicado'
    };

    const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const fecha = (f, opciones) => new Date(`${f}T12:00:00`).toLocaleDateString('es-CO', opciones).replace(/ de /g, ' ').replace('.', '');
    const dia = (f) => fecha(f, { day: 'numeric', month: 'short', year: 'numeric' });
    const enlace = (id) => `./proyecto.html?id=${encodeURIComponent(id)}`;
    const estado = (id) => {
        const e = avance[id]?.estado;
        return ESTADOS[e] ? `<span class="estado estado-${e}">${ESTADOS[e]}</span>` : '';
    };

    window.AVANCES_UI = { estado, dia, esc };

    // El avance más reciente de cada proyecto, del más nuevo al más viejo
    const recientes = orden
        .filter(id => avance[id]?.avances?.length)
        .map(id => ({ id, titulo: catalogo[id].titulo, ...avance[id].avances[0] }))
        .sort((a, b) => b.fecha.localeCompare(a.fecha));

    // ── Portada: en qué ando ──
    const ahora = document.getElementById('ahora');
    if (ahora && recientes.length) {
        const lista = recientes.slice(0, 3);
        let i = 0;
        const poner = () => {
            const a = lista[i];
            ahora.innerHTML = `<span class="ahora__fecha">${esc(dia(a.fecha))}</span><strong>${esc(a.titulo)}</strong><span>${esc(a.texto)}</span>`;
            ahora.href = enlace(a.id);
        };
        poner();
        if (!sinMovimiento && lista.length > 1) {
            let pausa = false;
            ['pointerenter', 'focus'].forEach(e => ahora.addEventListener(e, () => { pausa = true; }));
            ['pointerleave', 'blur'].forEach(e => ahora.addEventListener(e, () => { pausa = false; }));
            setInterval(() => {
                if (pausa || document.hidden) return;
                ahora.classList.add('cambiando');
                setTimeout(() => {
                    i = (i + 1) % lista.length;
                    poner();
                    ahora.classList.remove('cambiando');
                }, 260);
            }, 5000);
        }
    }

    // ── Últimos avances ──
    const listaAvances = document.getElementById('lista-avances');
    if (listaAvances) {
        listaAvances.innerHTML = recientes.slice(0, 5).map(a => `
            <li><a href="${enlace(a.id)}">
                <time datetime="${esc(a.fecha)}">${esc(dia(a.fecha))}</time>
                <strong>${esc(a.titulo)}</strong>
                <span>${esc(a.texto)}</span>
                <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a></li>`).join('');
    }

    // ── Proyectos con más trabajo ──
    const foco = window.PROYECTOS_FOCO || {};
    const demoDe = (p) => (p.enlaces || []).find(e => !e.url.includes('github.com/'));
    const codigoDe = (p) => (p.enlaces || []).find(e => e.url.includes('github.com/'));
    const externo = (e, texto, titulo, clase = '') => e ? `<a class="${clase}" href="${esc(e.url)}" target="_blank" rel="noopener noreferrer" aria-label="${texto}: ${esc(titulo)}">${texto}</a>` : '';

    const focos = document.getElementById('focos');
    if (focos) {
        focos.innerHTML = Object.keys(foco).filter(id => catalogo[id]).map(id => {
            const p = catalogo[id];
            return `
            <article class="foco">
                <a class="foco__img" href="${enlace(id)}" tabindex="-1" aria-hidden="true">
                    <img src="./${esc(p.imagenes[0].src)}" alt="" width="1280" height="800" loading="lazy" decoding="async">
                </a>
                <div class="foco__info">
                    ${estado(id)}
                    <h3><a href="${enlace(id)}">${esc(p.titulo)}</a></h3>
                    <p>${esc(foco[id].problema)}</p>
                    <ul>${foco[id].datos.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
                    <p class="tecno">${p.tecnologias.slice(0, 3).map(t => esc(t.nombre)).join(', ')}</p>
                    <div class="foco__acciones">
                        <a href="${enlace(id)}" class="foco__caso" aria-label="Ver el caso: ${esc(p.titulo)}">Ver el caso</a>
                        ${externo(demoDe(p), 'Abrir', p.titulo)}
                        ${externo(codigoDe(p), 'Código', p.titulo)}
                    </div>
                </div>
            </article>`;
        }).join('');
    }

    // ── Los demás, en lista corta ──
    const otros = document.getElementById('lista-otros');
    if (otros) {
        otros.innerHTML = orden.filter(id => id !== 'educokrea' && !foco[id]).map(id => `
            <li><a href="${enlace(id)}">
                <strong>${esc(catalogo[id].titulo)}</strong>
                <span>${esc(avance[id]?.corto || catalogo[id].subtitulo)}</span>
            </a></li>`).join('');
    }
})();
