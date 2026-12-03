import { Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';

import { styles } from './styles';

type Props = {
  title: string;
  code: string;
  statusLabel: string;
};

/** Fila con el nombre del paquete, su código y el estado actual. */
export function ShipmentSummary({ title, code, statusLabel }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.icon}>
        <AppIcon name="package" size={21} color={Palette.primary} />
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>Código de envío: {code}</Text>
      </View>

      <View style={styles.badge}>
        <Text style={styles.badgeText}>{statusLabel}</Text>
      </View>
    </View>
  );
}
