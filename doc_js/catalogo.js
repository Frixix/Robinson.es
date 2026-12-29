// =============================
// AVANCES Y CATÁLOGO DE LA PORTADA
// Se dibujan con los datos de proyectos-data.js
// =============================

(function () {
    const catalogo = window.PROYECTOS_CATALOGO || {};
    const avance = window.PROYECTOS_AVANCE || {};
    const orden = (window.PROYECTOS_ORDEN || []).filter(id => catalogo[id]);
    const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const VISIBLES = 6;

    const ESTADOS = {
        produccion: 'En producción',
        vivo: 'En vivo',
        desarrollo: 'En desarrollo',
        codigo: 'Código publicado'
    };

    const esc = (t) => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const fecha = (f, opciones) => new Date(`${f}T12:00:00`).toLocaleDateString('es-CO', opciones).replace(/ de /g, ' ').replace('.', '');
    const mes = (f) => fecha(f, { month: 'short', year: 'numeric' });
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

    // ── Catálogo ──
    const grid = document.getElementById('grid-proyectos');
    if (!grid) return;
    const ids = orden.filter(id => id !== 'educokrea');

    grid.innerHTML = ids.map(id => {
        const p = catalogo[id];
        const a = avance[id] || {};
        const ultimo = a.avances?.[0];
        const demo = (p.enlaces || []).find(e => !e.url.includes('github.com/'));
        const codigo = (p.enlaces || []).find(e => e.url.includes('github.com/'));
        return `
        <article class="card-proyecto" data-id="${esc(id)}" data-categoria="${esc(a.filtros)}" style="view-transition-name: p-${esc(id)}">
            <a class="card-img" href="${enlace(id)}" tabindex="-1" aria-hidden="true">
                <img src="./${esc(p.imagenes[0].src)}" alt="" loading="lazy" decoding="async">
                ${estado(id)}
            </a>
            <div class="card-content">
                <h3><a class="card-title-link" href="${enlace(id)}">${esc(p.titulo)}</a></h3>
                <p>${esc(a.corto || p.subtitulo)}</p>
                <div class="tecnologias">${p.tecnologias.slice(0, 4).map(t => `<span class="tech-pill ${esc(t.clase)}"><i class="${esc(t.icono)}" aria-hidden="true"></i> ${esc(t.nombre)}</span>`).join('')}</div>
                ${ultimo ? `<p class="ultimo"><time datetime="${esc(ultimo.fecha)}">${esc(mes(ultimo.fecha))}</time> ${esc(ultimo.texto)}</p>` : ''}
                <div class="acciones">
                    <a href="${enlace(id)}" class="btn-detalle" aria-label="Detalle de ${esc(p.titulo)}">Detalle</a>
                    ${demo ? `<a href="${esc(demo.url)}" class="btn-demo" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${esc(p.titulo)}">Abrir</a>` : ''}
                    ${codigo ? `<a href="${esc(codigo.url)}" class="btn-code" target="_blank" rel="noopener noreferrer" aria-label="Código de ${esc(p.titulo)}">Código</a>` : ''}
                </div>
            </div>
        </article>`;
    }).join('');

    const cards = [...grid.children];
    const botones = [...document.querySelectorAll('.filtro-btn')];
    const contador = document.getElementById('contador-proyectos');
    const verMas = document.getElementById('ver-mas');
    let filtro = 'todos';
    let todos = false;

    const aplicar = () => {
        const cumplen = cards.filter(c => filtro === 'todos' || c.dataset.categoria.split(' ').includes(filtro));
        const ver = todos || filtro !== 'todos' ? cumplen : cumplen.slice(0, VISIBLES);
        cards.forEach(c => { c.hidden = !ver.includes(c); });
        contador.textContent = ver.length === cards.length ? `${cards.length} proyectos` : `${ver.length} de ${cards.length} proyectos`;
        verMas.hidden = ver.length === cumplen.length;
        verMas.textContent = `Ver los otros ${cumplen.length - ver.length}`;
        botones.forEach(b => {
            const activo = b.dataset.filter === filtro;
            b.classList.toggle('activo', activo);
            b.setAttribute('aria-pressed', String(activo));
        });
    };

    const cambiar = () => {
        cards.forEach(c => { c.style.transitionDelay = '0ms'; c.classList.add('is-visible'); });
        if (document.startViewTransition && !sinMovimiento) document.startViewTransition(aplicar);
        else aplicar();
    };

    botones.forEach(b => b.addEventListener('click', () => { filtro = b.dataset.filter; cambiar(); }));
    verMas.addEventListener('click', () => {
        todos = true;
        cambiar();
        cards[VISIBLES]?.querySelector('.card-title-link').focus({ preventScroll: true });
    });
    aplicar();
})();
