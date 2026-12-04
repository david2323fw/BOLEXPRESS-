import { Pressable, Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import type { ShipmentRecord } from '@/features/app-data/app-data-provider';
import { formatBs } from '@/features/checkout/quote';
import { getVehicle } from '@/features/shipment-form/constants/vehicles';
import { TrackingCard } from '@/features/tracking/components/tracking-card';

import { toTrackingView } from '../../tracking-view';
import { styles } from './styles';

type Props = {
  order: ShipmentRecord;
  /** Sólo el dueño puede eliminar su pedido; los recibidos no muestran el botón. */
  onDelete?: () => void;
};

export function OrderCard({ order, onDelete }: Props) {
  const vehicle = getVehicle(order.vehicle);

  return (
    <TrackingCard shipment={toTrackingView(order)}>
      <View style={styles.details}>
        {order.items.length > 0 && (
          <Text style={styles.items}>
            {order.items.map((item) => `${item.emoji} ${item.quantity}× ${item.name}`).join('   ')}
          </Text>
        )}
        <View style={styles.row}>
          <Text style={styles.label}>
            {vehicle.emoji} {vehicle.name} · {order.distanceKm} km
          </Text>
          <Text style={styles.total}>{formatBs(order.total)}</Text>
        </View>
        {!onDelete && <Text style={styles.received}>📥 Pedido recibido de otro usuario</Text>}
      </View>

      {onDelete && order.status !== 'delivered' && (
        <Pressable
          style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}
          onPress={onDelete}
          accessibilityRole="button"
        >
          <AppIcon name="trash" size={16} color="#D93636" />
          <Text style={styles.deleteText}>Eliminar pedido</Text>
        </Pressable>
      )}
    </TrackingCard>
  );
}
