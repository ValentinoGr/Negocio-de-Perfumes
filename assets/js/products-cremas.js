// Cremas y body splash. Cada producto lleva su marca (hoy solo Victoria Secret): al sumar otras marcas se agregan
// productos a la sección que corresponda con su propio campo `marca`. Sin campo `imagen` la tarjeta muestra un ícono.
const catalogoCremas = {
  cremas: {
    nombre: "Cremas corporales",
    productos: [
      { nombre: "LOTION BARE VANILLA", marca: "Victoria Secret", precio: "$49,600", stockInmediato: true },
      { nombre: "LOTION LOVE SPELL", marca: "Victoria Secret", precio: "$49,600" },
      { nombre: "LOTION PURE SEDUCTION", marca: "Victoria Secret", precio: "$49,600" },
      { nombre: "LOTION VELVET PETALS", marca: "Victoria Secret", precio: "$49,600" },
      { nombre: "LOTION PEAR GLACE", marca: "Victoria Secret", precio: "$49,600", stockInmediato: true },
    ]
  },
  bodysplash: {
    nombre: "Body Splash",
    productos: [
      { nombre: "BODY SPLASH BARE VANILLA", marca: "Victoria Secret", precio: "$49,600", stockInmediato: true },
      { nombre: "BODY SPLASH LOVE SPELL", marca: "Victoria Secret", precio: "$49,600" },
      { nombre: "BODY SPLASH PURE SEDUCTION", marca: "Victoria Secret", precio: "$49,600" },
      { nombre: "BODY SPLASH VELVET PETALS", marca: "Victoria Secret", precio: "$49,600" },
      { nombre: "BODY SPLASH AQUA KISS", marca: "Victoria Secret", precio: "$49,600" },
      { nombre: "BODY SPLASH COCONUT PASSION", marca: "Victoria Secret", precio: "$49,600", stockInmediato: true },
    ]
  },
  bodysplashshimmer: {
    nombre: "Body Splash Shimmer",
    productos: [
      { nombre: "BODY SPLASH SHIMMER BARE VANILLA", marca: "Victoria Secret", precio: "$49,600" },
      { nombre: "BODY SPLASH SHIMMER LOVE SPELL", marca: "Victoria Secret", precio: "$49,600" },
      { nombre: "BODY SPLASH SHIMMER PURE SEDUCTION", marca: "Victoria Secret", precio: "$49,600" },
      { nombre: "BODY SPLASH SHIMMER VELVET PETALS", marca: "Victoria Secret", precio: "$49,600" },
    ]
  },
};
window.SEARCH_CREMAS = catalogoCremas;
