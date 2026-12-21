/** /palabras-para-mimica/: words and phrases for charades, by category and difficulty. */
export type MimicaCategory = {
  id: string;
  nombre: string;
  lead: string;
  facil: readonly string[];
  media: readonly string[];
  dificil: readonly string[];
};

export const DIFICULTADES = [
  { key: "facil", label: "Fácil", puntos: 1 },
  { key: "media", label: "Media", puntos: 2 },
  { key: "dificil", label: "Difícil", puntos: 3 },
] as const;

export const MIMICA: readonly MimicaCategory[] = [
  {
    id: "peliculas",
    nombre: "Películas y series",
    lead: "Las de siempre en las charadas. Antes de actuar, haced el gesto de película (girar la manivela de una cámara antigua) o el de serie (dibujar una tele en el aire) y levantad tantos dedos como palabras tenga el título.",
    facil: ["Titanic", "El rey león", "Tiburón", "Harry Potter", "Spider-Man", "Frozen", "Buscando a Nemo", "Superman", "Piratas del Caribe"],
    media: ["Parque Jurásico", "Regreso al futuro", "Mary Poppins", "Shrek", "Toy Story", "La sirenita", "Pinocho", "Karate Kid", "El mago de Oz"],
    dificil: ["Solo en casa", "Cantando bajo la lluvia", "Lo que el viento se llevó", "Del revés", "La casa de papel", "Ocho apellidos vascos", "Los juegos del hambre", "Perdiendo el norte"],
  },
  {
    id: "acciones",
    nombre: "Acciones cotidianas",
    lead: "Cosas que todo el mundo ha hecho esta semana. Las fáciles se resuelven con un gesto; las difíciles piden montar la escena entera, con antes y después.",
    facil: ["Peinarse", "Abrir un paraguas", "Echarse la siesta", "Barrer", "Fregar los platos", "Ponerse un jersey", "Llamar al timbre", "Conducir", "Comer pipas"],
    media: ["Hacer la maleta", "Pintarse las uñas", "Afeitarse", "Buscar aparcamiento", "Colgar un cuadro", "Ponerse unas medias", "Desenredar los cables de los cascos", "Hacer la compra con carrito", "Cambiar una bombilla"],
    dificil: ["Esperar a que hierva el agua", "Olvidar la contraseña del wifi", "Hacer la declaración de la renta", "Despertarse sin saber qué día es", "Arrepentirse de un mensaje recién enviado", "Leer la letra pequeña de un contrato", "Aguantar un estornudo en una reunión", "Llegar tarde y disimular"],
  },
  {
    id: "profesiones",
    nombre: "Profesiones",
    lead: "Funcionan mejor si representas el momento más reconocible del oficio: el bombero con la manguera, el árbitro sacando tarjeta. Las difíciles son trabajos de oficina, donde casi todo pasa delante de una pantalla.",
    facil: ["Bombero", "Cocinero", "Médica", "Policía", "Piloto", "Futbolista", "Profesor", "Fotógrafa", "Pintor"],
    media: ["Fontanero", "Jardinera", "Repartidor en bici", "Cajera de supermercado", "Árbitro", "Barrendero", "Veterinaria", "Mecánico", "Guardia de tráfico"],
    dificil: ["Abogada", "Contable", "Programador", "Arqueóloga", "Traductor", "Psicóloga", "Influencer", "Meteorólogo"],
  },
  {
    id: "objetos",
    nombre: "Objetos",
    lead: "La trampa de los objetos es que no se pueden señalar. Enseñad para qué sirve y cómo se usa, no cómo es: unas tijeras se cortan, no se dibujan.",
    facil: ["Teléfono", "Tijeras", "Guitarra", "Escoba", "Gafas", "Reloj de pulsera", "Cámara de fotos", "Martillo", "Bicicleta"],
    media: ["Grapadora", "Linterna", "Batidora", "Mando de la tele", "Exprimidor", "Cinta métrica", "Pinza de la ropa", "Ventilador", "Calculadora"],
    dificil: ["Cargador del móvil", "Termómetro", "Brújula", "Felpudo", "Enchufe", "Imán de nevera", "Router", "Tique de compra"],
  },
  {
    id: "situaciones-absurdas",
    nombre: "Situaciones absurdas",
    lead: "Las que más risas dan, porque todo el mundo las ha vivido y nadie quiere admitirlo. Exagerad la cara: aquí la expresión cuenta más que las manos.",
    facil: ["Pisar una caca de perro", "Resbalar con una piel de plátano", "Quedarse encerrado en el baño", "Correr detrás del autobús", "Dejarse las llaves dentro de casa", "Pillarse el dedo con un cajón", "Chocar con una puerta de cristal", "Huir de una avispa", "Sentarse en una silla mojada"],
    media: ["Ir a dar dos besos y chocar las narices", "Probarse unos pantalones que no suben", "Que se te duerma una pierna", "Abrir un yogur y mancharte entero", "Esquivarse en el pasillo hacia el mismo lado", "Sujetar la puerta a alguien que aún está lejos", "Buscar el mando que estaba debajo del cojín", "Que se rompa la bolsa de la compra en el portal", "Intentar doblar una sábana bajera"],
    dificil: ["Fingir una llamada para evitar a alguien", "Darte cuenta en el metro de que llevas la camiseta del revés", "Sentarte encima de la maleta para poder cerrarla", "Vigilar la tostada y que se queme igual", "Hablar en una videollamada con el micro silenciado", "Una mosca que no se va del plato", "Reírte de un chiste que no has entendido", "Entrar en el probador y que la cortina no cierre"],
  },
];

export const MIMICA_TOTAL = MIMICA.reduce((sum, category) => sum + category.facil.length + category.media.length + category.dificil.length, 0);
