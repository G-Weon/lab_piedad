//Variables 
const modal = document.getElementById("modal-info1");
const titulo = document.getElementById("modal-title");
const contenedorDescripcion = document.getElementById("modal-description"); 
const botonCerrar = document.getElementById("modal-close");
const botonEspecialidad = document.getElementById("botonUltra");
const botonEspecialidadRX= document.getElementById("botonRX");
const botonEspecialidadBG= document.getElementById("botonBG");
const botonEspecialidadQC = document.getElementById("botonQC");
const botonEspecialidadINM= document.getElementById("botonINM");
const botonEspecialidadPST = document.getElementById("botonPST");
const botonEspecialidadPF = document.getElementById("botonPF");
const botonEspecialidadPR = document.getElementById("botonPR");
const botonEspecialidadTX = document.getElementById("botonTX");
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
            {nombre:"Prostático", imagen: "imagen/estdImagen/ultrasonido-prostatico.jpg"},
            {nombre:"Abdomen superior", imagen: "imagen/estdImagen/ultrasonidoAbdomensuperior.jpg"},
            {nombre:"Abdomen inferior", imagen: "imagen/estdImagen/abdomen_inferior.jpg"},
            {nombre:"Abdomen completo", imagen: "imagen/estdImagen/ultrasonido-abdominal-completo.jpg"},
        ]
    },
    
    rayosX:{
        nombre: "Rayos X",
        estudios:[
            {nombre: "Cráneo", imagen: "imagen/rx/rxhead.jpg"},
            {nombre: "Senos para nasales", imagen: "imagen/rx/nariz.jpg"},
            {nombre: "Perfilograma", imagen: "imagen/rx/perfil.jpeg"},
            {nombre: "Columna cervical", imagen: "imagen/rx/cervical.jpg"},
            {nombre: "Columna dorsal", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Columna lumbar", imagen: "imagen/rx/lumbar.jpg"},
            {nombre: "Sacrococcígea", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Tele de tórax", imagen: "imagen/rx/tele.jpeg"},
            {nombre: "Tórax óseo", imagen: "imagen/rx/pecho.png"},
            {nombre: "Brazo", imagen: "imagen/rx/brazo.jpg"},
            {nombre: "Antebrazo", imagen: "imagen/rx/antebrazo.jpg"},
            {nombre: "Codo", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Mano", imagen: "imagen/rx/mano.jpg"},
            {nombre: "Muñeca", imagen: "imagen/rx/muñeca.webp"},
            {nombre: "Pelvis", imagen: "imagen/rx/pelvis.jpg"},
            {nombre: "Cadera", imagen: "imagen/rx/cadera.jpg"},
            {nombre: "Rodilla", imagen: "imagen/rx/rodilla.jpg"},
            {nombre: "Tobillo", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Pie", imagen: "imagen/rx/tobillo.jpg"},
            {nombre: "Radiometría de miembros pélvicos", imagen: "imagen/rx/radio.jpg"},
        ]
    },
    BG: {
        nombre: "Bacteriologia",
        estudios:[
            {nombre:"Urocultivo", imagen: "imagen/bg/orina.jpg"},
            {nombre:"Cultivo faríngeo", imagen: "imagen/bg/garganta.jpg"},
            {nombre:"Coprocultivo", imagen: "imagen/bg/copro.jpg"},
            {nombre:"Cultivo vaginal", imagen: "imagen/bg/vaginal.jpg"},
            {nombre:"Espermocultivo", imagen: "imagen/bg/esperma.jpg"},
        ]
    },
        QC:{
        nombre: "Química clínica",
    estudios:[
            {nombre: "Química sanguínea 3 elementos", imagen: "imagen/qclin/3.jpg"},
            {nombre: "Química sanguínea 6 elementos", imagen: "imagen/qclin/6.jpg"},
            {nombre: "Química sanguínea 12 elementos", imagen: "imagen/qclin/12.jpg"},
            {nombre: "Química sanguínea 24 elementos", imagen: "imagen/qclin/35.jpg"},
            {nombre: "Química sanguínea 28 elementos", imagen: "imagen/qclin/35.jpg"},
            {nombre: "Química sanguínea 35 elementos", imagen: "imagen/qclin/35.jpg"},
        ]
    },
     INM:{
        nombre: "Inmunología",
        estudios:[
            {nombre: "Grupo sanguíneo y Rh", imagen: "imagen/inm/grupo.png"},
            {nombre: "VDRL", imagen: "imagen/inm/vdrl.jpg"},
            {nombre: "VIH", imagen: "imagen/inm/vih.jpg"},
            {nombre: "Anticuerpos antihepatitis", imagen: "imagen/inm/anti.jpg"},
            {nombre: "Reacciones febriles", imagen: "imagen/inm/bacterias.jpg"},
            {nombre: "Prueba de embarazo", imagen: "imagen/inm/pemba.jpg"},
            {nombre: "Factor reumatoide", imagen: "imagen/inm/reuma.jpg"},
        ]
    },
        PST:{
        nombre: "Parasitología",
        estudios:[
            {nombre: "Coproparasitoscópico (CPS 3)", imagen: "imagen/bg/copro.jpg"},
            {nombre: "Coprológico", imagen: "imagen/bg/copro.jpg"},
            {nombre: "Sangre oculta en heces", imagen: "imagen/inm/grupo.png"},
            {nombre: "Uroanálisis", imagen: "imagen/bg/orina.jpg"},
        ]
    },
        PF:{
        nombre: "Perfiles",
        estudios:[
            {nombre: "Preoperatorio", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Diabético", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Ginecológico hormonal", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Tiroideo", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Hepático", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Transmisión sexual (ETS)", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Escolar", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Prenatal", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Renal", imagen: "imagen/estdImagen/prueba1.webp"},
        ]
    },
        PR:{
        nombre: "Pruebas Rápidas",
        estudios:[
            {nombre: "Embarazo", imagen: "imagen/inm/pemba.jpg"},
            {nombre: "VIH", imagen: "imagen/inm/vih.jpg"},
            {nombre: "COVID", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Influenza", imagen: "imagen/inm/bacterias.jpg"},        
        ]
    },
        TX:{
        nombre: "Toxicología",
        estudios:[
            {nombre: "Cannabinoides", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Cocaína", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Metanfetaminas", imagen: "imagen/estdImagen/prueba1.webp"},        
        ]
    },
}
const especialidadesExtra = {
    ultrasonido: {
        nombre: "Ultrasonido Especial",
        estudiosExtra: [
            {nombre: "Transfontanelar", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Doppler carotídeo y vertebral", imagen: "imagen/ultraExtra/DOPCAR.jpg"},
            {nombre: "Doppler arterial de miembro superior", imagen: "imagen/ultraExtra/dopplerart.jpeg"},
            {nombre: "Doppler venoso de miembro superior", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Doppler arterial de miembro inferior", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Doppler venoso de miembro inferior", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Doppler hepático", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Doppler esplénico", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Doppler renal", imagen: "imagen/estdImagen/prueba1.webp"},
            {nombre: "Musculoesquelético", imagen: "imagen/ultraExtra/musculoesq.jpg"},
            {nombre: "Obstétrico 4D", imagen: "imagen/ultraExtra/obs4d.jpg"},
            {nombre: "Obstétrico con marcadores cromosómicos", imagen: "imagen/ultraExtra/fetalcromo.jpg"},
            {nombre: "Obstétrico estructural", imagen: "imagen/ultraExtra/obsestruc.jpg"},
            {nombre: "Obstétrico del 1er trimestre (11-13 sdg)", imagen: "imagen/ultraExtra/ultrafet1.jpg"},
        ]},
    rayosX:{
        nombre: "RX con Contrastre",
        estudiosExtra:[
            {nombre: "Histerosalpingografia", imagen: "imagen/rx/histero.png"},   
        ]},

}

const TELEFONO_LAB = "5513582029";

function enviarWhatsApp(textoMensaje) {
    const mensajeCodificado = encodeURIComponent(textoMensaje);
    const url = `https://wa.me/${TELEFONO_LAB}?text=${mensajeCodificado}`;
    window.open(url, "_blank");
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

        li.addEventListener("click", () => {
            enviarWhatsApp(`Hola, quiero más información sobre ${info.nombre}: ${element.nombre}`);
            modal.close();
        });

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

            li.addEventListener("click", () => {
                enviarWhatsApp(`Hola, quiero más información sobre ${infoExtra.nombre}: ${element.nombre}`);
                modal.close();
            });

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
botonEspecialidadBG.addEventListener("click", () => {
    abrirModal("BG");
});
botonEspecialidadQC.addEventListener("click", () => {
    abrirModal("QC");
});
botonEspecialidadINM.addEventListener("click", () => {
    abrirModal("INM");
});

botonEspecialidadPST.addEventListener("click", () => {
    abrirModal("PST");
});

botonEspecialidadPF.addEventListener("click", () => {
    abrirModal("PF");
});
botonEspecialidadPR.addEventListener("click", () => {
    abrirModal("PR");
});

botonEspecialidadTX.addEventListener("click", () => {
    abrirModal("TX");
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