// Todos los datos de la boda en un solo lugar.
// Para cambiar un horario, dirección o link, editá solo este archivo.

export const novios = 'Brandon y Jessica';

export const whatsapp = '5491130275928';

export interface Evento {
  id: 'civil' | 'ceremonia' | 'celebracion';
  nombre: string;
  dia: string;
  hora: string;
  lugar: string;
  direccion: string;
  mapa: string;
  // Para Google Calendar (hora de Buenos Aires), formato AAAAMMDDTHHMMSS
  inicio: string;
  fin: string;
  ubicacionCalendario: string;
}

export const eventos: Evento[] = [
  {
    id: 'civil',
    nombre: 'Civil',
    dia: 'Jueves 14 de enero',
    hora: '16:00 h',
    lugar: 'Registro Civil Central',
    direccion: 'Uruguay 753, CABA',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Registro+Civil+Central+Uruguay+753+Buenos+Aires',
    inicio: '20270114T160000',
    fin: '20270114T170000',
    ubicacionCalendario: 'Registro Civil Central, Uruguay 753, CABA',
  },
  {
    id: 'ceremonia',
    nombre: 'Ceremonia',
    dia: 'Sábado 16 de enero',
    hora: '12:00 h',
    lugar: 'Catedral de Mi Familia',
    direccion: 'Av. 14 n.º 3722, Berazategui',
    mapa: 'https://maps.app.goo.gl/kkmttju4gMXtR3AP6',
    inicio: '20270116T120000',
    fin: '20270116T133000',
    ubicacionCalendario: 'Catedral de Mi Familia, Av. 14 n.º 3722, Berazategui',
  },
  {
    id: 'celebracion',
    nombre: 'Celebración',
    dia: 'Sábado 16 de enero',
    hora: '14:30 a 20:30 h',
    lugar: 'Chacra Los Pinos',
    direccion: 'Diagonal 434 esquina 213 B, El Pato',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Chacra+Los+Pinos+Diagonal+434+y+213+El+Pato+Berazategui',
    inicio: '20270116T143000',
    fin: '20270116T203000',
    ubicacionCalendario: 'Chacra Los Pinos, Diagonal 434 esquina 213 B, El Pato',
  },
];

export function linkCalendario(e: Evento): string {
  const q = (s: string) => encodeURIComponent(s);
  return (
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${q(`${e.nombre} · ${novios}`)}` +
    `&dates=${e.inicio}/${e.fin}` +
    '&ctz=America/Argentina/Buenos_Aires' +
    `&location=${q(e.ubicacionCalendario)}` +
    `&details=${q(`Boda de ${novios}`)}`
  );
}

export const regalos = {
  peru: {
    banco: 'Transferencia bancaria · BCP',
    cuenta: '21576511776017',
    cci: '00221517651177601720',
    titular: 'Brandon Candia Bocangel',
  },
  argentina: {
    alias: 'brandonyjessica',
    cvu: '0000003100023553665627',
    titular: 'Brandon Will Candia Bocangel',
  },
};

export const fechaLimite = '21 de diciembre';

// Valor del cubierto por persona (se informa al confirmar; los datos para transferir se mandan después por WhatsApp)
export const cubierto = { ars: 30000, pen: 60 };

// Hasta cuándo cuenta la cuenta regresiva: la ceremonia, hora de Argentina (UTC-3)
export const momentoBoda = '2027-01-16T12:00:00-03:00';
