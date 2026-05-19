import delegacionesData from '../content/delegaciones/delegaciones.json';

export interface Delegacion {
  nombre: string;
  estado: string;
  activa: boolean;
  pais: string;
  lat: number;
  lng: number;
}

export const DELEGACIONES: Delegacion[] = delegacionesData.delegaciones;

export const DELEGACIONES_MX = DELEGACIONES.filter((d) => d.activa && d.pais === 'MX');

export const DELEGACIONES_INT = DELEGACIONES.filter((d) => d.activa && d.pais !== 'MX');
