// Temporadas de la web: un aviso arriba (y decoración en Navidad) que se enciende y se apaga SOLO según la fecha,
// todos los años, sin tener que volver a publicar nada. Para cambiar textos o fechas, edita esta lista.
// Reglas: solo ofertas que de verdad damos (auditoría gratis, informe de reseñas gratis). Nada de precios inventados.
// Prueba cualquier temporada en cualquier fecha añadiendo ?temporada=navidad (o el id que sea) a la dirección.

export interface Temporada {
  id: string;
  desde: string; // 'MM-DD' (incluido)
  hasta: string; // 'MM-DD' (incluido); si es menor que `desde`, cruza de año (p. ej. 12-01 → 01-06)
  texto: string;
  enlace: string;
  boton: string;
  decoracion?: 'navidad';
}

export const TEMPORADAS: Temporada[] = [
  {
    id: 'navidad',
    desde: '12-01',
    hasta: '01-06',
    texto: '🎄 Antes de Navidad: te revisamos gratis las reseñas de Google de tu negocio para que empieces el año con más clientes.',
    enlace: '/informe-resenas',
    boton: 'Pide tu informe gratis',
    decoracion: 'navidad',
  },
  {
    id: 'enero',
    desde: '01-07',
    hasta: '01-31',
    texto: 'Año nuevo, menos horas perdidas: en una llamada gratis de 30 minutos te decimos qué puedes automatizar en tu negocio.',
    enlace: '/reservar',
    boton: 'Reserva tu llamada',
  },
  {
    id: 'vuelta',
    desde: '09-01',
    hasta: '09-21',
    texto: 'Vuelta de vacaciones: deja que las reservas y los WhatsApp de siempre se contesten solos este curso.',
    enlace: '/reservar',
    boton: 'Llamada gratis de 30 min',
  },
  {
    id: 'black-friday',
    desde: '11-20',
    hasta: '11-30',
    texto: 'Black Friday sin letra pequeña: auditoría gratis de tu negocio y, si no encontramos 3 horas de ahorro a la semana, te lo decimos.',
    enlace: '/reservar',
    boton: 'Quiero mi auditoría',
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
