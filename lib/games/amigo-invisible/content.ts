import type { GameContent } from "../types";

export const content: GameContent = {
  intro: "Si ya estáis todos en la misma mesa antes de la cena o de la quedada, no hace falta recoger ningún email ni instalar apps para repartir los regalos. Esta herramienta hace el sorteo de amigo invisible en persona con un solo móvil: apuntáis de 3 a 20 nombres, marcáis qué parejas no pueden regalarse y os pasáis el teléfono. Cada persona mantiene pulsado el botón para ver en secreto a quién regala y, al pasar el turno, su resultado se borra de la memoria de la pestaña.",
  setup: [
    "En «Quién participa», apuntad entre 3 y 20 personas en el orden en que os vais a pasar el móvil (podéis reordenarlas con la flecha ↑ o corregir cada nombre). Si dos personas se llaman igual, añadid una inicial o un apodo.",
    "En «Parejas que no se regalan», tocad un nombre y luego otro para evitar que se toquen entre sí (parejas, convivientes o quienes ya se regalaron el año pasado). Cada exclusión funciona en ambos sentidos, se quita pulsando la × de su fila y desaparece sola si borráis o renombráis a una de las dos personas.",
    "En «Presupuesto y fecha», podéis marcar un tope rápido (5, 10, 20 o 30 €) o escribir otra cantidad, y elegir Nochebuena, Reyes u otro día. Esos datos aparecen en la tarjeta de cada resultado y en el resumen final.",
    "Pulsad «Hacer sorteo» y pasad el móvil. La pantalla muestra «Pasa el móvil a…» sin enseñar nada hasta que esa persona mantiene pulsado «Soy [nombre]: ver a quién regalo» (con teclado o lector de pantalla basta activarlo). Después pulsa «Ocultar resultado» y, desde «Resultado oculto», puede mantener pulsado «Volver a verlo» o pulsar «Listo: pasar a…» («Listo: terminar el sorteo» en el último turno), momento en que su resultado se borra para siempre. Si necesitáis parar a mitad, «Cancelar sorteo» pide confirmación y vuelve a los ajustes sin perder nombres ni parejas.",
  ],
  rules: [
    {
      title: "Reparto en secreto y sin repeticiones",
      text: "Nadie puede tocarse a sí mismo y cada participante da exactamente un regalo y recibe otro. Si las exclusiones impiden completar el reparto, el sorteo avisa de qué personas se quedan sin opciones para que quitéis alguna restricción o añadáis participantes. Salvo que lo excluyáis, dos personas sí pueden regalarse mutuamente.",
    },
    {
      title: "Presupuesto claro antes de comprar",
      text: "Acordad un importe orientativo antes de salir a buscar regalo (por ejemplo, 5, 10 o 20 euros) y dejad claro si es un tope estricto o aproximado. Así todos los detalles están equilibrados y nadie se siente incómodo por gastar de más o de menos.",
    },
    {
      title: "Fecha, lugar y envoltorio sin pistas",
      text: "Fijad el día y el sitio de la entrega. Al envolver el paquete, escribid por fuera solo el nombre de quien lo recibe (nunca el de quien regala) y procurad usar un papel neutro que no delate al autor. Si rellenasteis presupuesto y fecha en el sorteo, la pantalla final deja un resumen sin nombres al que podéis hacer captura para el grupo.",
    },
    {
      title: "Preferencias y alergias a tiempo",
      text: "En grupos donde no os conocéis a fondo, ayuda pedir a cada persona tres intereses generales o algo que prefiera evitar (alergias alimentarias, olores fuertes, tallas o cosas que ya tiene repetidas). Mantener esas pistas en abierto ahorra regalos que acaban en un cajón sin estropear la sorpresa.",
    },
    {
      title: "Si alguien no puede venir",
      text: "Como este sorteo se hace pasando un solo móvil en persona, si alguien falta el día del sorteo decidid antes si queda fuera o si una persona de confianza que no participe en el sorteo consulta su turno y se lo comunica en privado. Si quien falta lo hace el día de la entrega, puede dejar su regalo encargado a otra persona y recoger el suyo más tarde sin romper el secreto.",
    },
    {
      title: "Cómo desvelar los regalos",
      text: "En el intercambio, lo habitual es abrir los paquetes de uno en uno: quien recibe su regalo lo enseña e intenta adivinar quién es su amigo invisible antes de que esa persona se descubra. Después le toca abrir al autor, siguiendo la cadena hasta que todos tengan el suyo (si se cierra un ciclo antes de terminar, alguien que siga pendiente abre el siguiente).",
    },
  ],
  tips: [
    {
      title: "Apunta a quién te toca al momento",
      text: "Mientras estés en tu turno puedes pulsar «Ocultar resultado» y volver a consultarlo manteniendo pulsado «Volver a verlo» (si cambias de aplicación o bloqueas el móvil, se tapa solo). En cuanto pulses «Listo: pasar a…» o «Listo: terminar el sorteo», tu asignación se borra de la memoria y no se puede recuperar: anótala en privado si sueles olvidarlo.",
    },
    {
      title: "Marca solo las exclusiones necesarias",
      text: "En grupos pequeños de tres a cinco personas, unas pocas parejas excluidas bastan para volver imposible el reparto. Reserva las exclusiones para convivientes, parejas o repeticiones del año anterior.",
    },
    {
      title: "Piensa en lo útil y sin compromisos",
      text: "Si no conoces mucho a quien te ha tocado, evita ropa con talla, perfumes intensos o comida con alérgenos frecuentes. Un detalle práctico para casa, el escritorio o el tiempo libre acierta casi siempre.",
    },
    {
      title: "Ideas de regalo hasta 5 euros",
      text: "Calcetines con un estampado curioso, una libreta de bolsillo con un bolígrafo cómodo, una selección de infusiones o especias poco habituales, un marcapáginas metálico, una baraja de cartas española o francesa, un llavero con linterna pequeña o un surtido de bombones o crema de cacao artesanal.",
    },
    {
      title: "Ideas de regalo hasta 10 euros",
      text: "Una taza térmica o de cerámica con buen diseño, una vela aromática de cera vegetal, una bolsa de tela resistente, un juego de mesa de bolsillo, un soporte plegable para el móvil, café molido o en grano de tueste local, una planta pequeña en maceta o un cuaderno de pasatiempos y acertijos.",
    },
    {
      title: "Ideas de regalo hasta 20 euros",
      text: "Una botella isotérmica reutilizable, un libro de bolsillo o un ensayo breve, un juego de cartas para grupos, una manta ligera de sofá, un termo para café o té, una lámpara de lectura con pinza, un delantal de cocina de algodón grueso o un conjunto de calcetines de lana y guantes táctiles.",
    },
  ],
  variants: [
    {
      title: "Amigo invisible en la oficina",
      text: "Pensado para compañeros que apenas coinciden fuera del trabajo: fijad un presupuesto contenido (10 o 15 euros), descartad ropa de talla o regalos demasiado íntimos y recoged dos pistas breves por persona (por ejemplo, si prefiere café o té, o si le tira más la lectura, la cocina o el escritorio).",
    },
    {
      title: "Amigo invisible en familia",
      text: "Muy práctico en comidas de Navidad o Reyes con muchas generaciones adultas cuando comprar un regalo a cada familiar se vuelve inasumible. Usad las exclusiones para evitar que se regalen parejas o personas que viven en la misma casa, con un único presupuesto para toda la mesa.",
    },
    {
      title: "Amigo invisible temático",
      text: "Todos los regalos siguen una misma regla: solo libros de segunda mano, solo objetos que empiecen por la inicial de quien recibe, solo comida y cocina, solo detalles hechos a mano o solo cosas de un color elegido al azar. Acota las opciones y facilita acertar cuando no conoces tanto a la otra persona.",
    },
    {
      title: "Amigo invisible malvado (versión amable)",
      text: "En lugar de comprar para una persona concreta, cada participante lleva un regalo unisex envuelto sin nombre. Sorteáis el orden de turnos y cada persona puede abrir un paquete nuevo o cambiarlo por uno que ya haya abierto otra persona (con un límite de dos o tres cambios por regalo). Queda en clave de risas, sin humillar ni llevar trastos inservibles.",
    },
  ],
  faqs: [
    {
      question: "¿Se puede hacer un sorteo de amigo invisible sin email ni apps?",
      answer: "Sí. Esta herramienta funciona en el navegador con un solo móvil, gratis y sin registro. Escribís de 3 a 20 nombres antes de la cena o la quedada y os pasáis el teléfono en persona para ver a quién regala cada uno. No se envía ningún correo ni enlace y ningún dato sale del dispositivo.",
    },
    {
      question: "¿Cómo evitáis que alguien vea el resultado al pasar el móvil en persona?",
      answer: "Cada turno empieza con la pantalla cerrada indicando solo «Pasa el móvil a…». Quien recibe el teléfono tiene que mantener pulsado el botón para ver a quién regala, así un toque sin querer no destapa nada. Si bloqueas el móvil o cambias de app se tapa solo, y al pulsar «Listo: pasar a…» ese resultado se borra.",
    },
    {
      question: "¿Cómo funcionan las exclusiones para parejas o para no repetir del año pasado?",
      answer: "En «Parejas que no se regalan» tocas un nombre y luego otro; la exclusión vale en los dos sentidos y se quita pulsando la × de su fila. Si las restricciones dejan a alguien sin opciones posibles, el aviso indica qué personas bloquean el reparto para que quitéis una pareja o añadáis participantes.",
    },
    {
      question: "¿Qué pasa si falta alguien a la quedada o se apunta a última hora?",
      answer: "Si alguien no está presente, decidid antes si entra al sorteo con una persona de confianza que no participe mirando su turno en privado. Si alguien se suma después, no se puede añadir a un sorteo ya cerrado: usad «Cancelar sorteo» si vais a mitad o «Preparar otro sorteo» al terminar para sumar el nombre (hasta 20 personas) y repetir el reparto.",
    },
    {
      question: "¿Se puede repetir el sorteo sin volver a escribir los nombres?",
      answer: "Sí. Al cerrar el último turno aparece «Preparar otro sorteo», que vuelve al formulario conservando la lista de participantes, las parejas excluidas, el presupuesto y la fecha. Lo mismo ocurre si pulsas «Cancelar sorteo» durante los pases.",
    },
    {
      question: "¿Se guardan los resultados o puedo ver después a quién me tocó?",
      answer: "No. El sorteo vive solo en la memoria de la pestaña y no guarda nada en el móvil. Mientras sigas en tu turno puedes tapar la tarjeta con «Ocultar resultado» y mantener pulsado «Volver a verlo», pero al pasar el turno tu asignación desaparece para siempre. Si alguien la olvida o recargáis la página, hay que repetir el sorteo.",
    },
  ],
};
