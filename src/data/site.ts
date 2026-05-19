export const SITE = {
  name: 'CIMOPC',
  fullName:
    'Confederación Internacional de Motociclistas Oficiales y Policías de Caminos A.C.',
  lema: 'Fuerza, Lealtad y Disciplina',
  founded: '1990',
  location: 'Ciudad de México',
  email: 'contacto@cimopc.org',
  phone: '+52 55 1234 5678',
  redes: {
    facebook: 'https://www.facebook.com/confederacioninternacional.cimopc/',
    instagram: 'https://instagram.com/cimopc',
    youtube: 'https://youtube.com/cimopc',
  },
  nav: [
    { label: 'Nosotros', href: '/' },
    { label: 'Reglamento', href: '/reglamento' },
    { label: 'Historia', href: '/historia' },
    { label: 'Galería', href: '/galeria' },
    { label: 'Delegaciones', href: '/delegaciones' },
    { label: 'Convocatoria 2026', href: '/convocatoria-2026' },
    { label: 'Eventos 2026', href: '/eventos-2026' },
    { label: 'Reseñas 2026', href: '/resenas-2026' },
    { label: 'Contacto', href: '/contacto' },
  ],
} as const;
