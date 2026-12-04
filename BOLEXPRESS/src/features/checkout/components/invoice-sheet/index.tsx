import { Pressable, Text, View } from 'react-native';

import { BottomSheet } from '@/components/ui/bottom-sheet';
import { getVehicle } from '@/features/shipment-form/constants/vehicles';

import { formatBs, type Quote } from '../../quote';
import { styles } from './styles';

type Props = {
  quote: Quote | null;
  onAccept: () => void;
  onReject: () => void;
};

/** Factura con el detalle del cálculo; el usuario acepta o rechaza el pedido. */
export function InvoiceSheet({ quote, onAccept, onReject }: Props) {
  if (!quote) return null;
  const vehicle = getVehicle(quote.vehicle);
  const issuedAt = new Date().toLocaleString('es-BO', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <BottomSheet
      visible
      title="Factura de tu pedido"
      onClose={onReject}
      footer={
        <>
          <Pressable
            style={({ pressed }) => [styles.acceptButton, pressed && styles.pressed]}
            onPress={onAccept}
            accessibilityRole="button"
          >
            <Text style={styles.acceptText}>ACEPTAR Y PAGAR {formatBs(quote.total)}</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.rejectButton, pressed && styles.pressed]}
            onPress={onReject}
            accessibilityRole="button"
          >
            <Text style={styles.rejectText}>RECHAZAR</Text>
          </Pressable>
        </>
      }
    >
      <View style={styles.paper}>
        <View style={styles.paperHeader}>
          <Text style={styles.company}>BOLEXPRESS</Text>
          <Text style={styles.meta}>Santa Cruz de la Sierra · {issuedAt}</Text>
        </View>

        <Text style={styles.section}>RUTA</Text>
        <Row label="Desde" value={quote.origin} />
        <Row label="Hasta" value={quote.destination} />
        <Row label="Distancia" value={`${quote.distanceKm} km`} />

        {quote.items.length > 0 && (
          <>
            <Text style={styles.section}>PRODUCTOS</Text>
            {quote.items.map((item) => (
              <Row
                key={item.productId}
                label={`${item.emoji} ${item.quantity} × ${item.name}`}
                value={formatBs(item.unitPrice * item.quantity)}
              />
            ))}
            <Row label="Subtotal productos" value={formatBs(quote.itemsTotal)} bold />
          </>
        )}

        <Text style={styles.section}>ENVÍO</Text>
        <Row label="Medio" value={`${vehicle.emoji} ${vehicle.name}`} />
        <Row
          label={`${quote.distanceKm} km × ${formatBs(quote.ratePerKm)}/km`}
          value={formatBs(quote.shippingCost)}
          bold
        />

        <View style={styles.dashed} />
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>TOTAL A PAGAR</Text>
          <Text style={styles.totalValue}>{formatBs(quote.total)}</Text>
        </View>
      </View>
      <Text style={styles.note}>
        La tarifa se calcula desde el Cristo Redentor (2do anillo) hasta el punto marcado.
      </Text>
    </BottomSheet>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.rowValue, bold && styles.bold]}>{value}</Text>
    </View>
  );
}
