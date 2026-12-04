import { Pressable, Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';
import { formatBs } from '@/features/checkout/quote';

import { styles } from './styles';

type Props = {
  itemCount: number;
  itemsTotal: number;
  onContinue: () => void;
};

/** Barra flotante con el resumen de lo reservado. */
export function BasketBar({ itemCount, itemsTotal, onContinue }: Props) {
  return (
    <Pressable
      style={({ pressed }) => [styles.bar, pressed && styles.pressed]}
      onPress={onContinue}
      accessibilityRole="button"
    >
      <View style={styles.count}>
        <Text style={styles.countText}>{itemCount}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>Continuar con el envío</Text>
        <Text style={styles.subtitle}>Productos: {formatBs(itemsTotal)}</Text>
      </View>
      <AppIcon name="arrowRight" size={20} color={Palette.white} />
    </Pressable>
  );
}
