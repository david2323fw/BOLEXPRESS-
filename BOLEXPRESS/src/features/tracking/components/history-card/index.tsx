import { Pressable, Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';

import { styles } from './styles';

type Props = {
  onPress?: () => void;
};

export function HistoryCard({ onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress} accessibilityRole="button">
      <View style={styles.icon}>
        <AppIcon name="history" size={24} color={Palette.primary} />
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>Historial de movimientos</Text>
        <Text style={styles.description}>Consulta tus envíos y recepciones anteriores</Text>
      </View>

      <AppIcon name="chevronRight" size={19} color={Palette.primary} />
    </Pressable>
  );
}
