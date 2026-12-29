import { getCollection, type CollectionEntry } from 'astro:content';
import { diaMes, iso } from './site';

type Turma = CollectionEntry<'agenda'>;
const porInicio = (a: Turma, b: Turma) => +a.data.inicio - +b.data.inicio;

/** Turmas futuras em ordem de data. O navegador ainda esconde as que passarem depois da publicação. */
export const proximas = async (): Promise<Turma[]> => {
  const hoje = iso(new Date());
  return (await getCollection('agenda', ({ data }) => !data.exemplo && iso(data.fim ?? data.inicio) >= hoje)).sort(porInicio);
};

/**
 * Todas as turmas, da mais antiga para a mais recente. As de exemplo só aparecem em
 * `npm run dev` ou com EXEMPLOS=1, e apenas enquanto não houver nenhuma de verdade.
 */
export const todas = async (): Promise<Turma[]> => {
  const itens = (await getCollection('agenda')).sort(porInicio);
  const reais = itens.filter((t) => !t.data.exemplo);
  const mostraExemplos = import.meta.env.DEV || process.env.EXEMPLOS === '1';
  return reais.length || !mostraExemplos ? reais : itens;
};

/** "13/03 - 21/03. Quatro Barras, PR." */
export const linha = ({ data: d }: Turma) => {
  const dias = d.fim && iso(d.fim) !== iso(d.inicio) ? `${diaMes(d.inicio)} - ${diaMes(d.fim)}` : diaMes(d.inicio);
  const aviso = { aberta: '', 'ultimas-vagas': ' Últimas vagas.', lotada: ' Turma lotada.', cancelada: ' Cancelada.' }[d.situacao];
  return `${dias}. ${d.local}.${aviso}`;
};
