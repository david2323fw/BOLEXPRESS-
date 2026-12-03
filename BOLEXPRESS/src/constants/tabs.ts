import type { ImageSourcePropType } from 'react-native';

/**
 * Fuente única de verdad para las pestañas inferiores.
 *
 * Tanto la barra nativa (app-tabs.tsx) como la de web (app-tabs.web.tsx)
 * se construyen a partir de esta lista. Para agregar una pestaña nueva:
 *   1. crea el archivo de ruta en src/app/<name>.tsx
 *   2. agrega una entrada aquí
 */
export type AppTab = {
  /** Nombre del archivo de ruta en src/app (sin extensión). */
  name: string;
  href: '/' | '/explore' | '/formulario';
  label: string;
  icon: ImageSourcePropType;
};

export const APP_TABS: AppTab[] = [
  {
    name: 'index',
    href: '/',
    label: 'Inicio',
    icon: require('@/assets/images/tabIcons/home.png'),
  },
  {
    name: 'explore',
    href: '/explore',
    label: 'Seguimiento',
    icon: require('@/assets/images/tabIcons/explore.png'),
  },
  {
    name: 'formulario',
    href: '/formulario',
    label: 'Formulario',
    icon: require('@/assets/images/tabIcons/explore.png'),
  },
];
