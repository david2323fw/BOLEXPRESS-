import { Pressable, Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import type { OrderItem } from '@/features/app-data/app-data-provider';
import { formatBs } from '@/features/checkout/quote';

import { styles } from './styles';

type Props = {
  items: OrderItem[];
  itemsTotal: number;
  onRemove: (productId: string) => void;
};

/** Lista de productos reservados en el paso de envío. */
export function BasketList({ items, itemsTotal, onRemove }: Props) {
  return (
    <View style={styles.card}>
      {items.map((item) => (
        <View key={item.productId} style={styles.row}>
          <Text style={styles.emoji}>{item.emoji}</Text>
          <View style={styles.body}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.meta}>
              {item.quantity} × {formatBs(item.unitPrice)}
            </Text>
          </View>
          <Text style={styles.price}>{formatBs(item.quantity * item.unitPrice)}</Text>
          <Pressable
            style={styles.remove}
            onPress={() => onRemove(item.productId)}
            accessibilityRole="button"
            accessibilityLabel={`Quitar ${item.name}`}
          >
            <AppIcon name="trash" size={16} color="#D93636" />
          </Pressable>
        </View>
      ))}
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Subtotal productos</Text>
        <Text style={styles.totalValue}>{formatBs(itemsTotal)}</Text>
      </View>
    </View>
  );
}
