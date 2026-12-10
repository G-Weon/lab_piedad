//mapa
const tienda = {
    nombre: "Laboratorio Clínico La Piedad",
    direccion: "Zempoala 1, Vértiz Narvarte, Benito Juárez, 03600 Ciudad de México, CDMX",
    horario: "Lunes a viernes, 7:00 a 20:00. Sabado, 7:00 a 17:00",
    lat: 19.382798180807765,
    lng: -99.14953544498667,
    foto: "imagen/fachada.jpg"
};

const esMovil = window.matchMedia("(max-width: 768px)").matches;

const urlRuta = "https://www.google.com/maps/dir/?api=1&destination="
    + encodeURIComponent(tienda.lat + "," + tienda.lng)
    + "&travelmode=driving";

const contenido = `
    <h2>${tienda.nombre}</h2>
    <img class="foto-tienda" src="${tienda.foto}" alt="Fachada de la tienda" onerror="this.style.display='none'">
    <p>${tienda.direccion}</p>
    <p>${tienda.horario}</p>
    <a class="btn-llegar" href="${urlRuta}" target="_blank" rel="noopener noreferrer">Cómo llegar</a>
`;

function crearMapa(idContenedor, opciones = {}) {
    const contenedor = document.getElementById(idContenedor);
    if (!contenedor) return;

    const ubicacion = [tienda.lat, tienda.lng];

    const mapa = L.map(contenedor, {
        tap: false 
    }).setView(ubicacion, 16);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a>'
    }).addTo(mapa);

    const marcador = L.marker(ubicacion, {
        title: tienda.nombre,
        alt: "Ubicación del laboratorio"
    }).addTo(mapa);

    marcador.bindPopup(contenido, {
        maxWidth: opciones.anchoPopup || (esMovil ? 210 : 280),
        closeOnClick: !opciones.fijarPopup,
        autoClose: !opciones.fijarPopup
    });

    marcador.on("click", () => {
        marcador.openPopup();
    });

    if (opciones.abrirPopup) {
        marcador.openPopup();
    }
    setTimeout(() => {
        mapa.invalidateSize();
        if (opciones.abrirPopup) {
            marcador.openPopup();
        }
    }, 350);
}

crearMapa("mapa", { abrirPopup: true });


//Para footer
const mapaFooter = L.map("mapa-footer").setView([tienda.lat, tienda.lng], 16);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(mapaFooter);

const marcadorFooter = L.marker([tienda.lat, tienda.lng], {
    title: tienda.nombre
}).addTo(mapaFooter);

marcadorFooter.bindPopup(`
    <h2>Laboratorio La Piedad</h2>
    <p>Zempoala 1, Vértiz Narvarte</p>
    <p>Lunes a viernes 7:00 a 20:00</p>
    <a class="btn-llegar" href="${urlRuta}" target="_blank" rel="noopener noreferrer">Cómo llegar</a>
`, {
    maxWidth: 320,
    autoPanPadding: [10, 10],
    closeOnClick: false,
    autoClose: false
});

marcadorFooter.openPopup();
marcadorFooter.off("click");
marcadorFooter.on("click", () => marcadorFooter.openPopup());