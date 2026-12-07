import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '../../data/site';
import { team, fullName, type CardPerson } from '../../data/team';

// "Save Contact" file for each digital name card: /nc-<slug>/contact.vcf
export const getStaticPaths = (() =>
  team.map((person) => ({ params: { person: person.slug }, props: { person } }))) satisfies GetStaticPaths;

const esc = (v: string) => v.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');

export const GET: APIRoute = ({ props }) => {
  const p = (props as { person: CardPerson }).person;
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${esc(p.lastName)};${esc(p.firstName)};;;`,
    `FN:${esc(fullName(p))}`,
    `ORG:${esc(site.name)}`,
    `TITLE:${esc(p.title)}`,
    `TEL;TYPE=CELL,VOICE:+${p.phone.number}`,
    `EMAIL;TYPE=INTERNET,WORK:${p.email}`,
    `URL:${site.url}`,
    'END:VCARD',
  ];
  return new Response(lines.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8' },
  });
};
