export type ProductCategory = 'Comida' | 'Farmacia' | 'Tienda' | 'Regalos';

export type Product = {
  id: string;
  name: string;
  emoji: string;
  category: ProductCategory;
  description: string;
  /** Precio unitario en Bs. */
  price: number;
};

export const PRODUCT_CATEGORIES: ProductCategory[] = ['Comida', 'Farmacia', 'Tienda', 'Regalos'];

/** Catálogo de demostración: productos que BOLEXPRESS puede llevar a domicilio. */
export const PRODUCTS: Product[] = [
  {
    id: 'pizza',
    name: 'Pizza familiar',
    emoji: '🍕',
    category: 'Comida',
    description: 'Pizza de 8 porciones con queso y pepperoni.',
    price: 85,
  },
  {
    id: 'salteñas',
    name: 'Salteñas (docena)',
    emoji: '🥟',
    category: 'Comida',
    description: 'Doce salteñas de carne recién horneadas.',
    price: 96,
  },
  {
    id: 'hamburguesa',
    name: 'Combo hamburguesa',
    emoji: '🍔',
    category: 'Comida',
    description: 'Hamburguesa doble, papas y refresco.',
    price: 45,
  },
  {
    id: 'botiquin',
    name: 'Botiquín básico',
    emoji: '🩹',
    category: 'Farmacia',
    description: 'Curitas, gasas, alcohol y vendas.',
    price: 60,
  },
  {
    id: 'vitaminas',
    name: 'Vitamina C',
    emoji: '💊',
    category: 'Farmacia',
    description: 'Frasco de 30 tabletas efervescentes.',
    price: 35,
  },
  {
    id: 'canasta',
    name: 'Canasta familiar',
    emoji: '🧺',
    category: 'Tienda',
    description: 'Arroz, azúcar, aceite, fideo y leche.',
    price: 150,
  },
  {
    id: 'agua',
    name: 'Botellón de agua 20 L',
    emoji: '💧',
    category: 'Tienda',
    description: 'Agua purificada en botellón retornable.',
    price: 18,
  },
  {
    id: 'flores',
    name: 'Ramo de flores',
    emoji: '💐',
    category: 'Regalos',
    description: 'Ramo de rosas con tarjeta personalizada.',
    price: 120,
  },
  {
    id: 'torta',
    name: 'Torta de chocolate',
    emoji: '🎂',
    category: 'Regalos',
    description: 'Torta para 10 personas con dedicatoria.',
    price: 140,
  },
];
