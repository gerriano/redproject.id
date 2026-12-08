// Digital name cards, reached only through the QR code printed on each person's card
// (Canva design "Name Card RED", pages 2-4). The QR codes are already printed, so the
// slugs below are fixed: changing one breaks a card in someone's wallet.
//
// These pages are deliberately unlisted: noindex meta, not in the sitemap, not linked from
// the site, and not named in robots.txt (listing them there would advertise them).
//
// Photos: square, at least 192x192 (400x400 preferred), cropped on the face, in src/assets/team/.
// Without one the card shows initials.

import type { ImageMetadata } from 'astro';
import rezkyPhoto from '../assets/team/rezky.webp';
import davitPhoto from '../assets/team/davit.webp';
import edgarPhoto from '../assets/team/edgar.webp';

export interface CardPerson {
  slug: string; // URL is /nc-<slug>
  firstName: string;
  lastName: string;
  title: string;
  email: string;
  phone: { number: string; display: string }; // number: digits only, country code first
  photo?: ImageMetadata;
}

export const team: CardPerson[] = [
  {
    slug: 'rezky',
    firstName: 'Rezky',
    lastName: 'Aditya Putra',
    title: 'Head of Creative',
    email: 'rezky@redproject.id',
    phone: { number: '6287883647771', display: '+62 8788-364-7771' },
    photo: rezkyPhoto,
  },
  {
    slug: 'davit',
    firstName: 'Davit',
    lastName: 'Febuan',
    title: 'Head of Operations',
    email: 'davit@redproject.id',
    phone: { number: '6281806649221', display: '+62 818-0664-9221' },
    photo: davitPhoto,
  },
  {
    slug: 'edgar',
    firstName: 'Edgar',
    lastName: 'Gerriano',
    title: 'Head of Strategy',
    email: 'edgar@redproject.id',
    phone: { number: '6281932932074', display: '+62 81-932-932-074' },
    photo: edgarPhoto, // from gerriano.com
  },
];

export const fullName = (p: CardPerson) => `${p.firstName} ${p.lastName}`;
export const cardPath = (p: CardPerson) => `/nc-${p.slug}`;
export const initials = (p: CardPerson) => `${p.firstName[0]}${p.lastName[0]}`.toUpperCase();
