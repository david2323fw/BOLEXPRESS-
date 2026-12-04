
import type { ImageSourcePropType } from 'react-native';

/**
 * Fuente única de verdad para las pestañas inferiores.
 */
export type AppTab = {
  name: string;
  href: '/' | '/explore' | '/formulario' | '/provincial' | '/mapa';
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
  {
    name: 'provincial',
    href: '/provincial',
    label: 'Provincial',
    icon: require('@/assets/images/tabIcons/explore.png'),
  },
  {
    name: 'mapa',
    href: '/mapa',
    label: 'Mapa',
    icon: require('@/assets/images/tabIcons/explore.png'),
  },
];
