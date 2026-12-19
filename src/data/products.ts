export interface Product {
  id: string;
  name: string;
  category: string;
  badge?: string;
  description: string;
  presentation: string;
  price: number;
  originalPrice?: number;
  image: string;
  alt: string;
  tags: string[];
}

export const products: Product[] = [
  {
    id: 'te-verde-matcha',
    name: 'Té Verde Matcha Orgánico',
    category: 'Infusiones',
    badge: 'Más vendido',
    description:
      'Hojas jóvenes molidas en piedra, ricas en antioxidantes naturales para energía sostenida y calma mental.',
    presentation: '100 g · Grado ceremonial',
    price: 24.9,
    originalPrice: 29.5,
    image: '/images/products/te-verde-organico.jpg',
    alt: 'Lata minimalista blanca y verde de Té Verde Matcha Orgánico con hojas frescas',
    tags: ['100% Orgánico', 'Sin azúcar'],
  },
  {
    id: 'aceite-eucalipto',
    name: 'Aceite Esencial de Eucalipto',
    category: 'Aromaterapia',
    badge: 'Puro',
    description:
      'Destilado al vapor de hojas silvestres. Ideal para despejar las vías respiratorias y purificar ambientes.',
    presentation: '30 ml · Gotero de vidrio',
    price: 18.5,
    image: '/images/products/aceite-esencial-eucalipto.jpg',
    alt: 'Frasco gotero de vidrio verde esmeralda con aceite esencial de eucalipto',
    tags: ['Prensado puro', 'Vegano'],
  },
  {
    id: 'espirulina-bio',
    name: 'Espirulina Bio en Tabletas',
    category: 'Suplementos',
    badge: 'Orgánico',
    description:
      'Superalimento verde fuente de proteína vegetal, hierro y clorofila para fortalecer la vitalidad diaria.',
    presentation: '180 tabletas · 500 mg',
    price: 27.0,
    image: '/images/products/espirulina-natural.jpg',
    alt: 'Frasco boticario de vidrio con tabletas verdes de espirulina natural',
    tags: ['Proteína vegetal', 'Sin gluten'],
  },
  {
    id: 'jabon-aloe-vera',
    name: 'Jabón Artesanal de Aloe Vera',
    category: 'Cuidado Corporal',
    badge: 'Artesanal',
    description:
      'Elaborado en frío con pulpa fresca de sábila y aceite de oliva virgen para hidratar y calmar pieles sensibles.',
    presentation: '120 g · Proceso en frío',
    price: 11.9,
    image: '/images/products/jabon-aloe-vera.jpg',
    alt: 'Barras de jabón artesanal verde salvia y blanco junto a una hoja de aloe vera',
    tags: ['Sin sulfatos', 'Biodegradable'],
  },
  {
    id: 'serum-botanico',
    name: 'Sérum Facial Botánico',
    category: 'Cuidado Facial',
    badge: 'Nuevo',
    description:
      'Concentrado de té verde, romero y ácido hialurónico vegetal que revitaliza y equilibra la luminosidad natural.',
    presentation: '50 ml · Envase dosificador',
    price: 34.0,
    originalPrice: 39.0,
    image: '/images/products/serum-botanico.jpg',
    alt: 'Frasco blanco mate de sérum facial botánico con hojas de romero y té verde',
    tags: ['Dermatológico', 'Cruelty-free'],
  },
  {
    id: 'crema-calendula',
    name: 'Crema Nutritiva de Caléndula',
    category: 'Cuidado Facial',
    description:
      'Fórmula ligera de rápida absorción con extracto botánico calmante para restaurar la barrera cutánea.',
    presentation: '75 ml · Tarro cerámico',
    price: 22.5,
    image: '/images/products/crema-calendula.jpg',
    alt: 'Tarro cerámico blanco con tapa verde bosque de crema nutritiva natural',
    tags: ['Sin parabenos', 'Piel sensible'],
  },
];
