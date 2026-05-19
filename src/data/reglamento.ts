import type { TablerIconName } from '../components/ui/TablerIcon.astro';

export interface CapituloReglamento {
  id: string;
  numero: string;
  titulo: string;
  icon: TablerIconName;
  parrafos?: string[];
  items?: string[];
}

export const DISPOSICIONES_GENERALES =
  'El presente reglamento establece las normas de conducta, protocolo, uniforme y participación de los miembros afiliados a CIMOPC, en congruencia con los estatutos de la asociación civil.';

export const CAPITULOS: CapituloReglamento[] = [
  {
    id: 'capitulo-i',
    numero: 'I',
    titulo: 'De la afiliación',
    icon: 'users-group',
    items: [
      'La afiliación se realiza a través de la delegación estatal o representación internacional correspondiente.',
      'El aspirante debe cumplir con los requisitos de credencial, capacitación y uniforme reglamentario.',
      'La cuota de mantenimiento se define anualmente por la Asamblea General.',
    ],
  },
  {
    id: 'capitulo-ii',
    numero: 'II',
    titulo: 'Protocolo y uniforme',
    icon: 'shield-check',
    parrafos: [
      'En actos oficiales, desfiles y ceremonias, los miembros portarán el uniforme completo según el manual de identidad institucional, respetando insignias, divisas y dispositivos autorizados.',
      'El uso de condecoraciones y divisas se regirá por el manual de identidad vigente, aprobado por el Consejo Directivo.',
    ],
  },
  {
    id: 'capitulo-iii',
    numero: 'III',
    titulo: 'Sanciones',
    icon: 'gavel',
    parrafos: [
      'El incumplimiento grave del reglamento será evaluado por el Consejo Directivo, pudiendo aplicarse amonestación, suspensión temporal o baja definitiva, conforme al debido proceso.',
      'Toda sanción deberá constar por escrito y el afiliado tendrá derecho a presentar descargos ante la instancia que corresponda.',
    ],
  },
];

export const INDICE_REGLAMENTO = [
  { id: 'disposiciones-generales', label: 'Disposiciones generales' },
  ...CAPITULOS.map((c) => ({
    id: c.id,
    label: `Capítulo ${c.numero} — ${c.titulo}`,
  })),
];

export const PRINCIPIOS_REGLAMENTO = [
  {
    title: 'Conducta',
    text: 'Normas de comportamiento digno del cuerpo oficial en servicio y en actos institucionales.',
    icon: 'shield-check' as const,
  },
  {
    title: 'Uniforme',
    text: 'Identidad visual reglamentada que representa a la Confederación con honor.',
    icon: 'users' as const,
  },
  {
    title: 'Debido proceso',
    text: 'Garantía de audiencia y resolución fundada en cualquier procedimiento disciplinario.',
    icon: 'gavel' as const,
  },
];
