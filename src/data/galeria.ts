import type { ImageMetadata } from 'astro';
import confederados from '../assets/images/confederados.jpg';
import acrobacia from '../assets/images/acrobacia.jpg';
import acrobacia2 from '../assets/images/acrobacia2.jpg';
import acrobacia3 from '../assets/images/acrobacia3.jpg';
import mesa from '../assets/images/mesa.png';
import encuentro from '../assets/images/57303473_2125756477541972_24477070159511552_n-768x510.jpg';

export interface FotoGaleria {
  src: ImageMetadata;
  alt: string;
}

/** Todas las fotos de la galería (orden de visualización) */
export const GALERIA_FOTOS: FotoGaleria[] = [
  {
    src: confederados,
    alt: 'Motociclistas oficiales de la Confederación CIMOPC en formación',
  },
  {
    src: acrobacia,
    alt: 'Demostración de acrobacia motociclista en evento institucional',
  },
  {
    src: acrobacia2,
    alt: 'Acrobacia en motocicleta durante encuentro de CIMOPC',
  },
  {
    src: acrobacia3,
    alt: 'Motociclista oficial en maniobra de precisión',
  },
  {
    src: mesa,
    alt: 'Mesa de trabajo y coordinación en evento de la Confederación',
  },
  {
    src: encuentro,
    alt: 'Participantes en encuentro nacional de motociclistas oficiales',
  },
];

/** Primeras 3 fotos para el strip de la página de inicio */
export const GALERIA_STRIP = GALERIA_FOTOS.slice(0, 3);
