import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

export const categories = [
  'Infraestrutura',
  'Data & Analytics',
  'Engenharia de Dados',
  'Automação',
  'Observabilidade',
  'Power BI e Fabric',
] as const;

export const statuses = {
  implementado: 'Implementado',
  laboratorio: 'Laboratório',
  estudo: 'Estudo',
  rascunho: 'A preencher',
} as const;

const projetos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projetos' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    problem: z.string().optional(),
    category: z.enum(categories),
    tech: z.array(z.string()),
    status: z.enum(['implementado', 'laboratorio', 'estudo', 'rascunho']),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    github: z.url().optional(),
  }),
});

export const collections = { projetos };
