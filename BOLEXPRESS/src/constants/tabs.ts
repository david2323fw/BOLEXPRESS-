import type { Href } from 'expo-router';
import type { AndroidSymbol, SymbolViewProps } from 'expo-symbols';

/** Nombre de SF Symbol (iOS), tomado del tipo de expo-symbols. */
type SFSymbol = Extract<SymbolViewProps['name'], string>;

/**
 * Fuente única de verdad para las pestañas inferiores (sesión iniciada).
 */
export type AppTab = {
  name: 'index' | 'catalogo' | 'enviar' | 'pedidos' | 'perfil';
  href: Href;
  label: string;
  sf: SFSymbol;
  md: AndroidSymbol;
  /** Muestra el contador de pedidos en curso. */
  showsOrderCount?: boolean;
};

export const APP_TABS: AppTab[] = [
  // `(tabs)/index` se sirve en `/`; los tipos generados sólo listan `/index`.
  { name: 'index', href: '/' as Href, label: 'Inicio', sf: 'house.fill', md: 'home' },
  { name: 'catalogo', href: '/catalogo', label: 'Catálogo', sf: 'bag.fill', md: 'storefront' },
  { name: 'enviar', href: '/enviar', label: 'Enviar', sf: 'shippingbox.fill', md: 'package_2' },
  {
    name: 'pedidos',
    href: '/pedidos',
    label: 'Pedidos',
    sf: 'cart.fill',
    md: 'shopping_cart',
    showsOrderCount: true,
  },
  { name: 'perfil', href: '/perfil', label: 'Perfil', sf: 'person.crop.circle.fill', md: 'account_circle' },
];
