import { Pressable, Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';
import type { ProgressStep } from '@/features/tracking/data/mock-tracking';

import { ProgressSteps } from '../progress-steps';
import { RouteMap } from '../route-map';
import { ShipmentSummary } from '../shipment-summary';
import { styles } from './styles';

type Props = {
  shipment: {
    title: string;
    code: string;
    statusLabel: string;
    steps: ProgressStep[];
  };
  onViewRoute?: () => void;
};

/** Tarjeta de seguimiento: mapa + resumen del paquete + progreso + botón. */
export function TrackingCard({ shipment, onViewRoute }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Seguimiento de tu paquete</Text>
        <AppIcon name="location" size={18} color={Palette.primary} />
      </View>

      <RouteMap />

      <View style={styles.info}>
        <ShipmentSummary
          title={shipment.title}
          code={shipment.code}
          statusLabel={shipment.statusLabel}
        />
        <View style={styles.divider} />
        <ProgressSteps steps={shipment.steps} />
      </View>

      <Pressable style={styles.button} onPress={onViewRoute} accessibilityRole="button">
        <Text style={styles.buttonText}>Ver hoja de ruta completa</Text>
        <AppIcon name="arrowRight" size={17} color={Palette.white} />
      </Pressable>
    </View>
  );
}
