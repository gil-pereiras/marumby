import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { iso, site } from '../../lib/site';

export async function getStaticPaths() {
  return (await getCollection('agenda', ({ data }) => !data.exemplo)).map((e) => ({ params: { id: e.id }, props: { e } }));
}

const limpo = (s: string) => s.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n');
const dobra = (linha: string) => {
  // iCalendar limita cada linha a 75 bytes; a continuação começa com espaço.
  const partes: string[] = [];
  let atual = '';
  for (const c of linha) {
    if (Buffer.byteLength(atual + c) > (partes.length ? 74 : 75)) { partes.push(atual); atual = ''; }
    atual += c;
  }
  return [...partes, atual].join('\r\n ');
};

export const GET: APIRoute = ({ props }) => {
  const { id, data: d } = (props as { e: CollectionEntry<'agenda'> }).e;
  const basico = (x: Date) => iso(x).replaceAll('-', '');
  const depois = new Date(+(d.fim ?? d.inicio) + 864e5); // DTEND é exclusivo
  const linhas = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Marumby Montanhismo//Agenda//PT', 'BEGIN:VEVENT',
    `UID:${id}@marumby.tur.br`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART;VALUE=DATE:${basico(d.inicio)}`, `DTEND;VALUE=DATE:${basico(depois)}`,
    `SUMMARY:${limpo(`${d.titulo} (Marumby)`)}`, `LOCATION:${limpo(d.local)}`,
    `DESCRIPTION:${limpo([d.horario, `WhatsApp ${site.telefone}`].filter(Boolean).join('\n'))}`,
    'END:VEVENT', 'END:VCALENDAR', '',
  ];
  return new Response(linhas.map(dobra).join('\r\n'), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
