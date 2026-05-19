import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const eventos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/eventos' }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.coerce.date(),
    lugar: z.string(),
    tipo: z.enum(['nacional', 'internacional', 'regional']),
    imagen: z.string().optional(),
    descripcion: z.string(),
    activo: z.boolean().default(true),
  }),
});

const resenas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resenas' }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.coerce.date(),
    lugar: z.string(),
    imagen: z.string().optional(),
    resumen: z.string(),
  }),
});

export const collections = { eventos, resenas };
