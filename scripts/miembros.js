// ==========================================
// 1. SELECCIÓN DE ELEMENTOS DEL DOM
// ==========================================
const grupo = document.getElementById('grupo');
const miembros = document.getElementById('miembros');
const tarjetas = document.querySelectorAll('#miembros .integrante');

const presentacion = document.getElementById('presentacionEquipo');
const escenasEquipo = document.getElementById('escenasEquipo');
const cerrarPresentacion = document.getElementById('cerrarPresentacion');

// ==========================================
// 2. DATOS DEL EQUIPO
// ==========================================
// IMPORTANTE: El orden debe coincidir con el de las tarjetas HTML.
const integrantes = [
    {
        nombre: 'Alejandra Guzmán',
        rol: 'Directora creativa y general del proyecto',
        descripcion: 'Lidera la visión creativa y conceptual de Ellos No Tienen Voz, definiendo su identidad visual, narrativa y comunicativa. Dirige el desarrollo de guiones y la construcción de la identidad de marca, además de coordinar al equipo para garantizar la coherencia entre la propuesta creativa y los objetivos del proyecto.',
        imagen: 'img/Aleja.png'
    },
    {
        nombre: 'Julián Niño',
        rol: 'Director de producción audiovisual y desarrollo web',
        descripcion: 'Dirige los procesos de producción y posproducción audiovisual, incluyendo la edición de videos, entrevistas, cortometrajes, audio y fotografía. Asimismo, lidera el desarrollo de la página web y su implementación técnica, articulando los recursos audiovisuales y digitales del proyecto.',
        imagen: 'img/cattronicsflo.jpeg'
    },
    {
        nombre: 'Wendy Ovalle',
        rol: 'Estratega de redes sociales y contenidos digitales',
        descripcion: 'Gestiona la estrategia digital del proyecto mediante la planificación y publicación de contenidos en redes sociales. Desarrolla piezas gráficas para Instagram y la animación del logotipo, fortaleciendo la identidad de marca y la presencia digital de Ellos No Tienen Voz.',
        imagen: 'img/Wendy.jpeg'
    },
    {
        nombre: 'Gabriela Castillo',
        rol: 'Diseñadora de contenido e ilustradora',
        descripcion: 'Desarrolla ilustraciones de las especies animales protagonistas y recursos visuales que enriquecen la narrativa del proyecto. También participa en la creación de contenidos digitales y en el desarrollo del manual de identidad de marca.',
        imagen: 'img/Gabriela.png'
    },
    {
        nombre: 'David Báez',
        rol: 'Asistente de edición audiovisual',
        descripcion: 'Responsable de la elaboración e integración de transiciones audiovisuales, de acuerdo con los lineamientos visuales de cada producción.',
        imagen: 'img/David.jpeg'
    }
];

// ==========================================
// 3. FUNCIONES DE LÓGICA Y RECORRIDO
// ==========================================

// Abre o cierra las tarjetas de integrantes.
function apertura() {
    miembros.classList.toggle('miembrosactivo');
}

// Crea el recorrido circular desde el integrante seleccionado.
function crearRecorrido(indiceInicial, totalIntegrantes) {
    return Array.from(
        { length: totalIntegrantes },
        (_, paso) => (indiceInicial + paso) % totalIntegrantes
    );
}

// Recibe el recorrido circular y construye las escenas.
function abrirPresentacion(recorrido) {
    if (!recorrido.length) return;

    // Evita intentar mostrar tarjetas que no tengan información.
    const recorridoValido = recorrido.filter(
        indice => integrantes[indice]
    );

    if (!recorridoValido.length) return;

    escenasEquipo.innerHTML = recorridoValido.map(indice => {
        const persona = integrantes[indice];

        return `
            <article class="escena-integrante">
                <div class="texto-integrante">
                    <p class="rol-integrante">${persona.rol}</p>
                    <h2>${persona.nombre}</h2>
                    <p class="descripcion-integrante">
                        ${persona.descripcion}
                    </p>
                </div>

                <div class="imagen-integrante">
                    <img
                        src="${persona.imagen}"
                        alt="Fotografía de ${persona.nombre}"
                    >
                </div>
            </article>
        `;
    }).join('');

    // Cada integrante ocupa un tramo de scroll de una pantalla.
    presentacion.style.height = `${recorridoValido.length * 100}vh`;

    presentacion.classList.add('presentacion-activa');
    presentacion.setAttribute('aria-hidden', 'false');

    actualizarPresentacion();

    // Lleva al usuario al comienzo de la presentación.
    requestAnimationFrame(() => {
        const posicion = presentacion.getBoundingClientRect().top + window.scrollY;

        window.scrollTo({
            top: posicion,
            behavior: 'smooth'
        });
    });
}

// Actualiza las animaciones según cuánto se ha desplazado la página.
function actualizarPresentacion() {
    if (!presentacion.classList.contains('presentacion-activa')) {
        return;
    }

    const altoPantalla = window.innerHeight;
    const inicio = presentacion.getBoundingClientRect().top + window.scrollY;
    const totalEscenas = escenasEquipo.querySelectorAll('.escena-integrante').length;

    if (!totalEscenas) return;

    const progreso = Math.max(
        0,
        Math.min(
            (window.scrollY - inicio) / altoPantalla,
            totalEscenas - 1
        )
    );

    const escenas = escenasEquipo.querySelectorAll('.escena-integrante');

    escenas.forEach((escena, indice) => {
        // Distancia entre esta escena y la posición actual del scroll.
        const distancia = Math.abs(progreso - indice);

        // La escena se desvanece al pasar hacia la siguiente.
        const opacidad = Math.max(0, 1 - distancia);
        escena.style.opacity = opacidad;

        const texto = escena.querySelector('.texto-integrante');
        const imagen = escena.querySelector('.imagen-integrante');

        // El texto desaparece antes de que termine el cambio.
        const opacidadTexto = Math.max(0, 1 - distancia * 2.2);

        texto.style.opacity = opacidadTexto;
        texto.style.transform = `translateX(${-35 * (1 - opacidadTexto)}px)`;

        // La imagen se encoge y se desplaza a la derecha.
        const movimiento = Math.min(1, distancia);

        imagen.style.transform =
            `translateX(${movimiento * 16}vw) ` +
            `scale(${1 - movimiento * 0.4})`;
    });
}

// ==========================================
// 4. EVENT LISTENERS (ESCUCHADORES DE EVENTOS)
// ==========================================

// Evento para abrir/cerrar la sección de miembros
grupo.addEventListener('click', apertura);

// Evento al hacer clic en cada tarjeta de integrante
tarjetas.forEach((tarjeta, indice) => {
    tarjeta.addEventListener('click', () => {
        const recorrido = crearRecorrido(indice, tarjetas.length);
        abrirPresentacion(recorrido);
    });
});

// Eventos de scroll y redimensionamiento de ventana
window.addEventListener('scroll', actualizarPresentacion, {
    passive: true
});

window.addEventListener('resize', actualizarPresentacion);

// Evento para cerrar la presentación y volver a las tarjetas
cerrarPresentacion.addEventListener('click', () => {
    presentacion.classList.remove('presentacion-activa');
    presentacion.setAttribute('aria-hidden', 'true');
    presentacion.style.height = '0';

    miembros.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
});