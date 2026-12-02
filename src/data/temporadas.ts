// Temporadas de la web: cada una «disfraza» TODA la web (colores, logo con accesorio, cosas que caen, botones,
// icono de la pestaña, aviso arriba y mensaje en el pie) y se enciende y se apaga SOLA según la fecha, todos los años.
// Para cambiar textos o fechas, edita esta lista. Los colores y adornos están en src/styles/temporadas.css.
// Reglas: solo ofertas que de verdad damos (auditoría gratis, informe de reseñas gratis). Nada de precios inventados.
// Prueba cualquier temporada en cualquier fecha añadiendo ?temporada=navidad (o el id que sea) a la dirección.

export interface Temporada {
  id: string;
  desde: string; // 'MM-DD' (incluido)
  hasta: string; // 'MM-DD' (incluido); si es menor que `desde`, cruza de año (p. ej. 12-01 → 01-06)
  texto: string; // aviso de arriba
  enlace: string;
  boton: string;
  icono: string; // icono de la pestaña del navegador y del título
  caen: string[]; // lo que cae por la pantalla
  pie: string; // mensaje en el pie de la web
  accesorio: 'gorro-papa-noel' | 'gorro-fiesta' | 'emoji';
  emojiLogo?: string; // si accesorio = 'emoji'
}

export const TEMPORADAS: Temporada[] = [
  {
    id: 'navidad',
    desde: '12-01',
    hasta: '01-06',
    texto: '🎅 ¡Ho, ho, ho! Antes de Navidad te revisamos GRATIS las reseñas de Google de tu negocio para que empieces el año con más clientes 🎁',
    enlace: '/informe-resenas',
    boton: 'Quiero mi regalo',
    icono: '🎄',
    caen: ['❄', '❅', '❆', '❄', '✨'],
    pie: '🎄 ¡Feliz Navidad y próspero año nuevo de parte de Pablo, Jorge y Rodrigo! 🎅',
    accesorio: 'gorro-papa-noel',
  },
  {
    id: 'enero',
    desde: '01-07',
    hasta: '01-31',
    texto: '🥳 Año nuevo, negocio nuevo: en una llamada GRATIS de 30 minutos te decimos qué puedes automatizar este año 🚀',
    enlace: '/reservar',
    boton: 'Reserva tu llamada',
    icono: '🥳',
    caen: ['🎉', '✨', '🎊', '⭐'],
    pie: '🥂 ¡Feliz año nuevo! Que este año tu negocio trabaje un poco más solo.',
    accesorio: 'gorro-fiesta',
  },
  {
    id: 'san-valentin',
    desde: '02-07',
    hasta: '02-14',
    texto: '💘 Que tus clientes se enamoren de tu negocio: te revisamos GRATIS las reseñas de Google y te decimos qué mejorar ❤️',
    enlace: '/informe-resenas',
    boton: 'Pide tu informe gratis',
    icono: '💘',
    caen: ['❤', '💕', '💖', '❤'],
    pie: '💘 Hecho con mucho cariño en Alcalá de Henares.',
    accesorio: 'emoji',
    emojiLogo: '❤️',
  },
  {
    id: 'vuelta',
    desde: '09-01',
    hasta: '09-21',
    texto: '🎒 Vuelta a la rutina: deja que las reservas y los WhatsApp de siempre se contesten solos este curso ✏️',
    enlace: '/reservar',
    boton: 'Llamada gratis de 30 min',
    icono: '🎒',
    caen: ['✏️', '📚', '📎', '🍂'],
    pie: '🎒 ¡Feliz vuelta! Este curso, menos papeleo y más clientes.',
    accesorio: 'emoji',
    emojiLogo: '🎓',
  },
  {
    id: 'halloween',
    desde: '10-24',
    hasta: '10-31',
    texto: '🎃 Lo que da miedo de verdad: los WhatsApp sin contestar y las citas que no vienen. Auditoría GRATIS para espantarlos 👻',
    enlace: '/reservar',
    boton: 'Espanta tus sustos',
    icono: '🎃',
    caen: ['🦇', '🎃', '👻', '🍂'],
    pie: '🎃 ¡Feliz Halloween! Aquí los únicos fantasmas son los clientes que no contestan.',
    accesorio: 'emoji',
    emojiLogo: '🎃',
  },
  {
    id: 'black-friday',
    desde: '11-20',
    hasta: '11-30',
    texto: '🖤 BLACK FRIDAY sin letra pequeña: auditoría GRATIS de tu negocio y, si no encontramos 3 horas de ahorro a la semana, te lo decimos ⚡',
    enlace: '/reservar',
    boton: 'Quiero mi auditoría',
    icono: '🖤',
    caen: ['⚡', '🏷️', '🖤'],
    pie: '🖤 Black Friday en TuAgencia: lo gratis de verdad no tiene letra pequeña.',
    accesorio: 'emoji',
    emojiLogo: '🏷️',
  },
];

const mmdd = (s: string) => Number(s.replace('-', ''));

/** La temporada que toca en `fecha` (hora local del visitante), o null. */
export function temporadaActiva(fecha: Date, lista: Temporada[] = TEMPORADAS): Temporada | null {
  const hoy = (fecha.getMonth() + 1) * 100 + fecha.getDate();
  return (
    lista.find((t) => {
      const a = mmdd(t.desde);
      const b = mmdd(t.hasta);
      return a <= b ? hoy >= a && hoy <= b : hoy >= a || hoy <= b;
    }) ?? null
  );
}
