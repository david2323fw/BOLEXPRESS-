import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';
import type { ProgressStep } from '@/features/tracking/data/mock-tracking';

import { ProgressSteps } from '../progress-steps';
import { ShipmentSummary } from '../shipment-summary';
import { styles } from './styles';

type Props = {
  shipment: {
    title: string;
    code: string;
    destination: string;
    statusLabel: string;
    steps: ProgressStep[];
  };
  /** Contenido extra al final de la tarjeta (detalle y acciones). */
  children?: ReactNode;
};

/** Tarjeta de seguimiento: resumen del paquete y barra de progreso. */
export function TrackingCard({ shipment, children }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Hoja de ruta digital</Text>
        <AppIcon name="truck" size={18} color={Palette.primary} />
      </View>

      <View style={styles.info}>
        <ShipmentSummary
          title={shipment.title}
          code={shipment.code}
          statusLabel={shipment.statusLabel}
        />
        <Text style={styles.destination}>Destino: {shipment.destination}</Text>
        <View style={styles.divider} />
        <ProgressSteps steps={shipment.steps} />
        {children}
      </View>
    </View>
  );
}
