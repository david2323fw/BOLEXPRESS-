import { Text, View } from 'react-native';

import { styles } from './styles';

type Props = {
  distanceKm: number;
  vehicle: string | null;
  total: number | null;
};

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

export function OrderSummary({ distanceKm, vehicle, total }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>RESUMEN DEL ENVÍO</Text>

      <SummaryRow label="Distancia" value={`${distanceKm} km`} />
      <SummaryRow label="Vehículo" value={vehicle ?? 'No seleccionado'} />

      <View style={styles.separator} />

      <Text style={styles.totalLabel}>TOTAL A PAGAR</Text>
      <Text style={styles.totalValue}>Bs {total !== null ? total : '0.00'}</Text>
    </View>
  );
}
