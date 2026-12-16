/**
 * Site-wide settings: who you are, where to find you, and page copy.
 * Page content lives in src/data/ and blog posts in src/content/blog/.
 * Set your domain as `site` in astro.config.ts.
 */

export const SITE = {
  title: 'Abdel Farid Vasquez Vela',
  description:
    'Portafolio de Abdel Vasquez, estudiante de Ingeniería de Sistemas en la UPN. Proyectos de programación y bases de datos.',
  author: 'Abdel Farid Vasquez Vela',
  jobTitle: 'Estudiante de Ingeniería de Sistemas',
  monogram: 'A',
  ogMonogram: 'AV',
  lang: 'es',
  sourceUrl: 'https://github.com/Abdelxp/Abdelxp.github.io',
}

export const LINKS = {
  email: 'mailto:ab.delvasquez23@gmail.com',
  github: 'https://github.com/Abdelxp',
  linkedin: 'https://www.linkedin.com/in/abdel-vasquez-36b941380',
  instagram: 'https://www.instagram.com/abdelzvh/',
  // Sin cuenta: no los borres, la plantilla puede usarlos
  dribbble: 'https://github.com/Abdelxp',
  behance: 'https://github.com/Abdelxp',
  devto: 'https://github.com/Abdelxp',
}

/** Shown in the footer and as `sameAs` in structured data. */
export const SOCIALS = [
  { label: 'GitHub', href: LINKS.github },
  { label: 'LinkedIn', href: LINKS.linkedin },
  { label: 'Instagram', href: LINKS.instagram },
]

/** Shown in the footer and as `sameAs` in structured data. */
export const SOCIALS = [{ label: 'GitHub', href: LINKS.github }]

export const NAV = [
  { label: 'Sobre mí', href: '/about/' },
  { label: 'Experiencia', href: '/work/' },
  { label: 'Proyectos', href: '/experiments/' },
]

export const PAGES = {
  about: {
    title: 'Sobre mí',
    description: 'Estudiante de Ingeniería de Sistemas en Trujillo, Perú.',
  },
  work: {
    title: 'Experiencia',
    description: 'Mi experiencia laboral y mi formación.',
  },
  experiments: {
    title: 'Proyectos',
    description: 'Proyectos de programación y bases de datos.',
  },
  blog: {
    title: 'Blog',
    description: 'Apuntes sobre lo que voy aprendiendo.',
  },
}
