export const site = {
  nome: 'Marumby Montanhismo',
  descricao:
    'Escola de montanhismo na Serra do Mar do Paraná. Capacitações em montanhismo, escalada em rocha e gelo, trabalho seguro e resgate em ambiente vertical desde 2001.',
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
  { href: '/atividades/', texto: 'Atividades' },
  { href: '/consultoria/', texto: 'Consultoria' },
  { href: '/agenda/', texto: 'Agenda' },
  { href: '/galeria/', texto: 'Galeria' },
  { href: '/sobre/', texto: 'Sobre' },
  { href: '/blog/', texto: 'Blog' },
];

export const perfis = {
  iniciante: { filtro: 'Estou começando', frase: 'Nunca subi uma montanha', texto: 'Um dia guiado ou um curso básico, a partir dos 7 anos.' },
  praticante: { filtro: 'Já pratico', frase: 'Já pratico e quero evoluir', texto: 'Aperfeiçoamento, autorresgate, gelo e primeiros socorros.' },
  condutor: { filtro: 'Conduzo grupos', frase: 'Conduzo grupos na natureza', texto: 'Formação de condutores, técnicas verticais, busca e resgate.' },
  corporacao: { filtro: 'Corporação ou empresa', frase: 'Represento uma corporação ou empresa', texto: 'Bombeiros, militares, brigadas e profissionais que trabalham em altura.' },
} as const;

export const areas = { aventura: 'Aventura Segura', trabalho: 'Trabalho Seguro' } as const;
export const formatos = { dia: 'Um dia', curso: 'Curso', expedicao: 'Expedição', palestra: 'Palestra' } as const;

export const whats = (mensagem = 'Olá! Vim pelo site e gostaria de conversar com a Marumby.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;

const fuso = { timeZone: 'UTC' } as const; // datas do conteúdo não têm hora
export const dia = (d: Date) => d.toLocaleDateString('pt-BR', { ...fuso, day: '2-digit' });
export const mes = (d: Date) => d.toLocaleDateString('pt-BR', { ...fuso, month: 'long' });
export const dataLonga = (d: Date) =>
  d.toLocaleDateString('pt-BR', { ...fuso, day: 'numeric', month: 'long', year: 'numeric' });
export const mesAno = (d: Date) => d.toLocaleDateString('pt-BR', { ...fuso, month: 'long', year: 'numeric' });
export const iso = (d: Date) => d.toISOString().slice(0, 10);
export const periodo = (inicio: Date, fim?: Date) => {
  if (!fim || iso(fim) === iso(inicio)) return dataLonga(inicio);
  const mesmoMes = iso(fim).slice(0, 7) === iso(inicio).slice(0, 7);
  return `${mesmoMes ? inicio.getUTCDate() : dataLonga(inicio)} a ${dataLonga(fim)}`;
};
export const minutos = (texto = '') => Math.max(1, Math.round(texto.split(/\s+/).length / 200));
