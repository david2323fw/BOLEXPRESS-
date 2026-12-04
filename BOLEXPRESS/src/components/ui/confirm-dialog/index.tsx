import { Modal, Pressable, Text, View } from 'react-native';

import { Palette } from '@/constants/theme';

import { AppIcon, type AppIconName } from '../app-icon';
import { styles } from './styles';

type Props = {
  visible: boolean;
  icon?: AppIconName;
  tone?: 'primary' | 'danger' | 'success';
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel?: () => void;
};

const TONE_COLORS = {
  primary: Palette.primary,
  danger: '#D93636',
  success: Palette.success,
} as const;

/** Diálogo centrado para confirmar una acción (funciona igual en web y móvil). */
export function ConfirmDialog({
  visible,
  icon = 'info',
  tone = 'primary',
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: Props) {
  const color = TONE_COLORS[tone];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel ?? onConfirm}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={[styles.iconCircle, { backgroundColor: `${color}1A` }]}>
            <AppIcon name={icon} size={30} color={color} />
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <Pressable
            style={({ pressed }) => [
              styles.confirmButton,
              { backgroundColor: color },
              pressed && styles.pressed,
            ]}
            onPress={onConfirm}
            accessibilityRole="button"
          >
            <Text style={styles.confirmText}>{confirmLabel}</Text>
          </Pressable>
          {cancelLabel && onCancel ? (
            <Pressable style={styles.cancelButton} onPress={onCancel} accessibilityRole="button">
              <Text style={styles.cancelText}>{cancelLabel}</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}
