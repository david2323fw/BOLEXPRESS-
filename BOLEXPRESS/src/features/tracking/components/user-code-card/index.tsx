import { Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';

import { styles } from './styles';

type Props = {
  code: string;
};

export function UserCodeCard({ code }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.label}>MI CÓDIGO DE USUARIO</Text>
        <AppIcon name="user" size={23} color={Palette.white} />
      </View>

      <View style={styles.content}>
        <Text style={styles.code}>{code}</Text>
        <View style={styles.copyIcon}>
          <AppIcon name="copy" size={19} color={Palette.white} />
        </View>
      </View>

      <Text style={styles.description}>Comparte este código para recibir paquetes</Text>
    </View>
  );
}
