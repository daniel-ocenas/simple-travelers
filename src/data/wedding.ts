export interface WeddingProgramItem {
  time?: string;
  title: string;
  description?: string;
}

export interface WeddingProgramBlock {
  title: string;
  items: WeddingProgramItem[];
}

export interface WeddingPaletteColor {
  name: string;
  className: string;
}

export interface WeddingPlace {
  id: string;
  label: string;
  description: string;
  mapUrl: string;
  coordinates: { lat: number; lon: number };
  markerClassName: string;
}

export interface WeddingContact {
  name: string;
  phone: string;
}

export const WEDDING = {
  motto: 'Láska hory prenáša',
  bride: 'Lívia',
  groom: 'Daniel',
  date: '2027-07-08T14:00:00+02:00',
  dateLabel: '8. júl 2027',
  timeLabel: 'o 14. hodine',
  venue: {
    name: 'Stodola na poli',
    town: 'Habovka',
    places: [
      {
        id: 'ceremony',
        label: 'Svadobný obrad',
        description: 'Lúka',
        mapUrl: 'https://mapy.com/s/boketecegu',
        coordinates: { lat: 49.2880281, lon: 19.5877954 },
        markerClassName: 'bg-wedding-burgundy',
      },
      {
        id: 'reception',
        label: 'Svadobná hostina',
        description: 'Stodola na poli',
        mapUrl: 'https://mapy.com/s/kehehazahe',
        coordinates: { lat: 49.284022799, lon: 19.589813948 },
        markerClassName: 'bg-wedding-navy',
      },
    ] satisfies WeddingPlace[],
  },
  poem: [
    'Spoločnou cestou ísť,',
    'v láske svoj život žiť.',
    'Splniť si krásny sen,',
    'to všetko začne v tento deň.',
  ],
  program: [
    {
      title: 'Obrad na lúke',
      items: [
        {
          time: '14:00',
          title: 'Svadobný obrad',
          description: 'Spoločné fotenie',
        },
      ],
    },
    {
      title: 'Hostina v stodole',
      items: [
        { time: '17:00', title: 'Svadobná hostina' },
        { time: '18:45', title: 'Hra' },
        { time: '19:00', title: 'Prvý tanec', description: 'Tanec s rodičmi' },
      ],
    },
    {
      title: 'Večerný program',
      items: [
        { time: '21:30', title: 'Program mladomanželov' },
        {
          time: '22:30',
          title: 'Krájanie torty',
          description: 'Hádzanie kytice',
        },
        { time: '0:00', title: 'Čepčenie' },
        { title: 'Voľná zábava' },
      ],
    },
  ] satisfies WeddingProgramBlock[],
  dressCode: {
    title: 'Západ slnka na horách',
    text: 'Potešíte nás, ak svoj outfit zladíte s farbami našej svadobnej palety.',
    palette: [
      { name: 'Marhuľová', className: 'bg-wedding-peach' },
      { name: 'Horčicová', className: 'bg-wedding-mustard' },
      { name: 'Bordová', className: 'bg-wedding-burgundy' },
      { name: 'Holubia modrá', className: 'bg-wedding-sky' },
      { name: 'Tmavomodrá', className: 'bg-wedding-navy' },
      { name: 'Olivová', className: 'bg-wedding-olive' },
    ] satisfies WeddingPaletteColor[],
  },
  gifts: [
    'Dary nosiť, to je ťažké,',
    'nemá každý miesto v taške.',
    'Čo rozžiari naše očká,',
    'no predsa tenká obáločka.',
  ],
  accommodation:
    'Ak chcete prespať, dajte nám vedieť pri potvrdení účasti — radi pomôžeme s ubytovaním v okolí Habovky.',
  rsvp: {
    deadlineLabel: '1. mája 2027',
    contacts: [
      { name: 'Lívia', phone: '+421 900 000 000' },
      { name: 'Daniel', phone: '+421 900 000 000' },
    ] satisfies WeddingContact[],
  },
};
