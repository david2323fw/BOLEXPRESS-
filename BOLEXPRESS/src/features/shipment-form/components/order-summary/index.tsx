import { Pressable, Text, View } from 'react-native';

import { VEHICLES, type VehicleId } from '../../constants/vehicles';
import { styles } from './styles';

type Props = {
  distanceKm: number | null;
  vehicle: VehicleId | null;
  total: number | null;
  showRequestButton?: boolean;
  requestLabel?: string;
  onRequest?: () => void;
};

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

export function OrderSummary({
  distanceKm,
  vehicle,
  total,
  showRequestButton = false,
  requestLabel = 'SOLICITAR',
  onRequest,
}: Props) {
  const vehicleName = vehicle
    ? VEHICLES.find((option) => option.id === vehicle)?.name ?? vehicle
    : 'No seleccionado';

  return (
    <View style={styles.card}>
      <Text style={styles.title}>RESUMEN DEL ENVÍO</Text>

      <SummaryRow
        label="Distancia estimada"
        value={distanceKm !== null ? `${distanceKm} km` : 'Elige un destino'}
      />
      <SummaryRow label="Vehículo" value={vehicleName} />

      <View style={styles.separator} />

      <View style={[styles.checkoutRow, !showRequestButton && styles.checkoutCentered]}>
        <View style={[styles.totalBlock, !showRequestButton && styles.totalCentered]}>
          <Text style={styles.totalLabel}>TOTAL A PAGAR</Text>
          <Text style={styles.totalValue}>{total !== null ? `Bs ${total}` : 'Bs --'}</Text>
        </View>
        {showRequestButton && (
          <Pressable
            style={[styles.requestButton, !onRequest && styles.requestButtonDisabled]}
            onPress={onRequest}
            disabled={!onRequest}
            accessibilityRole="button"
            accessibilityState={{ disabled: !onRequest }}
          >
            <Text style={styles.requestButtonText}>{requestLabel}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}
