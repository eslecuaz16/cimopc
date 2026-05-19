import type { TablerIconName } from '../components/ui/TablerIcon.astro';

export interface HitoHistorico {
  year: string;
  title: string;
  description: string;
  icon: TablerIconName;
}

export const HITOS: HitoHistorico[] = [
  {
    year: '1990',
    title: 'Fundación en Ciudad de México',
    description:
      'Constitución formal de la asociación civil que unió por primera vez a motociclistas oficiales y policías de caminos bajo un mismo estandarte.',
    icon: 'building-monument',
  },
  {
    year: '2000',
    title: 'Primer Encuentro Nacional',
    description:
      'Delegaciones de todo el país se reunieron en un evento protocolario que consolidó la identidad institucional de la Confederación.',
    icon: 'users',
  },
  {
    year: '2010',
    title: 'Proyección internacional',
    description:
      'Apertura de representaciones en América Latina y fortalecimiento de lazos con organismos hermanos en el extranjero.',
    icon: 'map-pin',
  },
  {
    year: '2025',
    title: 'Encuentro Nacional en Puebla',
    description:
      'Más de 400 motociclistas oficiales en un encuentro histórico de hermandad, protocolo y reconocimiento a delegaciones destacadas.',
    icon: 'calendar-event',
  },
  {
    year: '2026',
    title: 'Agenda internacional ampliada',
    description:
      'Convocatoria internacional y calendario de eventos que proyectan a CIMOPC como referente continental del cuerpo oficial.',
    icon: 'shield-check',
  },
];

export const ESTADISTICAS_HISTORIA = [
  { value: '1990', label: 'Año de fundación' },
  { value: '30+', label: 'Años de trayectoria' },
  { value: '15+', label: 'Delegaciones en México' },
  { value: '500+', label: 'Miembros activos' },
] as const;
