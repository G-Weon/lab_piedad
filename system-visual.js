//Variables 
const modal = document.getElementById("modal-info1");
const titulo = document.getElementById("modal-title");
const contenedorDescripcion = document.getElementById("modal-description"); 
const botonCerrar = document.getElementById("modal-close");
const botonEspecialidad = document.getElementById("botonUltra");
const botonEspecialidadRX= document.getElementById("botonRX");
const botonEspecialidadEC= document.getElementById("botonEC");
const botonEspecialidadEL = document.getElementById("botonEL");
const botonEspecialidadPP= document.getElementById("botonPP");
const botonEspecialidadDen = document.getElementById("botonDen");
const botonEspecialidadColpo = document.getElementById("botonColpo");
const botonEspecialidadEspi = document.getElementById("botonEspi");
const botonEspecialidadEndoCol = document.getElementById("botonEndoCol");
const botonEspecialidadZombi = document.getElementById("botonZombi");
/*const botonWhats = ('')*/

//Control de main_bar 
const cabecera = document.getElementById('logf');
function ajustarMargen() {
  document.documentElement.style.setProperty('--alto-cabecera', cabecera.offsetHeight + 'px');
}
ajustarMargen();
window.addEventListener('resize', ajustarMargen);
window.addEventListener('load', ajustarMargen);


//Catalago


const especialidades = {
    ultrasonido:{
        nombre: "Ultrasonido",
        estudios: [
            {nombre:"Tejidos blandos", imagen: "imagen/estdImagen/tejidosblandos.jpeg"},
            {nombre:"Cuello", imagen: "imagen/estdImagen/ultrasonidocuello.jpg"},
            {nombre:"Tiroides", imagen: "imagen/estdImagen/tiroides.jpeg"},
            {nombre:"Mamario", imagen: "imagen/estdImagen/ultrasonidomamario.jpg"},
            {nombre:"Hígado y vesícula biliar", imagen: "imagen/estdImagen/ultrasonidovesiculahigado.jpeg"},
            {nombre:"Páncreas", imagen: "imagen/estdImagen/ultrasonidopancreas.jpeg"},
            {nombre:"Bazo", imagen: "imagen/estdImagen/ultrasonidobazo.jpeg"},
            {nombre:"Renal", imagen: "imagen/estdImagen/ultrasonido-renal.jpg"},
            {nombre:"Apéndice", imagen: "imagen/estdImagen/ultrasonidoapendice.jpg"},
            {nombre:"Vesical pre y postmiccional", imagen: "imagen/estdImagen/Vesicalpreypostmiccional.jpg"},
            {nombre:"Pélvico (útero y ovarios)", imagen: "imagen/estdImagen/pelvico.jpg"},
            {nombre:"Prostático (Vesicoprostático con medición de orina residual)", imagen: "imagen/estdImagen/ultrasonido-prostatico.jpg"},
            {nombre:"Abdomen superior", imagen: "imagen/estdImagen/ultrasonidoAbdomensuperior.jpg"},
            {nombre:"Abdomen inferior", imagen: "imagen/estdImagen/abdomen_inferior.jpg"},
            {nombre:"Abdomen completo", imagen: "imagen/estdImagen/ultrasonido-abdominal-completo.jpg"},
        ]
    },
    
    rayosX:{
        nombre: "Rayos X",
        estudios:[
            /*
            "Cráneo", 
            "Senos para nasales",
            "Perfilograma",
            "Columna cervical",
            "Columna dorsal",
            "Columna lumbar",
            "Sacrococcígea",
            "Tele de tórax", 
            "Tórax óseo", 
            "Brazo",
            "Antebrazo",
            "Codo",
            "Mano",
            "Muñeca", 
            "Pelvis",
            "Cadera",
            "Rodilla",
            "Tobillo",
            "Pie",
            "Radiometría de miembros pélvicos",
            "Histerosalpingografia",
            */
           
            {nombre:"Tejidos blandos", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Cuello", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Tiroides", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Mamario", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Hígado y vesícula biliar", imagen: "imagen/estdImagen/prueba1.webp"},
        ]
    },
    electro: {
        nombre: "Electrocardiograma",
        estudios:[
            {nombre:"Tejidos blandos", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Cuello", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Tiroides", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Mamario", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Hígado y vesícula biliar", imagen: "imagen/estdImagen/prueba1.webp"},
        ]
    },
        estLab:{
        nombre: "Estudios de laboratorio",
    estudios:[
            {nombre:"Tejidos blandos", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Cuello", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Tiroides", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Mamario", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Hígado y vesícula biliar", imagen: "imagen/estdImagen/prueba1.webp"},
        ]
    },
     papa:{
        nombre: "Papanicolaou",
        estudios:[
            {nombre:"Tejidos blandos", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Cuello", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Tiroides", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Mamario", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Hígado y vesícula biliar", imagen: "imagen/estdImagen/prueba1.webp"},
        ]
    },
        den:{
        nombre: "Densitometría",
        estudios:[
            {nombre:"Tejidos blandos", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Cuello", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Tiroides", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Mamario", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre:"Hígado y vesícula biliar", imagen: "imagen/estdImagen/prueba1.webp"},{nombre:"Tejidos blandos", imagen: "imagen/estdImagen/prueba1.webp"},
        ]
    },
        colpo:{
        nombre: "Colposcopia",
        estudios:[
                        {nombre:"Cuello", imagen: "imagen/estdImagen/prueba1.webp"},
        ]
    },
        espi:{
        nombre: "Espirometría",
        estudios:[
                        {nombre:"Tiroides", imagen: "imagen/estdImagen/prueba1.webp"},
        ]
    },
        endo:{
        nombre: "Endoscopia/Colonoscopia",
        estudios:[
                        {nombre:"Mamario", imagen: "imagen/estdImagen/prueba1.webp"},
        ]
    },
        zombi:{
        nombre: "PCR COVID-19",
        estudios:[
                        {nombre:"Hígado y vesícula biliar", imagen: "imagen/estdImagen/prueba1.webp"},
        ]
    }
}
const especialidadesExtra = {
    ultrasonido: {
        nombre: "Ultrasonido Especial",
        estudiosExtra: [
            {nombre: "Transfontanelar", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Doppler carotídeo y vertebral", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Doppler arterial de miembro superior", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Doppler venoso de miembro superior", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Doppler arterial de miembro inferior", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Doppler venoso de miembro inferior", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Doppler hepático", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Doppler esplénico", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Doppler renal", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Musculoesquelético (hombro, rodilla, tobillo, mano, muñeca, glúteo, muslo...)", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Obstétrico 4D", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Obstétrico con marcadores cromosómicos", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Obstétrico estructural", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Obstétrico del 1er trimestre (11-13 sdg)", imagen: "imagen/estdImagen/prueba1.webp"},
        ]
    },
}
function abrirModal(clave) {
    const info = especialidades[clave];
    titulo.textContent = info.nombre;
    contenedorDescripcion.innerHTML = "";

    const ul = document.createElement("ul");
    ul.classList.add("bloques-estudios");

    info.estudios.forEach(element => {
        const li = document.createElement("li");
        li.classList.add("items-estudios");

        const img = document.createElement("img");
        img.src = element.imagen;
        img.alt = element.nombre;

        const span = document.createElement("span");
        span.textContent = element.nombre;

        li.appendChild(img);
        li.appendChild(span);
        ul.appendChild(li);
    });

    contenedorDescripcion.appendChild(ul);

    const infoExtra = especialidadesExtra[clave];

    if (infoExtra) {
        const nuevaSeccion = document.createElement("div");
        nuevaSeccion.classList.add("nueva-seccion");

        const subtitulo = document.createElement("h3");
        subtitulo.classList.add("subtitulo-estudios");
        subtitulo.textContent = infoExtra.nombre;
        nuevaSeccion.appendChild(subtitulo);

        const ulExtra = document.createElement("ul");
        ulExtra.classList.add("bloques-estudios");

        infoExtra.estudiosExtra.forEach(element => {
            const li = document.createElement("li");
            li.classList.add("items-estudios");

            const img = document.createElement("img");
            img.src = element.imagen;
            img.alt = element.nombre;

            const span = document.createElement("span");
            span.textContent = element.nombre;

            li.appendChild(img);
            li.appendChild(span);
            ulExtra.appendChild(li);
        });

        nuevaSeccion.appendChild(ulExtra);
        contenedorDescripcion.appendChild(nuevaSeccion);
    }

    modal.showModal();
}

botonEspecialidad.addEventListener("click", () => {
    abrirModal("ultrasonido");
});
botonEspecialidadRX.addEventListener("click", () => {
    abrirModal("rayosX");
});
botonEspecialidadEC.addEventListener("click", () => {
    abrirModal("electro");
});
botonEspecialidadEL.addEventListener("click", () => {
    abrirModal("estLab");
});
botonEspecialidadPP.addEventListener("click", () => {
    abrirModal("papa");
});

botonEspecialidadDen.addEventListener("click", () => {
    abrirModal("den");
});

botonEspecialidadColpo.addEventListener("click", () => {
    abrirModal("colpo");
});
botonEspecialidadEspi.addEventListener("click", () => {
    abrirModal("espi");
});

botonEspecialidadEndoCol.addEventListener("click", () => {
    abrirModal("endo");
});

botonEspecialidadZombi.addEventListener("click", () => {
    abrirModal("zombi");
});
// Cerrar el modal
botonCerrar.addEventListener("click", () => {
    modal.close();
});
//experimental (investigar que es esto)


//Configuración del carrusel

if (typeof Swiper !== "undefined") {

    // Inicializamos Swiper sobre el contenedor principal
    const carrusel = new Swiper(".class-wrapper", {

        // MODIFICACIÓN: orientación horizontal
        direction: "horizontal",

        // Permite regresar a la primera promoción
        // después de llegar a la última
        loop: true,

        centeredSlides:true,

        // Cantidad de diapositivas visibles
    
    // MODIFICACIÓN: configuración adaptable
breakpoints: {

    // Celulares pequeños
    0: {
        slidesPerView: 1,
        spaceBetween: 10,
    },

    // Celulares grandes y tablets pequeñas
    480: {
        slidesPerView: 1,
        spaceBetween: 15,
    },

    // Tablets
    768: {
        slidesPerView: 1,
        spaceBetween: 20,
    },

    // Computadoras
    1024: {
        slidesPerView: 1,
        spaceBetween: 20,
    }

},

        spaceBetween: 16,

        autoplay: {
            delay: 2000, // Espera 3 segundos
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        },

        // Paginación mediante puntos
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },

        // Botones para avanzar y retroceder
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },

    });
} else {
    console.error("Swiper no está disponible.");
}