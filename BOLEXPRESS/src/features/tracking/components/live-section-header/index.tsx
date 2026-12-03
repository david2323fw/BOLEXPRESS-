import { Text, View } from 'react-native';

import { styles } from './styles';

type Props = {
  title: string;
};

/** Título de sección con la insignia "EN VIVO". */
export function LiveSectionHeader({ title }: Props) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.badge}>
        <View style={styles.dot} />
        <Text style={styles.badgeText}>EN VIVO</Text>
      </View>
    </View>
  );
}
