import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import type { StyleProp, ViewStyle } from 'react-native';

/**
 * Íconos de la app con su nombre para cada plataforma.
 * SF Symbols en iOS y Material Symbols en Android/web: si sólo se pasa el
 * nombre de iOS, el ícono queda vacío en Android y en web.
 */
const ICONS = {
  bell: { ios: 'bell.fill', android: 'notifications', web: 'notifications' },
  plus: { ios: 'plus', android: 'add', web: 'add' },
  chevronRight: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  user: { ios: 'person.crop.circle.fill', android: 'account_circle', web: 'account_circle' },
  copy: { ios: 'doc.on.doc.fill', android: 'content_copy', web: 'content_copy' },
  history: { ios: 'clock.arrow.circlepath', android: 'history', web: 'history' },
  location: { ios: 'location.fill', android: 'location_on', web: 'location_on' },
  home: { ios: 'house.fill', android: 'home', web: 'home' },
  truck: { ios: 'truck.box.fill', android: 'local_shipping', web: 'local_shipping' },
  destination: { ios: 'mappin.and.ellipse', android: 'pin_drop', web: 'pin_drop' },
  package: { ios: 'shippingbox.fill', android: 'package_2', web: 'package_2' },
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  arrowRight: { ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' },
} satisfies Record<string, SymbolViewProps['name']>;

export type AppIconName = keyof typeof ICONS;

type AppIconProps = {
  name: AppIconName;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
};

export function AppIcon({ name, size = 20, color, style }: AppIconProps) {
  return <SymbolView name={ICONS[name]} size={size} tintColor={color} style={style} />;
}
