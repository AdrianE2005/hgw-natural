export type FlyerTheme = 'light' | 'forest' | 'sage' | 'pure';

export interface FeaturedFlyerItem {
  name: string;
  spec: string;
  price: string;
  normalPrice?: string;
}

export interface ProductFlyer {
  id: string;
  productId?: string;
  shortLabel: string;
  fullArtwork?: boolean;
  campaignLine1: string;
  campaignLine2: string;
  ribbonHighlight: string;
  ribbonRest: string;
  promoSubtitle: string;
  ctaText: string;
  ctaHref: string;
  featuredItems: FeaturedFlyerItem[];
  theme: FlyerTheme;
  image: string;
  alt: string;
}

export const productFlyers: ProductFlyer[] = [
  {
    id: 'flyer-jabon-turmalina',
    productId: 'jabon-turmalina',
    shortLabel: 'Jabón de Turmalina',
    fullArtwork: true,
    campaignLine1: 'Jabón de',
    campaignLine2: 'Turmalina',
    ribbonHighlight: 'destacado HGW',
    ribbonRest: 'revitaliza tu piel',
    promoSubtitle: 'Limpieza profunda mineral con beneficios para tu piel y descanso.',
    ctaText: 'ver producto',
    ctaHref: '#catalogo-productos',
    featuredItems: [],
    theme: 'light',
    image: '/images/flyers/flyer-jabon-turmalina.jpg',
    alt: 'Flyer promocional de Jabón de Turmalina Skin Revitalizing Soap con sus 11 beneficios principales',
  },
  {
    id: 'flyer-matcha',
    productId: 'te-verde-matcha',
    shortLabel: 'Matcha Orgánico',
    campaignLine1: 'Energía',
    campaignLine2: 'Natural',
    ribbonHighlight: 'te fascina',
    ribbonRest: 'sentirte bien',
    promoSubtitle: '¡sorprende y regala bienestar cada mañana!',
    ctaText: 'ver producto',
    ctaHref: '#catalogo-productos',
    featuredItems: [
      {
        name: 'Té Verde Matcha Orgánico',
        spec: '100 g · grado ceremonial molido en piedra',
        price: '$24.90',
        normalPrice: '$29.50',
      },
      {
        name: 'Pack Ritual Matcha + Batidor',
        spec: '100 g orgánico + chasen de bambú',
        price: '$36.90',
        normalPrice: '$44.00',
      },
    ],
    theme: 'light',
    image: '/images/flyers/flyer-matcha.jpg',
    alt: 'Té Verde Matcha Orgánico de HGW Natura Store con hojas frescas',
  },
  {
    id: 'flyer-eucalipto',
    productId: 'aceite-eucalipto',
    shortLabel: 'Eucalipto Puro',
    campaignLine1: 'Aroma',
    campaignLine2: 'Botánico',
    ribbonHighlight: 'esencia pura',
    ribbonRest: 'en tu hogar',
    promoSubtitle: '¡despeja tu mente con destilación 100% pura!',
    ctaText: 'ver aromaterapia',
    ctaHref: '#catalogo-productos',
    featuredItems: [
      {
        name: 'Aceite Esencial Eucalipto',
        spec: '30 ml · gotero vidrio esmeralda',
        price: '$18.50',
        normalPrice: '$22.90',
      },
      {
        name: 'Dúo Respira & Calma',
        spec: 'Eucalipto 30 ml + Difusor cerámico',
        price: '$34.90',
        normalPrice: '$42.00',
      },
    ],
    theme: 'forest',
    image: '/images/flyers/flyer-eucalipto.jpg',
    alt: 'Aceite Esencial de Eucalipto HGW sobre pedestal de mármol',
  },
  {
    id: 'flyer-serum',
    productId: 'serum-botanico',
    shortLabel: 'Sérum Botánico',
    campaignLine1: 'Piel',
    campaignLine2: 'Luminosa',
    ribbonHighlight: 'fórmula verde',
    ribbonRest: 'sin parabenos',
    promoSubtitle: '¡hidrata y equilibra tu rostro naturalmente!',
    ctaText: 'ver cuidado facial',
    ctaHref: '#catalogo-productos',
    featuredItems: [
      {
        name: 'Sérum Facial Botánico',
        spec: '50 ml · té verde, romero y hialurónico',
        price: '$34.00',
        normalPrice: '$39.00',
      },
      {
        name: 'Crema Nutritiva Caléndula',
        spec: '75 ml · restauración barrera cutánea',
        price: '$22.50',
        normalPrice: '$26.90',
      },
    ],
    theme: 'sage',
    image: '/images/flyers/flyer-serum.jpg',
    alt: 'Sérum Facial Botánico con hojas de romero y té verde fresco',
  },
  {
    id: 'flyer-pack',
    productId: 'espirulina-bio',
    shortLabel: 'Pack Espirulina + Aloe',
    campaignLine1: 'Rutina',
    campaignLine2: 'Verde',
    ribbonHighlight: '20% dcto.',
    ribbonRest: 'edición bienestar',
    promoSubtitle: '¡vitalidad diaria y cuidado artesanal en pack!',
    ctaText: 'ver catálogo',
    ctaHref: '#catalogo-productos',
    featuredItems: [
      {
        name: 'Pack Espirulina + Aloe Vera',
        spec: '180 tabletas bio + 2 jabones en frío',
        price: '$35.90',
        normalPrice: '$44.90',
      },
      {
        name: 'Espirulina Bio 500 mg',
        spec: '180 tabletas · proteína vegetal pura',
        price: '$27.00',
        normalPrice: '$31.50',
      },
    ],
    theme: 'pure',
    image: '/images/flyers/flyer-pack-natural.jpg',
    alt: 'Pack Bienestar Natural con espirulina bio y jabones artesanales de aloe vera',
  },
];
