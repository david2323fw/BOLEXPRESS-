import { Fragment } from 'react';
import { Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';
import type { ProgressStatus, ProgressStep } from '@/features/tracking/data/mock-tracking';

import { styles } from './styles';

type Props = {
  steps: ProgressStep[];
};

const CIRCLE_STYLE: Record<ProgressStatus, object> = {
  done: styles.circleDone,
  current: styles.circleCurrent,
  pending: styles.circlePending,
};

function StepCircle({ status }: { status: ProgressStatus }) {
  const iconColor = status === 'pending' ? '#999999' : Palette.white;

  return (
    <View style={[styles.circle, CIRCLE_STYLE[status]]}>
      <AppIcon name={status === 'current' ? 'truck' : 'check'} size={13} color={iconColor} />
    </View>
  );
}

/** Línea de progreso: Recogido → En camino → Entregado. */
export function ProgressSteps({ steps }: Props) {
  return (
    <View style={styles.row}>
      {steps.map((step, index) => (
        <Fragment key={step.label}>
          {index > 0 && (
            <View
              style={[
                styles.line,
                step.status === 'pending' ? styles.lineInactive : styles.lineActive,
              ]}
            />
          )}

          <View style={styles.step}>
            <StepCircle status={step.status} />
            <Text style={styles.label}>{step.label}</Text>
            <Text style={[styles.time, step.status === 'pending' && styles.timePending]}>
              {step.time}
            </Text>
          </View>
        </Fragment>
      ))}
    </View>
  );
}
