// Catálogo de servicios turísticos de Explora Perú con imágenes y tarifas
const serviciosExploraPeru = [
    {
        id: 1,
        destacado: true,
        titulo: "Machu Picchu Full Day en Tren Panorámico",
        categoria: "Arqueología",
        zona: "Cusco • Aguas Calientes",
        altitud: "2,430 m s. n. m.",
        dificultad: "Moderada",
        duracion: "Full Day (15 hrs)",
        precio: 690,
        tarifas: [
            { tipo: "Turista Peruano / CAN", monto: "S/ 690" },
            { tipo: "Estudiante Universitario", monto: "S/ 620" },
            { tipo: "Turista Extranjero", monto: "S/ 980" }
        ],
        imagen: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=1200&q=80",
        descripcionCorta: "Conoce la ciudadela inca de Machu Picchu con traslado desde Cusco, tren turístico Expedition, bus de subida y guía oficial.",
        itinerario: [
            "04:00 AM — Recojo en tu hotel del Centro Histórico de Cusco hacia la estación de Ollantaytambo.",
            "06:40 AM — Viaje en tren panorámico rumbo a Machu Picchu Pueblo (Aguas Calientes).",
            "09:00 AM — Subida en bus ecológico Consettur hasta la puerta de la ciudadela inca.",
            "09:30 AM — Recorrido guiado de 2h 30m por el Templo del Sol, Intihuatana y Plaza Sagrada.",
            "02:30 PM — Tiempo libre en Aguas Calientes para almorzar antes del tren de retorno.",
            "07:30 PM — Llegada a Cusco y traslado hasta tu alojamiento."
        ],
        incluye: [
            "Traslados Cusco – Ollantaytambo – Cusco",
            "Tickets de tren Expedition ida y vuelta",
            "Bus Consettur de subida y bajada",
            "Boleto de ingreso oficial a Machu Picchu",
            "Guía profesional de turismo (Español / Inglés)"
        ],
        reseñas: [
            { usuario: "Sofía Castellanos", procedencia: "Lima, Perú", estrellas: 5, comentario: "Súper puntual el recojo a las 4 AM. El guía nos explicó toda la historia inca con mucha claridad y nos tomó fotos increíbles en el mirador.", fecha: "Hace 2 días" },
            { usuario: "Liam O'Connor", procedencia: "Dublín, Irlanda", estrellas: 5, comentario: "Excelente organización de Explora Perú desde que sales de Cusco hasta que regresas por la noche.", fecha: "Hace 5 días" },
            { usuario: "Renato Paredes", procedencia: "Trujillo, Perú", estrellas: 5, comentario: "El precio incluye absolutamente todo el transporte y entradas sin colas ni sorpresas. Muy recomendado.", fecha: "Hace 1 semana" }
        ]
    },
    {
        id: 2,
        destacado: false,
        titulo: "Montaña de 7 Colores (Vinicunca) + Valle Rojo",
        categoria: "Aventura",
        zona: "Cusco • Cordillera Vilcanota",
        altitud: "5,036 m s. n. m.",
        dificultad: "Exigente",
        duracion: "Full Day (13 hrs)",
        precio: 135,
        tarifas: [
            { tipo: "Turista Nacional", monto: "S/ 135" },
            { tipo: "Turista Extranjero", monto: "S/ 165" }
        ],
        imagen: "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?auto=format&fit=crop&w=1200&q=80",
        descripcionCorta: "Caminata de alta montaña hacia los cerros arcoíris de Vinicunca con vistas al nevado Ausangate, desayuno y almuerzo buffet.",
        itinerario: [
            "04:30 AM — Salida desde Cusco rumbo al sur por el valle del Vilcanota.",
            "07:00 AM — Desayuno andino energético en nuestro restaurante de Cusipata.",
            "08:30 AM — Inicio de caminata (1h 45m aprox.) hasta el mirador de Vinicunca.",
            "10:30 AM — Tiempo para fotografías y vista panorámica del nevado Ausangate.",
            "01:00 PM — Almuerzo buffet regional y retorno a Cusco (llegada ~04:30 PM)."
        ],
        incluye: [
            "Transporte turístico con balón de oxígeno y botiquín",
            "Desayuno y almuerzo buffet en Cusipata",
            "Bastones de trekking",
            "Guía especialista en rutas de altura"
        ],
        reseñas: [
            { usuario: "Mateo Valdivia", procedencia: "Arequipa, Perú", estrellas: 5, comentario: "Lleven ropa abrigadora porque hace viento en la cima. La comida estuvo buenísima y el guía muy atento.", fecha: "Hace 4 días" },
            { usuario: "Carla Mendoza", procedencia: "Santiago, Chile", estrellas: 4, comentario: "La subida es exigente por la altura, pero el paisaje parece pintado a mano. Totalmente recomendado.", fecha: "Hace 2 semanas" }
        ]
    },
    {
        id: 3,
        destacado: false,
        titulo: "Laguna Humantay y Nevado Salkantay",
        categoria: "Naturaleza",
        zona: "Cusco • Soraypampa",
        altitud: "4,200 m s. n. m.",
        dificultad: "Moderada - Alta",
        duracion: "Full Day (12 hrs)",
        precio: 130,
        tarifas: [
            { tipo: "Turista Nacional", monto: "S/ 130" },
            { tipo: "Turista Extranjero", monto: "S/ 160" }
        ],
        imagen: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
        descripcionCorta: "Descubre las aguas turquesas alimentadas por los glaciares del nevado Humantay rodeado de picos andinos.",
        itinerario: [
            "04:45 AM — Recojo en Cusco y viaje panorámico hacia Mollepata.",
            "07:30 AM — Desayuno continental y continuación en movilidad hasta Soraypampa.",
            "09:00 AM — Ascenso gradual de 1h 30m rodeado de montañas nevadas.",
            "10:45 AM — Ceremonia tradicional andina y tiempo libre frente a la laguna.",
            "01:30 PM — Almuerzo buffet en Mollepata y regreso a Cusco a las 05:30 PM."
        ],
        incluye: [
            "Movilidad turística ida y vuelta",
            "1 desayuno y 1 almuerzo buffet",
            "Bastones de caminata y kit de primeros auxilios",
            "Guía bilingüe certificado"
        ],
        reseñas: [
            { usuario: "Elena Rojas", procedencia: "Trujillo, Perú", estrellas: 5, comentario: "El color turquesa del agua cuando sale el sol es espectacular. Uno de los mejores tours de mi viaje.", fecha: "Hace 5 días" }
        ]
    },
    {
        id: 4,
        destacado: false,
        titulo: "Valle Sagrado VIP: Chinchero, Moray, Maras y Ollantaytambo",
        categoria: "Arqueología",
        zona: "Cusco • Urubamba",
        altitud: "2,870 m s. n. m.",
        dificultad: "Fácil",
        duracion: "Full Day (11 hrs)",
        precio: 165,
        tarifas: [
            { tipo: "Tarifa General con Almuerzo Buffet", monto: "S/ 165" }
        ],
        imagen: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1200&q=80",
        descripcionCorta: "Recorre los andenes circulares de Moray, las Salineras de Maras, el centro textil de Chinchero y Ollantaytambo.",
        itinerario: [
            "07:00 AM — Salida de Cusco hacia Chinchero (centro textil tradicional).",
            "09:30 AM — Visita al laboratorio agrícola inca de andenes circulares en Moray.",
            "11:00 AM — Recorrido por las más de 3,000 pozas de Salineras de Maras.",
            "01:00 PM — Almuerzo buffet novoandino en Urubamba.",
            "02:45 PM — Exploración de la fortaleza de Ollantaytambo y mercado de Pisac."
        ],
        incluye: [
            "Transporte turístico completo",
            "Almuerzo buffet en el Valle Sagrado",
            "Demostración de teñido natural de lana de alpaca",
            "Guía profesional de historia andina"
        ],
        reseñas: [
            { usuario: "Jorge Benavides", procedencia: "Bogotá, Colombia", estrellas: 5, comentario: "Ideal para aclimatarse en Cusco sin caminar tanto. El almuerzo en Urubamba estuvo delicioso.", fecha: "Hace 3 días" }
        ]
    },
    {
        id: 5,
        destacado: false,
        titulo: "Islas Ballestas y Oasis de Huacachina",
        categoria: "Naturaleza",
        zona: "Ica • Paracas",
        altitud: "15 m s. n. m.",
        dificultad: "Fácil",
        duracion: "Full Day (14 hrs)",
        precio: 190,
        tarifas: [
            { tipo: "Tarifa Full Day Todo Incluido", monto: "S/ 190" }
        ],
        imagen: "https://images.unsplash.com/photo-1531968455001-5c5272a41129?auto=format&fit=crop&w=1200&q=80",
        descripcionCorta: "Navega hacia las Islas Ballestas en Paracas para ver fauna marina y vive la adrenalina en las dunas de Huacachina.",
        itinerario: [
            "05:00 AM — Salida en movilidad turística rumbo al sur.",
            "09:00 AM — Paseo en deslizador por Islas Ballestas y vista de El Candelabro.",
            "12:30 PM — Almuerzo y cata en bodega artesanal de piscos y vinos en Ica.",
            "04:00 PM — Paseo en carros areneros (tubulares) y sandboarding al atardecer."
        ],
        incluye: [
            "Transporte turístico ida y vuelta",
            "Deslizador marítimo con chaleco salvavidas",
            "Degustación gratuita de piscos",
            "Tubulares y tablas de sandboarding"
        ],
        reseñas: [
            { usuario: "Valeria Ríos", procedencia: "Lima, Perú", estrellas: 5, comentario: "Vimos lobos marinos y pingüinos muy cerca, y el atardecer en Huacachina fue increíble.", fecha: "Hace 6 días" }
        ]
    },
    {
        id: 6,
        destacado: false,
        titulo: "Expedición Amazónica Reserva Tambopata",
        categoria: "Aventura",
        zona: "Madre de Dios • Puerto Maldonado",
        altitud: "183 m s. n. m.",
        dificultad: "Fácil - Moderada",
        duracion: "3 Días / 2 Noches",
        precio: 790,
        tarifas: [
            { tipo: "Paquete 3D/2N Eco-Lodge", monto: "S/ 790" }
        ],
        imagen: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
        descripcionCorta: "Inmersión en la selva peruana, navegación por el Lago Sandoval, caminata nocturna y avistamiento de guacamayos.",
        itinerario: [
            "Día 1 — Traslado fluvial por el río Madre de Dios hacia el eco-lodge.",
            "Día 2 — Paseo en canoa por el Lago Sandoval y búsqueda de nutrias gigantes.",
            "Día 2 (Noche) — Caminata nocturna guiada para observar fauna amazónica.",
            "Día 3 — Visita a collpa de loros al amanecer y traslado al aeropuerto."
        ],
        incluye: [
            "2 noches en Eco-Lodge amazónico",
            "Alimentación completa (desayuno, almuerzo y cena)",
            "Traslados aeropuerto – río – lodge",
            "Botas de jebe y guía naturalista"
        ],
        reseñas: [
            { usuario: "Andrés Silva", procedencia: "Cusco, Perú", estrellas: 5, comentario: "Una experiencia inolvidable en la selva. Los guías conocen muchísimo sobre flora y fauna.", fecha: "Hace 2 semanas" }
        ]
    }
];

let categoriaActual = "todos";
let misReservas = [];

// Referencias del DOM
const vistaPrincipal = document.getElementById("vistaPrincipal");
const vistaDetalleServicio = document.getElementById("vistaDetalleServicio");
const contenidoDetalleCompleto = document.getElementById("contenidoDetalleCompleto");
const breadcrumbServicio = document.getElementById("breadcrumbServicio");
const btnVolverCatalogo = document.getElementById("btnVolverCatalogo");
const logoInicio = document.getElementById("logoInicio");
const linkCatalogo = document.getElementById("linkCatalogo");

const contenedorServicios = document.getElementById("contenedorServicios");
const botonesFiltro = document.querySelectorAll(".filter-btn");
const inputBusqueda = document.getElementById("inputBusqueda");
const btnBuscar = document.getElementById("btnBuscar");
const dropdownSugerencias = document.getElementById("dropdownSugerencias");
const bannerSugerenciaMachuPicchu = document.getElementById("bannerSugerenciaMachuPicchu");

const btnMisReservas = document.getElementById("btnMisReservas");
const modalReservas = document.getElementById("modalReservas");
const cerrarModalReservas = document.getElementById("cerrarModalReservas");
const listaReservasUsuario = document.getElementById("listaReservasUsuario");
const toast = document.getElementById("toastNotificacion");

// Calcular promedio de estrellas
function calcularPromedio(reseñas) {
    if (reseñas.length === 0) return "Nuevo";
    const suma = reseñas.reduce((acc, r) => acc + r.estrellas, 0);
    return (suma / reseñas.length).toFixed(1);
}

// Renderizar tarjetas del catálogo principal con imágenes
function renderizarServicios() {
    const texto = inputBusqueda.value.toLowerCase().trim();
    contenedorServicios.innerHTML = "";

    const filtrados = serviciosExploraPeru.filter(servicio => {
        const coincideCategoria = categoriaActual === "todos" || servicio.categoria === categoriaActual;
        const coincideTexto = servicio.titulo.toLowerCase().includes(texto) ||
                              servicio.zona.toLowerCase().includes(texto) ||
                              servicio.descripcionCorta.toLowerCase().includes(texto);
        return coincideCategoria && coincideTexto;
    });

    if (filtrados.length === 0) {
        contenedorServicios.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color: var(--texto-gris); padding: 40px;">No encontramos servicios turísticos con ese criterio. Selecciona nuestra sugerencia de <strong>Machu Picchu</strong> arriba.</p>`;
        return;
    }

    filtrados.forEach(servicio => {
        const promedio = calcularPromedio(servicio.reseñas);
        const card = document.createElement("article");
        card.className = servicio.destacado ? "card featured-card" : "card";
        card.innerHTML = `
            <div class="card-img-wrapper">
                <span class="card-tag">${servicio.categoria} • ${servicio.zona.split("•")[0].trim()}</span>
                ${servicio.destacado ? `<span class="card-featured-badge">★ Sugerido</span>` : ""}
                <span class="card-altitude">⛰ ${servicio.altitud}</span>
                <img src="${servicio.imagen}" alt="${servicio.titulo}" loading="lazy">
            </div>
            <div class="card-body">
                <div class="card-meta">
                    <span>⏱ ${servicio.duracion}</span>
                    <span class="rating-star">★ ${promedio} (${servicio.reseñas.length})</span>
                </div>
                <h4 class="card-title">${servicio.titulo}</h4>
                <p class="card-desc">${servicio.descripcionCorta}</p>
                <div class="card-footer">
                    <div class="price">Desde S/ ${servicio.precio} <small>/ turista</small></div>
                    <button class="btn-ver-mas">Ver precios y reseñas →</button>
                </div>
            </div>
        `;

        // Al hacer clic dirige directamente a los datos ordenados del servicio
        card.addEventListener("click", () => irADetalleServicio(servicio.id));
        contenedorServicios.appendChild(card);
    });
}

// DIRIGIR AL TURISTA A LA VISTA DEDICADA CON IMAGEN, PRECIOS, ITINERARIO Y RESEÑAS
function irADetalleServicio(id) {
    const servicio = serviciosExploraPeru.find(s => s.id === id);
    if (!servicio) return;

    dropdownSugerencias.classList.remove("active");
    const promedio = calcularPromedio(servicio.reseñas);

    const tarifasHTML = servicio.tarifas
        .map(t => `
            <div class="price-option">
                <span>${t.tipo}</span>
                <strong>${t.monto}</strong>
            </div>
        `).join("");

    const itinerarioHTML = servicio.itinerario
        .map(paso => `<li>${paso}</li>`)
        .join("");

    const incluyeHTML = servicio.incluye
        .map(item => `<li>✔ ${item}</li>`)
        .join("");

    const reseñasHTML = servicio.reseñas.map(r => `
        <div class="review-item">
            <div class="review-top">
                <span>${r.usuario} <span class="review-origin">• ${r.procedencia}</span></span>
                <span class="rating-star">${"★".repeat(r.estrellas)}${"☆".repeat(5 - r.estrellas)}</span>
            </div>
            <p style="font-size: 0.92rem; color: var(--marron-oscuro); margin: 6px 0;">"${r.comentario}"</p>
            <small style="color: var(--texto-gris);">${r.fecha}</small>
        </div>
    `).join("");

    breadcrumbServicio.textContent = `Explora Perú / ${servicio.categoria} / ${servicio.titulo}`;

    contenidoDetalleCompleto.innerHTML = `
        <div class="detail-container-box">
            <!-- IMAGEN PANORÁMICA DEL SERVICIO -->
            <img src="${servicio.imagen}" alt="${servicio.titulo}" class="detail-hero-img">
            
            <div class="detail-header-info">
                <div>
                    <span class="badge-orange">${servicio.zona}</span>
                    <h2 style="font-size: 1.85rem; color: var(--marron-oscuro); margin-bottom: 6px;">${servicio.titulo}</h2>
                    <p style="color: var(--texto-gris); font-size: 0.96rem;">Calificación promedio: <strong class="rating-star">★ ${promedio} / 5</strong> (${servicio.reseñas.length} reseñas de otras personas)</p>
                </div>
                <div style="text-align: right;">
                    <div class="price" style="font-size: 1.7rem; margin-bottom: 8px;">Desde S/ ${servicio.precio} <small>/ persona</small></div>
                    <button class="btn-primary" onclick="reservarServicio(${servicio.id})">Reservar este Tour</button>
                </div>
            </div>

            <!-- PRECIOS OFICIALES -->
            <div style="margin-bottom: 20px;">
                <h4 style="margin-bottom: 10px; font-size: 1.05rem; color: var(--marron-oscuro);">💰 Precios y Tarifas por Persona</h4>
                <div class="pricing-cards">${tarifasHTML}</div>
            </div>

            <div class="specs-bar">
                <span class="spec-pill">⏱ Duración: ${servicio.duracion}</span>
                <span class="spec-pill">⛰ Altitud máx: ${servicio.altitud}</span>
                <span class="spec-pill">🥾 Dificultad: ${servicio.dificultad}</span>
                <span class="spec-pill">🏷 Categoría: ${servicio.categoria}</span>
            </div>

            <!-- ITINERARIO Y SERVICIOS INCLUIDOS ORDENADOS -->
            <div class="detail-grid-columns">
                <div class="detail-card">
                    <h4>🗺 Itinerario Ordenado por Horas</h4>
                    <ul class="detail-list">${itinerarioHTML}</ul>
                </div>
                <div class="detail-card">
                    <h4>🎒 Servicios Incluidos</h4>
                    <ul class="detail-list">${incluyeHTML}</ul>
                </div>
            </div>

            <!-- RESEÑAS DE OTRAS PERSONAS Y FORMULARIO -->
            <div class="reviews-section">
                <h4 style="margin-bottom: 14px; font-size: 1.2rem;">💬 Reseñas de Otras Personas (${servicio.reseñas.length})</h4>
                <div>${reseñasHTML}</div>

                <form class="review-form" id="formNuevaReseña">
                    <h5 style="margin-bottom: 10px; color: var(--marron-oscuro);">¿Ya realizaste este recorrido? Comparte tu opinión en Explora Perú</h5>
                    <div class="review-form-row">
                        <input type="text" id="nombreTurista" placeholder="Tu nombre completo" required>
                        <input type="text" id="ciudadTurista" placeholder="Tu ciudad o país (ej. Lima, Perú)" required>
                    </div>
                    <div style="margin-bottom: 10px;">
                        <select id="puntuacionTurista">
                            <option value="5">★★★★★ (5 - Excelente experiencia)</option>
                            <option value="4">★★★★☆ (4 - Muy bueno)</option>
                            <option value="3">★★★☆☆ (3 - Bueno)</option>
                            <option value="2">★★☆☆☆ (2 - Regular)</option>
                            <option value="1">★☆☆☆☆ (1 - Malo)</option>
                        </select>
                    </div>
                    <textarea id="comentarioTurista" rows="2" placeholder="Cuéntanos qué te pareció el destino, los precios y el servicio..." required></textarea>
                    <button type="submit" class="btn-primary" style="margin-top: 10px; width: 100%;">Publicar Reseña</button>
                </form>
            </div>
        </div>
    `;

    // Evento para agregar una nueva reseña en vivo
    document.getElementById("formNuevaReseña").addEventListener("submit", function (e) {
        e.preventDefault();
        const nombre = document.getElementById("nombreTurista").value.trim();
        const procedencia = document.getElementById("ciudadTurista").value.trim();
        const estrellas = parseInt(document.getElementById("puntuacionTurista").value);
        const comentario = document.getElementById("comentarioTurista").value.trim();

        servicio.reseñas.unshift({
            usuario: nombre,
            procedencia: procedencia,
            estrellas: estrellas,
            comentario: comentario,
            fecha: "Publicado hace un momento"
        });

        mostrarToast("¡Gracias! Tu reseña ha sido publicada.");
        irADetalleServicio(id);
        renderizarServicios();
    });

    // Ocultar catálogo principal y mostrar la página dedicada al servicio
    vistaPrincipal.classList.add("hidden");
    vistaDetalleServicio.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Volver al catálogo principal
function volverAlInicio() {
    vistaDetalleServicio.classList.add("hidden");
    vistaPrincipal.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

btnVolverCatalogo.addEventListener("click", volverAlInicio);
logoInicio.addEventListener("click", volverAlInicio);
linkCatalogo.addEventListener("click", (e) => {
    if (!vistaDetalleServicio.classList.contains("hidden")) {
        e.preventDefault();
        volverAlInicio();
    }
});

// Al dar clic en la sugerencia destacada de Machu Picchu, dirige directo a sus datos
bannerSugerenciaMachuPicchu.addEventListener("click", () => {
    irADetalleServicio(1);
});

// Mostrar desplegable con Machu Picchu sugerido al hacer clic en el buscador
inputBusqueda.addEventListener("focus", () => {
    dropdownSugerencias.classList.add("active");
});

document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrapper")) {
        dropdownSugerencias.classList.remove("active");
    }
});

// Reservar un servicio turístico
function reservarServicio(id) {
    const servicio = serviciosExploraPeru.find(s => s.id === id);
    if (!servicio) return;

    misReservas.push({
        titulo: servicio.titulo,
        precio: servicio.precio,
        duracion: servicio.duracion
    });

    btnMisReservas.textContent = `Mis Reservas (${misReservas.length})`;
    mostrarToast(`✅ Agregado a Mis Reservas: ${servicio.titulo}`);
}

// Mostrar lista de reservas del usuario
btnMisReservas.addEventListener("click", () => {
    if (misReservas.length === 0) {
        listaReservasUsuario.innerHTML = `<p style="color: var(--texto-gris); padding: 15px 0;">Aún no has agregado ningún servicio turístico a tus reservas.</p>`;
    } else {
        const total = misReservas.reduce((acc, r) => acc + r.precio, 0);
        listaReservasUsuario.innerHTML = misReservas.map(r => `
            <div class="reserva-item">
                <div>
                    <strong>${r.titulo}</strong>
                    <div style="font-size: 0.82rem; color: var(--texto-gris);">${r.duracion}</div>
                </div>
                <div style="font-weight: 700; color: var(--naranja-acento);">Desde S/ ${r.precio}</div>
            </div>
        `).join("") + `
            <div style="text-align: right; margin-top: 14px; font-size: 1.1rem; font-weight: 700;">
                Total estimado: S/ ${total}
            </div>
        `;
    }
    modalReservas.classList.add("active");
});

// Notificación visual
function mostrarToast(mensaje) {
    toast.textContent = mensaje;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
}

// Filtros por categoría
botonesFiltro.forEach(btn => {
    btn.addEventListener("click", () => {
        botonesFiltro.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        categoriaActual = btn.dataset.categoria;
        renderizarServicios();
    });
});

// Búsqueda en tiempo real
btnBuscar.addEventListener("click", () => {
    dropdownSugerencias.classList.remove("active");
    renderizarServicios();
});
inputBusqueda.addEventListener("keyup", renderizarServicios);

// Cerrar modal de reservas
cerrarModalReservas.addEventListener("click", () => modalReservas.classList.remove("active"));
modalReservas.addEventListener("click", (e) => {
    if (e.target === modalReservas) modalReservas.classList.remove("active");
});

// Inicializar catálogo
renderizarServicios();