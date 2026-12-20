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
  benefits: string[];
  howToUse: string;
  ingredients: string;
}

/**
 * Reemplaza este número por tu número real de WhatsApp en formato internacional
 * (código de país + número, sin el símbolo "+" ni espacios). Ejemplo: '51987654321'
 */
export const WHATSAPP_PHONE = '51999999999';

export const products: Product[] = [
  {
    id: 'jabon-turmalina',
    name: 'Jabón de Turmalina',
    category: 'Cuidado Corporal',
    badge: 'Estrella HGW',
    description:
      'Jabón revitalizante de turmalina negra formulado para limpiar profundamente la piel, controlar el exceso de grasa, aliviar irritaciones y favorecer una sensación de descanso y bienestar diario.',
    presentation: '100 g · Skin Revitalizing Soap',
    price: 14.9,
    originalPrice: 18.5,
    image: '/images/flyers/flyer-jabon-turmalina.jpg',
    alt: 'Jabón de Turmalina Skin Revitalizing Soap con minerales de turmalina negra',
    tags: ['Mineral natural', 'Uso diario', 'Control acné'],
    benefits: [
      'Previene y combate el acné',
      'Combate la psoriasis',
      'Elimina el mal olor corporal',
      'Limpia y aumenta la elasticidad de la piel',
      'Ayuda con problemas de insomnio',
      'Mejora la circulación, dolores de cabeza y muscular',
      'Reduce irritaciones',
      'Mejora los problemas de la piel causados por el maquillaje',
      'Controla la grasa que genera el acné',
      'Aclara manchas',
      'Ayuda a reducir el estrés',
    ],
    howToUse:
      'Humedecer la piel con agua tibia, frotar el jabón hasta formar espuma suave, masajear con movimientos circulares durante 1 a 2 minutos en rostro o cuerpo y enjuagar con abundante agua. Usar mañana y noche.',
    ingredients:
      'Polvo mineral de turmalina negra, base limpiadora suave de origen vegetal, glicerina hidratante y extractos botánicos calmantes.',
  },
  {
    id: 'te-verde-matcha',
    name: 'Té Verde Matcha Orgánico',
    category: 'Infusiones',
    badge: 'Más vendido',
    description:
      'Hojas jóvenes molidas en piedra, ricas en antioxidantes naturales para energía sostenida y calma mental sin picos de nerviosismo.',
    presentation: '100 g · Grado ceremonial',
    price: 24.9,
    originalPrice: 29.5,
    image: '/images/products/te-verde-organico.jpg',
    alt: 'Lata minimalista blanca y verde de Té Verde Matcha Orgánico con hojas frescas',
    tags: ['100% Orgánico', 'Sin azúcar'],
    benefits: [
      'Aporta energía sostenida y enfoque mental sin nerviosismo',
      'Alto contenido de antioxidantes (catequinas EGCG)',
      'Favorece el metabolismo y la depuración natural',
      'Sabor suave, cremoso y sin azúcares añadidos',
    ],
    howToUse:
      'Disolver 1/2 cucharadita (1.5 g) en 70 ml de agua caliente a 80 °C (sin hervir), batir vigorosamente hasta espumar y disfrutar solo o con bebida vegetal.',
    ingredients: '100% hojas seleccionadas de té verde Camellia sinensis molidas a la piedra.',
  },
  {
    id: 'aceite-eucalipto',
    name: 'Aceite Esencial de Eucalipto',
    category: 'Aromaterapia',
    badge: 'Puro',
    description:
      'Destilado al vapor de hojas silvestres. Ideal para despejar las vías respiratorias, purificar ambientes y relajar la tensión acumulada.',
    presentation: '30 ml · Gotero de vidrio',
    price: 18.5,
    originalPrice: 22.9,
    image: '/images/products/aceite-esencial-eucalipto.jpg',
    alt: 'Frasco gotero de vidrio verde esmeralda con aceite esencial de eucalipto',
    tags: ['Prensado puro', 'Vegano'],
    benefits: [
      'Despeja y refresca las vías respiratorias naturalmente',
      'Purifica y revitaliza el ambiente del hogar u oficina',
      'Ideal para masajes relajantes diluido en aceite portador',
      'Destilación lenta al vapor 100% pura sin diluir',
    ],
    howToUse:
      'Añadir de 3 a 5 gotas en un difusor de aromas con agua, o mezclar 2 gotas con una cucharada de aceite portador para masaje corporal.',
    ingredients: 'Aceite esencial 100% puro de hojas de Eucalyptus globulus.',
  },
  {
    id: 'espirulina-bio',
    name: 'Espirulina Bio en Tabletas',
    category: 'Suplementos',
    badge: 'Orgánico',
    description:
      'Superalimento verde fuente de proteína vegetal, hierro y clorofila para fortalecer la vitalidad diaria y apoyar tus defensas.',
    presentation: '180 tabletas · 500 mg',
    price: 27.0,
    originalPrice: 31.5,
    image: '/images/products/espirulina-natural.jpg',
    alt: 'Frasco boticario de vidrio con tabletas verdes de espirulina natural',
    tags: ['Proteína vegetal', 'Sin gluten'],
    benefits: [
      'Alta concentración de proteína vegetal biodisponible',
      'Fuente natural de hierro, clorofila y vitaminas del complejo B',
      'Apoya la vitalidad diaria y recuperación física',
      'Libre de gluten, lactosa y conservantes artificiales',
    ],
    howToUse:
      'Tomar de 4 a 6 tabletas al día con un vaso de agua, preferiblemente antes de las comidas principales.',
    ingredients: '100% microalga Spirulina platensis orgánica prensada en frío.',
  },
  {
    id: 'jabon-aloe-vera',
    name: 'Jabón Artesanal de Aloe Vera',
    category: 'Cuidado Corporal',
    badge: 'Artesanal',
    description:
      'Elaborado en frío con pulpa fresca de sábila y aceite de oliva virgen para hidratar, suavizar y calmar pieles sensibles.',
    presentation: '120 g · Proceso en frío',
    price: 11.9,
    image: '/images/products/jabon-aloe-vera.jpg',
    alt: 'Barras de jabón artesanal verde salvia y blanco junto a una hoja de aloe vera',
    tags: ['Sin sulfatos', 'Biodegradable'],
    benefits: [
      'Hidrata y calma pieles secas o sensibles desde el primer uso',
      'Limpia suavemente respetando el pH natural de la piel',
      'Elaboración artesanal en frío que conserva sus nutrientes',
      'Fórmula biodegradable libre de sulfatos agresivos',
    ],
    howToUse:
      'Aplicar sobre la piel húmeda, masajear hasta crear una espuma cremosa y enjuagar con agua tibia. Conservar en jabonera con drenaje.',
    ingredients: 'Aceite de oliva virgen, pulpa fresca de Aloe barbadensis, aceite de coco y manteca de karité.',
  },
  {
    id: 'serum-botanico',
    name: 'Sérum Facial Botánico',
    category: 'Cuidado Facial',
    badge: 'Nuevo',
    description:
      'Concentrado de té verde, romero y ácido hialurónico vegetal que revitaliza, hidrata en profundidad y equilibra la luminosidad natural del rostro.',
    presentation: '50 ml · Envase dosificador',
    price: 34.0,
    originalPrice: 39.0,
    image: '/images/products/serum-botanico.jpg',
    alt: 'Frasco blanco mate de sérum facial botánico con hojas de romero y té verde',
    tags: ['Dermatológico', 'Cruelty-free'],
    benefits: [
      'Hidratación profunda de rápida absorción sin sensación grasa',
      'Unifica el tono y aporta luminosidad natural al rostro',
      'Calma rojeces y protege frente al estrés oxidativo',
      'Sin parabenos, sin siliconas y libre de crueldad animal',
    ],
    howToUse:
      'Aplicar 2 a 3 gotas sobre el rostro y cuello limpios, dando suaves toques con las yemas de los dedos antes de tu crema hidratante.',
    ingredients: 'Extracto de té verde, hidrolato de romero, ácido hialurónico vegetal y niacinamida.',
  },
  {
    id: 'crema-calendula',
    name: 'Crema Nutritiva de Caléndula',
    category: 'Cuidado Facial',
    description:
      'Fórmula ligera de rápida absorción con extracto botánico calmante para restaurar y proteger la barrera cutánea día y noche.',
    presentation: '75 ml · Tarro cerámico',
    price: 22.5,
    originalPrice: 26.9,
    image: '/images/products/crema-calendula.jpg',
    alt: 'Tarro cerámico blanco con tapa verde bosque de crema nutritiva natural',
    tags: ['Sin parabenos', 'Piel sensible'],
    benefits: [
      'Restaura y fortalece la barrera protectora de la piel',
      'Alivia sequedad, tirantez y sensibilidad cutánea',
      'Textura sedosa de rápida absorción para día y noche',
      'Apta para pieles delicadas y reactivas',
    ],
    howToUse:
      'Aplicar una pequeña cantidad sobre rostro y cuello limpios con suaves movimientos ascendentes por la mañana y por la noche.',
    ingredients: 'Extracto de flor de Calendula officinalis, escualano vegetal, manteca de karité y vitamina E.',
  },
];
