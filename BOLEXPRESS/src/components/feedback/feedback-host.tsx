import { useSyncExternalStore } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';

import {
  closeDialog,
  dismissToast,
  getFeedbackState,
  subscribeFeedback,
  type DialogAction,
  type DialogTone,
  type ToastType,
} from './feedback-store';
import { styles } from './styles';

const TONE_COLORS: Record<DialogTone, string> = {
  primary: Palette.primary,
  danger: '#D93636',
  success: Palette.success,
};

const TOAST_COLORS: Record<ToastType, string> = {
  success: Palette.success,
  error: '#D93636',
  info: Palette.dark,
};

const TOAST_ICONS = { success: 'check', error: 'info', info: 'info' } as const;

/** Dibuja los toasts y el modal de aviso. Va una sola vez en el layout raíz. */
export function FeedbackHost() {
  const { toasts, dialog } = useSyncExternalStore(
    subscribeFeedback,
    getFeedbackState,
    getFeedbackState,
  );
  const insets = useSafeAreaInsets();

  const runAction = (action: DialogAction) => {
    closeDialog();
    action.onPress?.();
  };
  const cancelAction = dialog?.actions.find((action) => action.style === 'cancel');

  return (
    <>
      <View pointerEvents="box-none" style={[styles.toastArea, { top: insets.top + 10 }]}>
        {toasts.map((toast) => (
          <Animated.View key={toast.id} entering={FadeInUp} exiting={FadeOutUp}>
            <Pressable
              style={[styles.toast, { backgroundColor: TOAST_COLORS[toast.type] }]}
              onPress={() => dismissToast(toast.id)}
              accessibilityRole="alert"
            >
              <AppIcon name={TOAST_ICONS[toast.type]} size={20} color={Palette.white} />
              <View style={styles.toastBody}>
                {toast.title ? <Text style={styles.toastTitle}>{toast.title}</Text> : null}
                <Text style={styles.toastMessage}>{toast.message}</Text>
              </View>
            </Pressable>
          </Animated.View>
        ))}
      </View>

      <Modal
        visible={dialog !== null}
        transparent
        animationType="fade"
        onRequestClose={() => runAction(cancelAction ?? { label: '' })}
      >
        {dialog && (
          <View style={styles.backdrop}>
            <View style={styles.card} accessibilityRole="alert">
              <View
                style={[styles.iconCircle, { backgroundColor: `${TONE_COLORS[dialog.tone]}1A` }]}
              >
                <AppIcon name={dialog.icon} size={30} color={TONE_COLORS[dialog.tone]} />
              </View>
              <Text style={styles.title}>{dialog.title}</Text>
              {dialog.message ? <Text style={styles.message}>{dialog.message}</Text> : null}

              <View style={styles.actions}>
                {dialog.actions.map((action) => {
                  const filled = action.style !== 'cancel';
                  const color =
                    action.style === 'destructive' ? TONE_COLORS.danger : TONE_COLORS[dialog.tone];
                  return (
                    <Pressable
                      key={action.label}
                      style={({ pressed }) => [
                        filled ? styles.actionFilled : styles.actionText,
                        filled && { backgroundColor: color },
                        pressed && styles.pressed,
                      ]}
                      onPress={() => runAction(action)}
                      accessibilityRole="button"
                    >
                      <Text style={filled ? styles.actionFilledLabel : styles.actionTextLabel}>
                        {action.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </View>
        )}
      </Modal>
    </>
  );
}
