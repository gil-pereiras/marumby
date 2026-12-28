import { getCollection } from 'astro:content';
import ordemDasFotos from '../content/galeria.json';

/** Fotos na ordem em que aparecem em galeria.json (o Astro as entrega em ordem alfabética). */
export const fotosEmOrdem = async () => {
  const posicao = new Map(ordemDasFotos.map((f, i) => [f.id, i]));
  return (await getCollection('galeria')).sort((a, b) => posicao.get(a.id)! - posicao.get(b.id)!);
};

/** Textos publicados: os mais recentes primeiro, os sem data por último. */
export const textosPublicados = async () =>
  (await getCollection('blog', ({ data }) => !data.rascunho)).sort((a, b) => +(b.data.data ?? 0) - +(a.data.data ?? 0));
