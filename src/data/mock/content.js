const images = {
  laptop: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
  code: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
  desk: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
  screen: 'https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=1200&q=80',
  notebook: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
  work: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
}

export const categories = [
  { slug: 'inteligencia-artificial', name: 'Inteligencia Artificial', icon: 'brain', image: images.laptop, description: 'Explora cursos y artículos sobre inteligencia artificial.' },
  { slug: 'programacion', name: 'Programación', icon: 'code', image: images.code, description: 'Explora cursos y artículos sobre programación.' },
]

export const courses = [
  { slug: 'lorem-ipsum-dolor-sit-amet', title: 'Lorem Ipsum Dolor Sit Amet Consectetur', category: 'inteligencia-artificial', image: images.laptop, imageAlt: 'Ordenador portátil sobre un escritorio', rating: 4.9, hours: 32, level: 'Intermedio', price: 149 },
  { slug: 'adipiscing-elit-sed-do-eiusmod', title: 'Adipiscing Elit Sed Do Eiusmod Tempor', category: 'programacion', image: images.code, imageAlt: 'Código en la pantalla de un ordenador', rating: 4.8, hours: 24, level: 'Avanzado', price: 199 },
  { slug: 'incididunt-ut-labore-et-dolore', title: 'Incididunt Ut Labore Et Dolore Magna', category: 'inteligencia-artificial', image: images.desk, imageAlt: 'Espacio de trabajo luminoso', rating: 4.9, hours: 40, level: 'Intermedio', price: 129 },
  { slug: 'aliqua-ut-enim-ad-minim', title: 'Aliqua Ut Enim Ad Minim Veniam', category: 'programacion', image: images.screen, imageAlt: 'Pantalla con código de programación', rating: 4.7, hours: 28, level: 'Intermedio', price: 99 },
  { slug: 'quis-nostrud-exercitation', title: 'Quis Nostrud Exercitation Ullamco Laboris', category: 'inteligencia-artificial', image: images.notebook, imageAlt: 'Persona trabajando con un ordenador portátil', rating: 4.8, hours: 35, level: 'Principiante', price: 89 },
  { slug: 'nisi-ut-aliquip-ex-ea', title: 'Nisi Ut Aliquip Ex Ea Commodo Consequat', category: 'programacion', image: images.work, imageAlt: 'Equipo trabajando frente a ordenadores', rating: 4.8, hours: 30, level: 'Intermedio', price: 119 },
].map((course) => ({
  ...course,
  isDemo: true,
  description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  // No affiliate destination is available in the prototype.
  affiliateUrl: null,
}))

export const articles = [
  { slug: 'lorem-ipsum-dolor-sit-amet', title: 'Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod', date: '2025-02-18', category: 'inteligencia-artificial', image: images.laptop, imageAlt: 'Ordenador portátil sobre un escritorio' },
  { slug: 'duis-aute-irure-dolor', title: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum', date: '2025-02-10', category: 'programacion', image: images.desk, imageAlt: 'Oficina moderna y luminosa' },
  { slug: 'sed-ut-perspiciatis', title: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem', date: '2025-01-29', category: 'inteligencia-artificial', image: images.notebook, imageAlt: 'Persona trabajando con un ordenador portátil' },
  { slug: 'neque-porro-quisquam', title: 'Neque porro quisquam est qui dolorem ipsum quia dolor sit amet', date: '2025-01-15', category: 'programacion', image: images.screen, imageAlt: 'Pantalla con código de programación' },
].map((article) => ({
  ...article,
  isDemo: true,
  excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
}))

export const detailContent = {
  paragraphs: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  ],
  outcomes: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
    'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.',
    'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
    'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.',
  ],
  audience: ['Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.', 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.', 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.'],
  modules: ['Lorem Ipsum Dolor Sit Amet', 'Consectetur Adipiscing Elit Sed', 'Eiusmod Tempor Incididunt Ut Labore', 'Dolore Magna Aliqua Ut Enim'],
  pros: ['Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.', 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.', 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.'],
  cons: ['Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.', 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.', 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.'],
}
