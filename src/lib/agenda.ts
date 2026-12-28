import { getCollection, type CollectionEntry } from 'astro:content';
import { iso } from './site';

/** Turmas futuras em ordem de data. O navegador ainda esconde as que passarem depois da publicação. */
export const proximas = async (): Promise<CollectionEntry<'agenda'>[]> => {
  const hoje = iso(new Date());
  return (await getCollection('agenda', ({ data }) => iso(data.fim ?? data.inicio) >= hoje)).sort(
    (a, b) => +a.data.inicio - +b.data.inicio,
  );
};
