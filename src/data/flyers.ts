export type FlyerTheme = 'light' | 'forest' | 'sage' | 'pure';

export interface ProductFlyer {
  id: string;
  editionCode: string;
  shortLabel: string;
  kicker: string;
  titleLine1: string;
  titleAccent: string;
  description: string;
  specs: {
    label: string;
    value: string;
  }[];
  stampText: string;
  price: string;
  originalPrice?: string;
  ctaText: string;
  theme: FlyerTheme;
  image: string;
  alt: string;
}

export const productFlyers: ProductFlyer[] = [
  {
    id: 'flyer-matcha',
    editionCode: 'FLYER 01 · INFUSIONES',
    shortLabel: 'Matcha Orgánico',
    kicker: 'Cosecha de primavera · -15% lanzamiento',
    titleLine1: 'Té Verde',
    titleAccent: 'Matcha Orgánico',
    description:
      'Hojas jóvenes molidas lentamente en piedra. Energía serena, clorofila viva y antioxidantes puros sin azúcares añadidos.',
    specs: [
      { label: 'Pureza', value: '100% Orgánico' },
      { label: 'Grado', value: 'Ceremonial' },
      { label: 'Contenido', value: '100 g hermético' },
    ],
    stampText: '100% ORGÁNICO · COSECHA PURA · ',
    price: '$24.90',
    originalPrice: '$29.50',
    ctaText: 'Solicitar ahora',
    theme: 'light',
    image: '/images/flyers/flyer-matcha.jpg',
    alt: 'Flyer editorial de Té Verde Matcha Orgánico',
  },
  {
    id: 'flyer-eucalipto',
    editionCode: 'FLYER 02 · AROMATERAPIA',
    shortLabel: 'Eucalipto Puro',
    kicker: 'Destilación lenta al vapor · Sin diluir',
    titleLine1: 'Aceite Esencial',
    titleAccent: 'de Eucalipto',
    description:
      'Esencia silvestre embotellada en vidrio esmeralda para despejar la respiración y devolver calma botánica a tus espacios.',
    specs: [
      { label: 'Extracción', value: 'Vapor puro' },
      { label: 'Origen', value: 'Hojas silvestres' },
      { label: 'Envase', value: 'Gotero 30 ml' },
    ],
    stampText: 'DESTILACIÓN PURA · AROMATERAPIA · ',
    price: '$18.50',
    ctaText: 'Explorar esencia',
    theme: 'forest',
    image: '/images/flyers/flyer-eucalipto.jpg',
    alt: 'Flyer editorial de Aceite Esencial de Eucalipto sobre fondo verde bosque',
  },
  {
    id: 'flyer-serum',
    editionCode: 'FLYER 03 · CUIDADO FACIAL',
    shortLabel: 'Sérum Botánico',
    kicker: 'Nueva fórmula vegetal · Piel luminosa',
    titleLine1: 'Sérum Facial',
    titleAccent: 'Botánico Activo',
    description:
      'Concentrado ligero de té verde, romero fresco y ácido hialurónico vegetal que equilibra e hidrata sin saturar la piel.',
    specs: [
      { label: 'Fórmula', value: 'Sin parabenos' },
      { label: 'Ética', value: 'Cruelty-free' },
      { label: 'Formato', value: '50 ml vidrio' },
    ],
    stampText: 'FÓRMULA BOTÁNICA · SIN PARABENOS · ',
    price: '$34.00',
    originalPrice: '$39.00',
    ctaText: 'Conocer fórmula',
    theme: 'sage',
    image: '/images/flyers/flyer-serum.jpg',
    alt: 'Flyer editorial de Sérum Facial Botánico con romero y té verde',
  },
  {
    id: 'flyer-pack',
    editionCode: 'FLYER 04 · PACK BIENESTAR',
    shortLabel: 'Pack Espirulina + Aloe',
    kicker: 'Edición especial · Ahorro del 20%',
    titleLine1: 'Rutina Verde',
    titleAccent: 'Espirulina & Aloe',
    description:
      'Vitalidad interior y cuidado artesanal de la piel en un solo conjunto: espirulina bio en tabletas y jabones en frío de sábila.',
    specs: [
      { label: 'Tipo', value: '100% Vegano' },
      { label: 'Incluye', value: '180 tabs + 2 jabones' },
      { label: 'Beneficio', value: 'Envío incluido' },
    ],
    stampText: 'EDICIÓN BIENESTAR · 100% VEGANO · ',
    price: '$35.90',
    originalPrice: '$44.90',
    ctaText: 'Llevar pack verde',
    theme: 'pure',
    image: '/images/flyers/flyer-pack-natural.jpg',
    alt: 'Flyer editorial de Pack Bienestar Natural con espirulina y jabones de aloe vera',
  },
];
