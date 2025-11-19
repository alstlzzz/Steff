
const productos = [
  {
    id: 1,
    nombre: "Limpiador Facial Suave",
    precio: 199,
    img: "/img/productos/limpiador.jpg",
    descripcion: "Limpia tu rostro sin resecarlo, ideal para piel sensible."
  },
  {
    id: 2,
    nombre: "Protector Solar SPF 50",
    precio: 249,
    img: "/img/productos/protector.jpg",
    descripcion: "Protección ligera de uso diario, acabado no graso."
  },
  {
    id: 3,
    nombre: "Serum Ácido Hialurónico",
    precio: 299,
    img: "/img/productos/serum.jpg",
    descripcion: "Hidrata profundamente y mejora la elasticidad de la piel."
  },
   {
    id: 4,
    nombre: "Tónico Refrescante",
    precio: 179,
    img: "/img/productos/tonico.jpg",
    descripcion: "Equilibra el pH y refresca la piel al instante."
  },
  {
    id: 5,
    nombre: "Crema Hidratante de Noche",
    precio: 329,
    img: "/img/productos/crema.jpg",
    descripcion: "Nutrición profunda para despertar con la piel suave y luminosa."
  },
  {
    id: 6,
    nombre: "Mascarilla Detox",
    precio: 249,
    img: "/img/productos/mascarilla.jpg",
    descripcion: "Elimina impurezas y mejora la textura de la piel."
  }
];

const numeroWhatsApp = "529681184381";

const container = document.getElementById("productosContainer");

productos.forEach(p => {
  const card = document.createElement("div");
  card.classList.add("producto");

  card.innerHTML = `
    <img src="${p.img}" alt="${p.nombre}">
    <h3>${p.nombre}</h3>
    <p class="desc">${p.descripcion}</p>
    <p class="precio">$${p.precio} MXN</p>
    <a 
      class="btn-comprar"
      target="_blank"
      href="https://wa.me/${numeroWhatsApp}?text=Hola!%20Quiero%20comprar%20el%20producto:%20${encodeURIComponent(p.nombre)}"
    >
      Comprar
    </a>
  `;

  container.appendChild(card);
});
// Seleccionamos el contenedor del carrusel
const carousel = document.querySelector(".products-carousel");

// Velocidad del carrusel (en milisegundos)
const speed = 20;

let scrollInterval;

// Función para iniciar el movimiento automático
function startCarousel() {
  scrollInterval = setInterval(() => {
    carousel.scrollLeft += 1;

    // Si llega al final, vuelve al inicio
    if (carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth) {
      carousel.scrollLeft = 0;
    }
  }, speed);
}

// Pausar cuando el usuario hace click
carousel.addEventListener("mousedown", () => {
  clearInterval(scrollInterval);
});

// Pausar cuando el mouse esté encima
carousel.addEventListener("mouseover", () => {
  clearInterval(scrollInterval);
});

// Reanudar cuando el mouse salga
carousel.addEventListener("mouseout", () => {
  startCarousel();
});

// Iniciar al cargar la página
startCarousel();
