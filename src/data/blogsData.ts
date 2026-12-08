export interface BlogPost {
  id: number;
  titulo: string;
  resumen: string;
  contenido: string[];
  autor: string;
  fecha: string;
  imagen: string;
  categoria: string;
}

export const blogsData: BlogPost[] = [
  {
    id: 1,
    titulo: "Cómo armar tu mochila de 40 litros para viajar 3 semanas por Asia",
    resumen: "Guía definitiva de equipaje ligero para moverte en trenes bala, vuelos low-cost y hostales sin pagar sobrepeso.",
    contenido: [
      "Viajar ligero cambia por completo la experiencia en destinos con alta movilidad como Japón, Tailandia o Corea del Sur. Reducir tu equipaje a una mochila de 40 litros te permite subir y bajar de trenes sin estrés y evitar filas de facturación en aeropuertos.",
      "La regla de oro es empacar para 5 días y lavar ropa una vez por semana. Utiliza cubos organizadores de compresión para separar prendas técnicas de secado rápido y lleva siempre un adaptador universal junto con una batería externa de al menos 10.000 mAh.",
      "Recuerda dejar un 15% de espacio libre para recuerdos locales y llevar tus documentos y guías digitales descargadas en tu teléfono antes de abordar."
    ],
    autor: "Camila Rojas — Editora de Rutas",
    fecha: "15 de Noviembre, 2026",
    imagen: "/img/japon.jpg",
    categoria: "Consejos Mochileros"
  },
  {
    id: 2,
    titulo: "Patagonia en temporada media: por qué viajar en otoño es el secreto mejor guardado",
    resumen: "Menos multitudes, tarifas más bajas y bosques teñidos de rojo y dorado en el sur de Chile y Argentina.",
    contenido: [
      "Mientras la mayoría de los viajeros visita Torres del Paine o El Chaltén entre diciembre y febrero, los meses de marzo y abril ofrecen una ventana mágica con vientos más calmos y paisajes teñidos de tonos ocres.",
      "Además de disfrutar senderos mucho más tranquilos para fotografía, los alojamientos y excursiones suelen reducir sus tarifas hasta en un 25% respecto a la temporada alta.",
      "Eso sí: las horas de luz disminuyen, por lo que planificar el inicio de cada trekking temprano en la mañana es fundamental para recorrer con seguridad."
    ],
    autor: "Matías Silva — Guía de Montaña",
    fecha: "28 de Noviembre, 2026",
    imagen: "/img/patagonia.jpg",
    categoria: "Destinos"
  }
];