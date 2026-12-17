import type { Place } from '@terrazzo/portfolio'

export const INTRO = {
  greeting: 'Hola, soy Abdel',
  paragraphs: [
    'Estudio Ingeniería de Sistemas en la UPN y me interesan la programación y las bases de datos.',
    'Busco seguir aprendiendo y aportar en un equipo.',
  ],
}

export const PLACES: Place[] = [
  {
    id: 'current',
    code: 'PE',
    label: 'Actual',
    note: 'Vivo en Trujillo, Perú.',
    coords: '8.1116° S, 79.0288° O',
    embed:
      'https://www.openstreetmap.org/export/embed.html?bbox=-79.0888%2C-8.1416%2C-78.9688%2C-8.0816&layer=mapnik&marker=-8.1116%2C-79.0288',
    link: 'https://www.openstreetmap.org/?mlat=-8.1116&mlon=-79.0288#map=13/-8.1116/-79.0288',
  },
]
