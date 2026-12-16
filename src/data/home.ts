import type { IconLink } from '@terrazzo/portfolio'
import { LINKS, SITE } from '../config.ts'

export const IDENTITY = {
  eyebrow: 'Estudiante en Trujillo',
  name: SITE.title,
  statement:
    'Estudio Ingeniería de Sistemas y me interesan la programación y las bases de datos. Busco seguir aprendiendo y aportar en un equipo.',
  primary: { label: 'Ver proyectos', href: '/experiments/' },
  secondary: { label: 'Sobre mí', href: '/about/' },
  location: { label: 'Trujillo, Perú', href: '/about/#place' },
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
  href: '/experiments/',
  external: false,
}

export const BUILDING = {
  status: 'Universidad',
  title: 'Proyectos de cursos',
  summary:
    'Alquiler de habitaciones en Java y diseño de base de datos para un sistema de matrícula.',
  tags: ['Java', 'POO', 'SQL', 'UML'],
  href: '/experiments/',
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
  { name: 'C', useCases:  ['Fundamentos'] },
  { name: 'SQL Server', useCases: ['Modelado', 'T-SQL'] },
]

export const TOOLS = {
  title: 'Herramientas',
  description: 'Lo que uso para programar.',
  tools: ['IntelliJ IDEA', 'VS Code', 'SSMS', 'GitHub'],
}

export const LIFE = {
  title: 'Encuéntrame',
  interests: [
    { label: 'GitHub', href: LINKS.github, external: true, icon: 'spark' },
    { label: 'LinkedIn', href: LINKS.linkedin, external: true, icon: 'compass' },
    { label: 'Instagram', href: LINKS.instagram, external: true, icon: 'camera' },
  ] satisfies IconLink[],
  caption: 'Mis redes y mi código.',
}

export const CONTACT = {
  href: LINKS.email,
  heading: '¿Tienes una oportunidad?',
  subheading: 'Conversemos.',
  action: 'Escríbeme',
}
