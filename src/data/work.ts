import type { Highlight, Role } from '@terrazzo/portfolio'

/** Shown under the Work page title. */
export const FOCUS_AREAS =
  'Programación, bases de datos y trabajo en equipo.'

/** Newest first. Roles at the same company are grouped on the Work page. */
export const ROLES: Role[] = [
  {
    company: 'Restaurante Nazca',
    title: 'Mesero y parrillero',
    start: '2025-01',
    type: 'Part-time',
    summary:
      'Atención al cliente y preparación de platos a la parrilla, trabajando en equipo en las horas de mayor demanda.',
    sections: [
      {
        title: 'Funciones',
        items: [
          'Atención al cliente y toma de pedidos.',
          'Servicio de alimentos y bebidas en mesa.',
          'Preparación de carnes y platos a la parrilla.',
        ],
      },
    ],
    skills: ['Atención al cliente', 'Trabajo en equipo'],
  },
]

export const HIGHLIGHTS: Highlight[] = []
