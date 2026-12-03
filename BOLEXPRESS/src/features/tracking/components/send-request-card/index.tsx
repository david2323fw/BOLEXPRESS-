import { Pressable, Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';

import { styles } from './styles';

type Props = {
  onPress: () => void;
};

export function SendRequestCard({ onPress }: Props) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={onPress}
      accessibilityRole="button"
    >
      <View style={styles.icon}>
        <AppIcon name="plus" size={25} color={Palette.primary} />
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>Solicitar envío</Text>
        <Text style={styles.description}>Envía paquetes de forma rápida y segura</Text>
      </View>

      <AppIcon name="chevronRight" size={20} color={Palette.white} />
    </Pressable>
  );
}
