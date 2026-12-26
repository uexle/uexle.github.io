import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projetos = defineCollection({
  loader: glob({ base: './src/content/projetos', pattern: '*.md' }),
  schema: ({ image }) =>
    z.strictObject({
      ordem: z.number().int(),
      nome: z.string(),
      ano: z.string(),
      resumo: z.string(),
      ativo: z.boolean().default(false),
      captura: z
        .strictObject({
          descricao: z.string(),
          escura: image(),
          clara: image(),
          escuraCelular: image(),
          claraCelular: image(),
        })
        .optional(),
      comparacao: z
        .strictObject({ antes: z.array(z.string()), depois: z.array(z.string()) })
        .optional(),
      regra: z
        .strictObject({ endereco: z.url(), regra: z.string(), destino: z.string() })
        .optional(),
      detalhes: z.array(z.strictObject({ nome: z.string(), texto: z.string() })).default([]),
      links: z.array(z.strictObject({ nome: z.string(), url: z.url() })).default([]),
    }),
});

export const collections = { projetos };
