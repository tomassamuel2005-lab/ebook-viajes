import type { Ebook } from '../types/ebook';

export const ebooksData: Ebook[] = [
  // Ebooks iniciales (4)
  {
    id: 1,
    titulo: "Guía Mochilera por Japón",
    descripcion: "Descubre templos milenarios, tecnología futurista y la exquisita gastronomía nipona en un viaje inolvidable.",
    destino: "Asia",
    precio: 15,
    imagen: "/img/japon.jpg"
  },
  {
    id: 2,
    titulo: "Rutas Secretas de Italia",
    descripcion: "Un recorrido cultural por los rincones más pintorescos de la Toscana, Roma y la Costa Amalfitana.",
    destino: "Europa",
    precio: 12,
    imagen: "/img/italia.jpg"
  },
  {
    id: 3,
    titulo: "Trekking en la Patagonia",
    descripcion: "Consejos prácticos, itinerarios y mapas para recorrer los senderos del fin del mundo en Chile y Argentina.",
    destino: "América del Sur",
    precio: 18,
    imagen: "/img/patagonia.jpg"
  },
  {
    id: 4,
    titulo: "Misterios de Egipto",
    descripcion: "Explora las pirámides de Giza, los cruceros por el Río Nilo y los secretos de la civilización faraónica.",
    destino: "África",
    precio: 20,
    imagen: "/img/egipto.jpg"
  },

  // Nuevos Ebooks agregados (8)
  {
    id: 5,
    titulo: "Aventuras en Islandia",
    descripcion: "Caza de auroras boreales, géiseres, cascadas heladas y aguas termales en la tierra del fuego y el hielo.",
    destino: "Europa",
    precio: 16,
    imagen: "/img/islandia.jpg"
  },
  {
    id: 6,
    titulo: "Parques Nacionales de EE.UU.",
    descripcion: "Guía completa para armar un roadtrip épico por Yellowstone, el Gran Cañón y Yosemite.",
    destino: "América del Norte",
    precio: 22,
    imagen: "/img/usa-parques.jpg"
  },
  {
    id: 7,
    titulo: "Descubriendo la Gran Barrera de Coral",
    descripcion: "Sumérgete en la vida marina australiana y recorre los rincones costeros más deslumbrantes de Oceanía.",
    destino: "Oceanía",
    precio: 14,
    imagen: "/img/australia.jpg"
  },
  {
    id: 8,
    titulo: "Secretos de Machu Picchu y el Valle Sagrado",
    descripcion: "Todo lo que necesitas saber para realizar el Camino Inca y explorar las místicas ruinas del Perú.",
    destino: "América del Sur",
    precio: 13,
    imagen: "/img/peru.jpg"
  },
  {
    id: 9,
    titulo: "Luces Neón de Seúl y Corea del Sur",
    descripcion: "De los palacios reales de la dinastía Joseon a la vanguardia urbana, moda y K-Culture en Seúl.",
    destino: "Asia",
    precio: 17,
    imagen: "/img/corea.jpg"
  },
  {
    id: 10,
    titulo: "Safaris Extremos en Kenia y Tanzania",
    descripcion: "Planifica la expedición perfecta para presenciar la Gran Migración y la vida salvaje africana.",
    destino: "África",
    precio: 25,
    imagen: "/img/safari.jpg"
  },
  {
    id: 11,
    titulo: "Playas e Islas del Sudeste Asiático",
    descripcion: "Navega por las aguas turquesas de Tailandia, Bali y Filipinas con presupuestos mochileros.",
    destino: "Asia",
    precio: 11,
    imagen: "/img/sudeste-asiatico.jpg"
  },
  {
    id: 12,
    titulo: "Ruta del Vino y Castillos de Francia",
    descripcion: "Una experiencia gastronómica inolvidable por los palacios del Valle del Loira y los viñedos de Burdeos.",
    destino: "Europa",
    precio: 19,
    imagen: "/img/francia.jpg"
  }
];