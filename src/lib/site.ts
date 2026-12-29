export const site = {
  nome: 'Marumby Montanhismo',
  descricao:
    'Escola de montanhismo na Serra do Mar do Paraná. Capacitações em montanhismo, escalada em rocha e gelo, condução de grupos, primeiros socorros, busca e resgate desde 2001.',
  telefone: '(41) 99119-6727',
  whatsapp: '5541991196727',
  email: 'falecom@marumby.tur.br',
  endereco: 'Rua Argemiro F. da Cruz, 540, Borda do Campo, Quatro Barras/PR, CEP 83420-000',
  cnpj: '04.461.732/0001-30',
  cadastur: '18.033960.75.0001-8',
  instagram: 'https://www.instagram.com/marumbymontanhismo',
  facebook: 'https://www.facebook.com/marumbymontanhismo',
};

export const menu = [
  { href: '/consultoria/', texto: 'Consultoria' },
  { href: '/atividades/', texto: 'Capacitações' },
  { href: '/agenda/', texto: 'Agenda' },
  { href: '/galeria/', texto: 'Galeria' },
  { href: '/sobre/', texto: 'Sobre' },
  { href: '/blog/', texto: 'Blog' },
];

export const perfis = {
  iniciante: { filtro: 'Estou começando', frase: 'Nunca subi uma montanha', texto: 'Um dia guiado ou um curso básico, a partir dos 7 anos.' },
  praticante: { filtro: 'Já pratico', frase: 'Já pratico e quero evoluir', texto: 'Aperfeiçoamento, autorresgate, gelo e primeiros socorros.' },
  condutor: { filtro: 'Conduzo grupos', frase: 'Conduzo grupos na natureza', texto: 'Formação de condutores, técnicas verticais, busca e resgate.' },
  corporacao: { filtro: 'Parque, empresa ou grupo', frase: 'Represento uma instituição', texto: 'Busca e resgate, resgate com cordas e palestras.' },
} as const;

/** "Escalada em rocha" → "escalada-em-rocha", para os filtros no endereço da página. */
export const slug = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\W+/g, '-');

export const whats = (mensagem = 'Olá! Vim pelo site e gostaria de conversar com a Marumby.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;

const fuso = { timeZone: 'UTC' } as const; // datas do conteúdo não têm hora
export const dia = (d: Date) => d.toLocaleDateString('pt-BR', { ...fuso, day: '2-digit' });
export const mes = (d: Date) => d.toLocaleDateString('pt-BR', { ...fuso, month: 'long' });
export const dataLonga = (d: Date) =>
  d.toLocaleDateString('pt-BR', { ...fuso, day: 'numeric', month: 'long', year: 'numeric' });
export const mesAno = (d: Date) => d.toLocaleDateString('pt-BR', { ...fuso, month: 'long', year: 'numeric' });
export const iso = (d: Date) => d.toISOString().slice(0, 10);
/** 13/03 - 21/03, como aparece na página da agenda. */
export const diaMes = (d: Date) => d.toLocaleDateString('pt-BR', { ...fuso, day: '2-digit', month: '2-digit' });
export const periodo = (inicio: Date, fim?: Date) => {
  if (!fim || iso(fim) === iso(inicio)) return dataLonga(inicio);
  const mesmoMes = iso(fim).slice(0, 7) === iso(inicio).slice(0, 7);
  return `${mesmoMes ? inicio.getUTCDate() : dataLonga(inicio)} a ${dataLonga(fim)}`;
};
/** Tempo de leitura a 200 palavras por minuto; marcas de lista e títulos não contam. */
export const minutos = (texto = '') => Math.max(1, Math.round((texto.match(/\S*[\p{L}\p{N}]\S*/gu)?.length ?? 0) / 200));
