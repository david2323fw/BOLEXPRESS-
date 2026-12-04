import type { PropsWithChildren } from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';

import { Palette } from '@/constants/theme';

import { AppIcon } from '../app-icon';
import { styles } from './styles';

type Props = PropsWithChildren<{
  visible: boolean;
  title: string;
  onClose: () => void;
  /** Contenido fijo debajo del área desplazable (botones de acción). */
  footer?: React.ReactNode;
}>;

/** Modal que sube desde abajo, usado para reservar, facturas y detalles. */
export function BottomSheet({ visible, title, onClose, footer, children }: Props) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable style={styles.dismissArea} onPress={onClose} accessibilityLabel="Cerrar" />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <Pressable
              onPress={onClose}
              style={styles.closeButton}
              accessibilityRole="button"
              accessibilityLabel="Cerrar"
            >
              <AppIcon name="close" size={20} color={Palette.dark} />
            </Pressable>
          </View>
          <ScrollView
            style={styles.body}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {children}
          </ScrollView>
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </View>
      </View>
    </Modal>
  );
}
