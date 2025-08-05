// Funcionalidad del carrusel
let diapositivaActual = 0;
const diapositivas = document.querySelectorAll(".diapositivaCarrusel");
const totalDiapositivas = diapositivas.length;

function mostrarDiapositiva(indice) {
  diapositivas.forEach((diapositiva) => diapositiva.classList.remove("activa"));
  diapositivas[indice].classList.add("activa");
}

function siguienteDiapositiva() {
  diapositivaActual = (diapositivaActual + 1) % totalDiapositivas;
  mostrarDiapositiva(diapositivaActual);
}

function iniciarCarrusel() {
  setInterval(() => {
    siguienteDiapositiva();
  }, 3000);
}

// Función de navegación para las tarjetas de servicios
function navegarASeccion(seccion) {
  console.log("Navegando a:", seccion);
  alert("Ir a sección: " + seccion.replace("-", " "));
}

// Funcionalidad del menú desplegable
function crearMenuDesplegable() {
  // Crear superposición
  const superposicion = document.createElement("div");
  superposicion.className = "superposicionMenu";
  superposicion.id = "superposicionMenu";

  // Crear menú desplegable
  const menuDesplegable = document.createElement("div");
  menuDesplegable.className = "menuDesplegable";
  menuDesplegable.id = "menuDesplegable";

  // Contenido del menú
  menuDesplegable.innerHTML = `
    <button class="cerrarMenu" id="cerrarMenu">
      <span class="material-symbols-outlined">close</span>
    </button>
    <div class="encabezadoMenu">
      <h3 class="tituloMenu">Menú Principal</h3>
    </div>
    <div class="contenidoMenu">
      <a href="#inicio" class="elementoMenu">🏠 Inicio</a>
      <a href="#inicio" class="elementoMenu"><span class="material-symbols-outlined">
login
</span> Login</a>
      <a href="#nosotros" class="elementoMenu">📜๋࣭ Nuestra Historia</a>
      <a href="#ciclo-basico" class="elementoMenu">💻🧪⚙️ Expotex</a>
      <a href="#noticias" class="elementoMenu">📰 Noticias</a>
      <a href="#inscripciones" class="elementoMenu">📝 Inscripciones y Documentos</a>
      <a href="#contacto" class="elementoMenu">📞 Contacto</a>
    </div>
  `;

  // Añadir al body
  document.body.appendChild(superposicion);
  document.body.appendChild(menuDesplegable);
}

function alternarMenu() {
  const superposicion = document.getElementById("superposicionMenu");
  const menuDesplegable = document.getElementById("menuDesplegable");

  if (superposicion && menuDesplegable) {
    superposicion.classList.toggle("activo");
    menuDesplegable.classList.toggle("activo");

    // Prevenir scroll del body cuando el menú está abierto
    if (menuDesplegable.classList.contains("activo")) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }
}

function cerrarMenu() {
  const superposicion = document.getElementById("superposicionMenu");
  const menuDesplegable = document.getElementById("menuDesplegable");

  if (superposicion && menuDesplegable) {
    superposicion.classList.remove("activo");
    menuDesplegable.classList.remove("activo");
    document.body.style.overflow = "auto";
  }
}

// Inicializar cuando se carga la página
document.addEventListener("DOMContentLoaded", function () {
  console.log("Página cargada - Iniciando carrusel");
  iniciarCarrusel();

  // Crear menú desplegable
  crearMenuDesplegable();

  // Event listeners para el menú
  const botonMenu = document.querySelector(".botonMenu");
  if (botonMenu) {
    botonMenu.addEventListener("click", alternarMenu);
  }

  // Event listener para cerrar menú con superposición
  document.addEventListener("click", function (e) {
    if (e.target.id === "superposicionMenu") {
      cerrarMenu();
    }

    if (e.target.id === "cerrarMenu" || e.target.closest("#cerrarMenu")) {
      cerrarMenu();
    }
  });

  // Event listener para los elementos del menú
  document.addEventListener("click", function (e) {
    if (e.target.classList.contains("elementoMenu")) {
      e.preventDefault();
      const href = e.target.getAttribute("href");
      console.log("Navegando a:", href);

      // Aquí puedes agregar la lógica de navegación
      if (href === "#noticias") {
        document.querySelector(".seccionNoticias").scrollIntoView({
          behavior: "smooth",
        });
      } else if (href === "#inicio") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      // Agregar más casos según necesites

      cerrarMenu();
    }
  });

  // Cerrar menú con tecla Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      cerrarMenu();
    }
  });
});

// Funcionalidad noticias
const noticias = [
  {
    titulo: "Noticia 1",
    texto:
      "Toda la informacion de noticia 1 absdbnfankndbihghihibrbhigbiahbhihibbfhhgfhbghigahghbugbhfgbhbhfhbahb fhhbisghzgnjjniegnhiseingihb bhuberyu5u4ty8ty8egy8t0yb83ty83eyu8",
  },
  {
    titulo: "Noticia 2",
    texto:
      "Toda la informacion de noticia 2 absdbnfankndbihghihibrbhigbiahbhihibbfhhgfhbghigahghbugbhfgbhbhfhbahb fhhbisghzgnjjniegnhiseingihb bhuberyu5u4ty8ty8egy8t0yb83ty83eyu8",
  },
  {
    titulo: "Noticia 3",
    texto:
      "Toda la informacion de noticia 3 absdbnfankndbihghihibrbhigbiahbhihibbfhhgfhbghigahghbugbhfgbhbhfhbahb fhhbisghzgnjjniegnhiseingihb bhuberyu5u4ty8ty8egy8t0yb83ty83eyu8",
  },
  {
    titulo: "Noticia 4",
    texto:
      "Toda la informacion de noticia 4 absdbnfankndbihghihibrbhigbiahbhihibbfhhgfhbghigahghbugbhfgbhbhfhbahb fhhbisghzgnjjniegnhiseingihb bhuberyu5u4ty8ty8egy8t0yb83ty83eyu8",
  },
];

const contenedorDesplazamiento = document.getElementById(
  "contenedorDesplazamiento"
);

document.addEventListener("DOMContentLoaded", () => {
  for (let i in noticias) {
    const contenidoNoticias = document.createElement("div");
    contenidoNoticias.classList.add("contenidoNoticias");

    const titulo = document.createElement("h3");
    titulo.textContent = noticias[i]["titulo"];

    const texto = document.createElement("p");
    texto.textContent = `${noticias[i]["texto"]}`;
    texto.classList.add("textoNoticia");
    titulo.classList.add("textoNoticia");

    contenidoNoticias.appendChild(titulo);
    contenidoNoticias.appendChild(texto);

    contenedorDesplazamiento.appendChild(contenidoNoticias);

    contenidoNoticias.addEventListener("click", function () {
      const nuevaNoticiaDesplegable = contenidoNoticias.cloneNode(true);

      nuevaNoticiaDesplegable.classList.add("desplegable");
      const contenedorDesplegable = document.createElement("div");

      contenedorDesplegable.classList.add("contenedorDesplegable");

      document.body.appendChild(contenedorDesplegable);
      contenedorDesplegable.appendChild(nuevaNoticiaDesplegable);

      nuevaNoticiaDesplegable.addEventListener("click", function () {
        document.body.removeChild(contenedorDesplegable);
        contenedorDesplegable.classList.remove("contenedorDesplegable");
      });
    });
  }
});
