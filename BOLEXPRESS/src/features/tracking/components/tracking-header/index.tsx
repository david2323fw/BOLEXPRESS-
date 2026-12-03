import { Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';

import { styles } from './styles';

export function TrackingHeader() {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.welcome}>BIENVENIDO A</Text>
        <Text style={styles.title}>BOLEXPRESS</Text>
      </View>

      <View style={styles.notification}>
        <AppIcon name="bell" size={23} color={Palette.primary} />
      </View>
    </View>
  );
}
