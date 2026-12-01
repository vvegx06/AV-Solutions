// Todo el contenido del portafolio vive aquí: edita este archivo para actualizar textos.

export const profile = {
  name: 'Andrés Vega',
  role: 'Desarrollador Web · UX/UI',
  email: 'andresvega2206@gmail.com',
  phone: '+506 8388 6445',
  phoneHref: '+50683886445',
  cv: 'images/curriculum-andres-vega.pdf',
  avatar: 'images/yop.png',
  socials: {
    linkedin: 'https://www.linkedin.com/in/andres-vega-mu%C3%B1oz-9138b1361',
    github: 'https://github.com/vvegx06',
    instagram: 'https://www.instagram.com/anwdrx/',
  },
};

export const navLinks = [
  { id: 'sobre', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'educacion', label: 'Educación' },
  { id: 'skills', label: 'Skills' },
];

export const stats = [
  { value: '2', label: 'Proyectos en producción' },
  { value: '5', label: 'Certificaciones' },
  { value: '15+', label: 'Tecnologías y herramientas' },
];

export const focusAreas = [
  { icon: 'code', title: 'Desarrollo web', text: 'Sitios y aplicaciones modernas, responsivas y bien estructuradas.' },
  { icon: 'layout', title: 'UX/UI', text: 'Interfaces intuitivas, pensadas desde las necesidades del usuario.' },
  { icon: 'database', title: 'Bases de datos', text: 'Modelado y consultas con SQL Server, PostgreSQL y MongoDB.' },
  { icon: 'shield', title: 'Ciberseguridad', text: 'Buenas prácticas para construir productos confiables y seguros.' },
];

export const projects = [
  {
    title: 'Neighborhood Store',
    kicker: 'E-commerce · Moda',
    description:
      'Tienda en línea para una marca de ropa exclusiva de Costa Rica, con una estética editorial y una experiencia de compra simple y directa.',
    image: 'images/neighborhood.png',
    url: 'https://neighborhoodcr.com/',
    domain: 'neighborhoodcr.com',
    tags: ['Shopify', 'HTML5', 'CSS3'],
  },
  {
    title: 'ARCHV Store',
    kicker: 'E-commerce · Moda y accesorios',
    description:
      'Tienda de ropa, joyería y accesorios con catálogo por categorías, lanzamientos por “drops” y envíos a todo el país.',
    image: 'images/archv.png',
    url: 'https://archvcr.myshopify.com/',
    domain: 'archvcr.myshopify.com',
    tags: ['Shopify', 'HTML5', 'CSS3'],
  },
];

export const education = [
  {
    title: 'Ingeniería en Sistemas de Computación',
    institution: 'Universidad Fidélitas',
    badge: 'En curso',
    live: true,
    meta: '3 años y 4 meses',
    text: 'Carrera enfocada en el análisis, diseño, desarrollo y gestión de sistemas tecnológicos: programación, bases de datos, redes y desarrollo de software.',
  },
  {
    title: 'Certificado en Bases de Datos con SQL Server',
    institution: 'UNED',
    badge: '2024',
    meta: '4 meses',
    text: 'Desarrollo de conocimientos y habilidades para diseñar, consultar y administrar bases de datos con Microsoft SQL Server.',
  },
];

export const certificates = [
  { org: 'UNED', name: 'Bases de Datos con SQL Server' },
  { org: 'Google', name: 'AI Fundamentals' },
  { org: 'Google', name: 'AI for Data Analysis' },
  { org: 'IBM', name: 'Introduction to UX/UI Design' },
  { org: 'IBM', name: 'Generative AI: The Future of UX/UI Design' },
];

export const skills = [
  { title: 'Lenguajes', items: ['Java', 'Python', 'JavaScript', 'TypeScript'] },
  { title: 'Tecnologías web', items: ['HTML5', 'CSS3', 'Node.js'] },
  { title: 'Frameworks y librerías', items: ['React', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'jQuery'] },
  { title: 'Bases de datos', items: ['SQL Server', 'PostgreSQL', 'Supabase', 'MongoDB'] },
  { title: 'Software y herramientas', items: ['Git', 'GitHub', 'Visual Studio Code', 'Shopify', 'Claude Code', 'Codex'], wide: true },
];
