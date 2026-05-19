const MESES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
] as const;

const MESES_CORTOS = [
  'ENE',
  'FEB',
  'MAR',
  'ABR',
  'MAY',
  'JUN',
  'JUL',
  'AGO',
  'SEP',
  'OCT',
  'NOV',
  'DIC',
] as const;

export function formatDate(date: Date, style: 'long' | 'short' = 'long'): string {
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();

  if (style === 'short') {
    return `${MESES_CORTOS[month]} ${year}`;
  }

  return `${day} de ${MESES[month]} de ${year}`;
}

export function formatDateParts(date: Date): { mes: string; dia: string; anio: string } {
  return {
    mes: MESES_CORTOS[date.getMonth()],
    dia: String(date.getDate()),
    anio: String(date.getFullYear()),
  };
}
