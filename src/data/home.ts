import type { IconLink } from '@terrazzo/portfolio'
import { LINKS, SITE } from '../config.ts'

export const IDENTITY = {
  eyebrow: 'Estudiante en Trujillo',
  name: SITE.title,
  statement:
    'Estudio Ingeniería de Sistemas y me interesan la programación y las bases de datos. Busco seguir aprendiendo y aportar en un equipo.',
  primary: { label: 'Ver experiencia', href: '/work/' },
  secondary: { label: 'Mi GitHub', href: LINKS.github },
  location: {
    label: 'Trujillo, Perú',
    href: 'https://www.openstreetmap.org/?mlat=-8.1116&mlon=-79.0288#map=13/-8.1116/-79.0288',
  },
  meta: [
    { label: 'Estudios', value: 'UPN, desde 2024' },
    { label: 'Enfoque', value: 'Software y datos' },
    { label: 'Ciudad', value: 'Trujillo, PE' },
  ],
}

export const NOW = {
  role: 'Estudiante de Ingeniería de Sistemas · UPN',
  building: 'RestQode, un sistema de gestión para restaurantes.',
  exploring: ['Spring Boot', 'SQL Server', 'Astro'],
  updated: 'Diciembre 2026',
}

export const FEATURED = {
  name: 'RestQode',
  description:
    'Sistema para restaurantes: inventario en varios almacenes, compras, mermas y punto de venta.',
  tags: ['Java', 'Spring Boot', 'SQL Server'],
  caption: 'Proyecto en desarrollo',
  href: LINKS.github,
  external: true,
}

export const BUILDING = {
  status: 'Universidad',
  title: 'Proyectos de cursos',
  summary:
    'Alquiler de habitaciones en Java y diseño de base de datos para un sistema de matrícula.',
  tags: ['Java', 'POO', 'SQL', 'UML'],
  href: LINKS.github,
}

export const SELECTED_WORK = {
  title: 'Áreas de interés',
  themes: [
    { label: 'Bases de datos', icon: 'layers' },
    { label: 'Aplicaciones', icon: 'network' },
    { label: 'Análisis', icon: 'chart' },
    { label: 'Programación', icon: 'terminal' },
  ] as const,
  href: '/work/',
  action: 'Ver experiencia',
}

/** Names match brand icons in packages/ui/brands.ts; others get a monogram. */
export const STACK = [
  { name: 'Java', useCases: ['POO', 'Aplicaciones'] },
  { name: 'Python', useCases: ['Fundamentos', 'Scripts'] },
  { name: 'C++', useCases: ['Programación'] },
  { name: 'C', useCases: ['Fundamentos'] },
  { name: 'SQL Server', useCases: ['Modelado', 'T-SQL'] },
]

export const TOOLS = {
  title: 'Herramientas',
  description: 'Lo que uso para programar.',
  tools: [
    'IntelliJ IDEA',
    'VS Code',
    'Visual Studio',
    'NetBeans',
    'SSMS',
    'Docker Desktop',
    'GitHub Desktop',
  ],
}

export const LIFE = {
  title: 'Encuéntrame',
  interests: [
    { label: 'GitHub', href: LINKS.github, external: true, icon: 'spark' },
    {
      label: 'LinkedIn',
      href: LINKS.linkedin,
      external: true,
      icon: 'compass',
    },
    {
      label: 'Instagram',
      href: LINKS.instagram,
      external: true,
      icon: 'camera',
    },
  ] satisfies IconLink[],
  caption: 'Mis redes y mi código.',
}

export const REPOS = [
  {
    name: 'Nova Defender · Recursividad',
    description: 'Juego de aviones en Python (Pygame) y web, con autopiloto calculado con recursividad.',
    href: 'https://github.com/Abdelxp/Analisis-Recursividad',
  },
  {
    name: 'Defensor Galáctico · Programación dinámica',
    description: 'Juego de naves cuyo autopiloto usa programación dinámica.',
    href: 'https://github.com/Abdelxp/Analisis-Dinamica',
  },
  {
    name: 'Alquiler de habitaciones',
    description: 'Proyecto grupal en Java para gestionar habitaciones, inquilinos y tarifas.',
    href: 'https://github.com/mathiasb-cloud/App_AlquilerHabitacionesPOO',
  },
]
