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
            "Tejidos blandos",
            "Cuello",
            "Tiroides",
            "Mamario",
            "Hígado y vesícula biliar",
            "Páncreas",
            "Bazo",
            "Renal",
            "Apéndice",
            "Vesical pre y postmiccional",
            "Pélvico (útero y ovarios)",
            "Prostático (Vesicoprostático con medición de orina residual)",
            "Abdomen superior",
            "Abdomen inferior",
            "Abdomen completo"
        ]
    },
    rayosX:{
        nombre: "Rayos X",
        estudios:[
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
        ]
    },
    electro: {
        nombre: "Electrocardiograma",
        estudios:[
            "Electrocardiograma",
        ]
    },
        estLab:{
        nombre: "Estudios de laboratorio",
    estudios:[
            "Urocultivo",
            "Cultivo faríngeo",
            "Coprocultivo",
            "Cultivo vaginal",
            "Espermocultivo",
        ]
    },
     papa:{
        nombre: "Papanicolaou",
        estudios:[
            "Papanicolaou",
        ]
    },
        den:{
        nombre: "Densitometría",
        estudios:[
            "Densitometría",
        ]
    },
        colpo:{
        nombre: "Colposcopia",
        estudios:[
            "Densitometría",
        ]
    },
        espi:{
        nombre: "Espirometría",
        estudios:[
            "Densitometría",
        ]
    },
        endo:{
        nombre: "Endoscopia/Colonoscopia",
        estudios:[
            "Densitometría",
        ]
    },
        zombi:{
        nombre: "PCR COVID-19",
        estudios:[
            "Densitometría",
        ]
    }
}
//(clave) es el parametro que se le ingresa, en este caso el nombre de la variable de la especialidad
function abrirModal(clave) {
    const info = especialidades[clave];
    titulo.textContent =info.nombre;
        contenedorDescripcion.innerHTML = "";
        const ul = document.createElement("ul");
            ul.classList.add("bloques-estudios");

        
        info.estudios.forEach(element => {
            const li = document.createElement("li");
            li.classList.add("items-estudios");
            li.textContent = element;
                ul.appendChild(li);    
        });
        contenedorDescripcion.appendChild(ul);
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