// =============================
// ENTRADA DE LOS BLOQUES
// El muro arranca hundido y se arma bloque por bloque, una sola vez al entrar.
// Si el video no se puede reproducir, queda la imagen final de siempre.
// =============================

(function () {
    const raiz = document.documentElement;
    const inicio = document.getElementById('inicio');
    if (!inicio || !raiz.classList.contains('anima')) return;

    const nombre = window.matchMedia('(max-width: 860px)').matches ? 'portada_celular' : 'portada';
    const video = document.createElement('video');
    video.className = 'inicio__bloques';
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.disablePictureInPicture = true;
    video.setAttribute('aria-hidden', 'true');
    video.tabIndex = -1;
    video.src = `./img/textura/${nombre}.mp4`;

    const dejarImagen = () => {
        raiz.classList.remove('anima');
        video.remove();
    };
    const espera = setTimeout(dejarImagen, 4000);

    video.addEventListener('playing', () => {
        clearTimeout(espera);
        video.classList.add('lista');
    }, { once: true });
    video.addEventListener('error', () => { clearTimeout(espera); dejarImagen(); }, { once: true });

    inicio.prepend(video);
    video.play().catch(() => { clearTimeout(espera); dejarImagen(); });

    // Al volver con el botón "atrás" la página ya está cargada: se repite la entrada
    window.addEventListener('pageshow', (e) => {
        if (!e.persisted || !video.isConnected) return;
        video.currentTime = 0;
        video.play().catch(() => {});
    });
})();
