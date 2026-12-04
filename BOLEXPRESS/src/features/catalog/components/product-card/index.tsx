import { Pressable, Text, View } from 'react-native';

import { formatBs } from '@/features/checkout/quote';

import type { Product } from '../../data/products';
import { styles } from './styles';

type Props = {
  product: Product;
  reservedQuantity: number;
  onPress: () => void;
};

export function ProductCard({ product, reservedQuantity, onPress }: Props) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        reservedQuantity > 0 && styles.cardReserved,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, ${formatBs(product.price)}`}
    >
      {reservedQuantity > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>×{reservedQuantity}</Text>
        </View>
      )}
      <View style={styles.emojiBox}>
        <Text style={styles.emoji}>{product.emoji}</Text>
      </View>
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.category}>{product.category}</Text>
      <View style={styles.footer}>
        <Text style={styles.price}>{formatBs(product.price)}</Text>
        <Text style={styles.reserve}>{reservedQuantity > 0 ? 'Editar' : 'Reservar'}</Text>
      </View>
    </Pressable>
  );
}
