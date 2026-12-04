import { Pressable, Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';

import { styles } from './styles';

type Props = {
  onPress: () => void;
};

export function ProfileCard({ onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress} accessibilityRole="button">
      <View style={styles.icon}>
        <AppIcon name="user" size={23} color={Palette.primary} />
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>Mi perfil</Text>
        <Text style={styles.description}>Consulta tus datos personales y código de usuario</Text>
      </View>
      <AppIcon name="chevronRight" size={19} color={Palette.primary} />
    </Pressable>
  );
}
