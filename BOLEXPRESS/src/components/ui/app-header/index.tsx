import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { Palette } from '@/constants/theme';
import { useAppData } from '@/features/app-data/app-data-provider';

import { AppIcon } from '../app-icon';
import { styles } from './styles';

type Props = {
  title: string;
  subtitle?: string;
};

/**
 * Encabezado de las pantallas con sesión iniciada. El carrito muestra cuántos
 * pedidos siguen en curso y lleva a "Mis pedidos".
 */
export function AppHeader({ title, subtitle }: Props) {
  const { activeOrderCount } = useAppData();

  return (
    <View style={styles.header}>
      <View style={styles.titles}>
        <Text style={styles.brand}>BOLEXPRESS</Text>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>

      <Pressable
        style={({ pressed }) => [styles.cartButton, pressed && styles.pressed]}
        onPress={() => router.navigate('/pedidos')}
        accessibilityRole="button"
        accessibilityLabel={`Mis pedidos: ${activeOrderCount} en curso`}
      >
        <AppIcon name="cart" size={24} color={Palette.primary} />
        {activeOrderCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{activeOrderCount > 99 ? '99+' : activeOrderCount}</Text>
          </View>
        )}
      </Pressable>
    </View>
  );
}
