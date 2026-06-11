// 1. DATOS (Props): Aquí centralizamos la información
const infoPersonal = {
    nombre: "Luis Carlos Sanabria",
    titulo: "Soluciones Tecnológicas",
    descripcionCorta: "Integrador tecnológico con +10 años de experiencia. Experto en VoIP, infraestructura de redes, cableado estructural, planos 3D y automatización de procesos inteligentes para empresas.",
    imagenPerfil: "assets/perfil.jpeg",
    sobreMi: [
        "Con más de una década de experiencia en el ecosistema tecnológico, he consolidado mi carrera como un <strong>integrador de soluciones integrales</strong>.",
        "Me especializo en la arquitectura e implementación de sistemas de <strong>Voz sobre IP (VoIP)</strong> y el diseño de infraestructuras de red robustas.",
        "Actualmente, mi pasión por los sistemas complejos me ha llevado a profundizar en la <strong>automatización de procesos inteligentes</strong>."
    ],
    servicios: [
        { nombre: "VoIP", desc: "Implementación y mantenimiento de sistemas de telefonía IP." },
        { nombre: "Infraestructura de Redes", desc: "Diseño, instalación y gestión de redes empresariales." },
        { nombre: "Cableado Estructural", desc: "Planificación e instalación para conectividad confiable." },
        { nombre: "Planos 3D", desc: "Visualización de proyectos tecnológicos antes de su ejecución." },
        { nombre: "Automatización", desc: "Desarrollo de soluciones para optimizar procesos empresariales." }
    ]
};

// 2. COMPONENTES (Funciones que generan HTML)

function renderPerfil() {
    const perfilContainer = document.getElementById('inicio');
    perfilContainer.innerHTML = `
        <div class="perfil-info">
            <nav class="perfil-titulo">
                <h1>${infoPersonal.nombre}</h1>
                <h2>${infoPersonal.titulo}</h2>
            </nav>
            <p>${infoPersonal.descripcionCorta}</p>
            <button class="contact-btn"><a href="#contacto">Contactarme</a></button>
        </div>
        <img src="${infoPersonal.imagenPerfil}" alt="Foto de ${infoPersonal.nombre}" class="perfil-img">
    `;
}

function renderSobreMi() {
    const sobreMiContainer = document.getElementById('sobre-mi');
    let párrafos = infoPersonal.sobreMi.map(p => `<p>${p}</p>`).join('');
    
    sobreMiContainer.innerHTML = `
        <h2>Acerca de mí</h2>
        ${párrafos}
    `;
}

function renderServicios() {
    const serviciosContainer = document.getElementById('servicios');
    let listaServicios = infoPersonal.servicios.map(s => `
        <li>
            <strong>${s.nombre}:</strong> ${s.desc}
        </li>
    `).join('');

    serviciosContainer.innerHTML = `
        <h2>Servicios</h2>
        <ul>${listaServicios}</ul>
    `;
}

// 3. EJECUCIÓN: Aquí llamamos a las funciones para renderizar el contenido en la página
document.addEventListener('DOMContentLoaded', () => {
    renderPerfil();
    renderSobreMi();
    renderServicios();

    // Lógica del formulario
    const form = document.getElementById('formulario-contacto');
    if(form) {
        form.onsubmit = function () {
            alert("¡Gracias! Hemos recibido su consulta. Revisaremos la información y le enviaremos un correo electrónico a la brevedad.");
        };
    }
});