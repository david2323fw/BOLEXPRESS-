import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { BottomSheet } from '@/components/ui/bottom-sheet';
import { Palette } from '@/constants/theme';
import { formatBs } from '@/features/checkout/quote';

import type { Product } from '../../data/products';
import { styles } from './styles';

const MAX_QUANTITY = 20;

type Props = {
  product: Product;
  initialQuantity: number;
  onReserve: (quantity: number) => void;
  onRemove: () => void;
  onClose: () => void;
};

/** Modal para reservar un producto del catálogo con su cantidad. */
export function ReserveSheet({ product, initialQuantity, onReserve, onRemove, onClose }: Props) {
  const [quantity, setQuantity] = useState(Math.max(1, initialQuantity));
  const alreadyReserved = initialQuantity > 0;

  return (
    <BottomSheet
      visible
      title={alreadyReserved ? 'Editar reserva' : 'Reservar producto'}
      onClose={onClose}
      footer={
        <>
          <Pressable
            style={({ pressed }) => [styles.reserveButton, pressed && styles.pressed]}
            onPress={() => onReserve(quantity)}
            accessibilityRole="button"
          >
            <Text style={styles.reserveText}>
              {alreadyReserved ? 'ACTUALIZAR' : 'RESERVAR'} · {formatBs(product.price * quantity)}
            </Text>
          </Pressable>
          {alreadyReserved && (
            <Pressable style={styles.removeButton} onPress={onRemove} accessibilityRole="button">
              <Text style={styles.removeText}>Quitar del pedido</Text>
            </Pressable>
          )}
        </>
      }
    >
      <View style={styles.hero}>
        <Text style={styles.emoji}>{product.emoji}</Text>
      </View>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.category}>{product.category}</Text>
      <Text style={styles.description}>{product.description}</Text>

      <View style={styles.quantityRow}>
        <View>
          <Text style={styles.priceLabel}>Precio unitario</Text>
          <Text style={styles.price}>{formatBs(product.price)}</Text>
        </View>
        <View style={styles.stepper}>
          <Pressable
            style={[styles.stepButton, quantity <= 1 && styles.stepDisabled]}
            onPress={() => setQuantity((value) => Math.max(1, value - 1))}
            disabled={quantity <= 1}
            accessibilityRole="button"
            accessibilityLabel="Quitar uno"
          >
            <AppIcon name="minus" size={18} color={Palette.primary} />
          </Pressable>
          <Text style={styles.quantity}>{quantity}</Text>
          <Pressable
            style={[styles.stepButton, quantity >= MAX_QUANTITY && styles.stepDisabled]}
            onPress={() => setQuantity((value) => Math.min(MAX_QUANTITY, value + 1))}
            disabled={quantity >= MAX_QUANTITY}
            accessibilityRole="button"
            accessibilityLabel="Agregar uno"
          >
            <AppIcon name="plus" size={18} color={Palette.primary} />
          </Pressable>
        </View>
      </View>
    </BottomSheet>
  );
}
