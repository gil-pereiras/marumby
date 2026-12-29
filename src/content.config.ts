import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
 * Todo o conteúdo editável do site passa por aqui. Cada coleção corresponde a
 * uma tabela em docs/base-de-dados.md: quando houver banco ou painel, troca-se
 * o `loader`, e as páginas continuam iguais.
 */

const atividades = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/atividades' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      tema: z.string(),
      perfis: z.array(z.enum(['iniciante', 'praticante', 'condutor', 'corporacao'])).min(1),
      formato: z.enum(['dia', 'curso', 'expedicao', 'palestra']),
      resumo: z.string(),
      duracao: z.string(),
      datas: z.string().optional(),
      local: z.string().optional(),
      vagas: z.string().optional(),
      equipe: z.string().optional(),
      conteudo: z.array(z.string()).default([]),
      inclui: z.array(z.string()).default([]),
      naoInclui: z.array(z.string()).default([]),
      foto: image(),
      fotoAlt: z.string(),
      foco: z.string().default('50% 50%'),
      ordem: z.number(),
    }),
});

const agenda = defineCollection({
  // Arquivos iniciados por "_" são modelos e não aparecem no site.
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/agenda' }),
  schema: z
    .object({
      titulo: z.string(),
      atividade: reference('atividades').optional(),
      inicio: z.coerce.date(),
      fim: z.coerce.date().optional(),
      horario: z.string().optional(),
      local: z.string(),
      situacao: z.enum(['aberta', 'ultimas-vagas', 'lotada', 'cancelada']).default('aberta'),
      // Data inventada para ver o formato da página. Nunca entra no site publicado.
      exemplo: z.boolean().default(false),
    })
    .refine((e) => !e.fim || e.fim >= e.inicio, { message: 'fim não pode ser antes de inicio' }),
});

const galeria = defineCollection({
  loader: file('./src/content/galeria.json'),
  schema: ({ image }) =>
    z.object({
      foto: image(),
      legenda: z.string(),
      credito: z.string(),
      categoria: z.enum(['Montanhas', 'Escalada', 'Expedições', 'Cursos e resgate', 'Natureza e vivências']),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      // Título do alto da página, quando é maior que o da lista
      tituloCompleto: z.string().optional(),
      resumo: z.string(),
      categoria: z.string(),
      autor: z.string(),
      data: z.coerce.date().optional(),
      foto: image(),
      fotoAlt: z.string(),
      // Textos sem ordem vêm primeiro, do mais novo para o mais antigo; os numerados vêm depois
      ordem: z.number().default(0),
      rascunho: z.boolean().default(false),
    }),
});

const equipe = defineCollection({
  loader: file('./src/content/equipe.json'),
  schema: ({ image }) =>
    z.object({
      nome: z.string(),
      papel: z.string(),
      resumo: z.string(),
      foto: image().optional(),
      ordem: z.number(),
    }),
});

const marcos = defineCollection({
  loader: file('./src/content/marcos.json'),
  schema: z.object({
    ano: z.number(),
    titulo: z.string(),
    texto: z.string(),
    tipo: z.enum(['Escola', 'Expedições', 'Conservação e resgate']),
  }),
});

export const collections = { atividades, agenda, galeria, blog, equipe, marcos };
