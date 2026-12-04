import { Pressable, Text, View } from 'react-native';

import { AppIcon, type AppIconName } from '@/components/ui/app-icon';
import { BottomSheet } from '@/components/ui/bottom-sheet';
import { Palette } from '@/constants/theme';

import { styles } from './styles';

type Props = {
  visible: boolean;
  onClose: () => void;
  onLogin: () => void;
  onRegister: () => void;
};

/** Al tocar "Iniciar sesión": entrar con una cuenta existente o registrarse. */
export function LoginChoiceSheet({ visible, onClose, onLogin, onRegister }: Props) {
  return (
    <BottomSheet visible={visible} title="¿Cómo quieres continuar?" onClose={onClose}>
      <Text style={styles.intro}>
        Para hacer pedidos y ver dónde están necesitas una cuenta BOLEXPRESS.
      </Text>
      <Choice
        icon="login"
        title="Ya tengo una cuenta"
        description="Inicia sesión con tu correo y contraseña"
        onPress={onLogin}
        primary
      />
      <Choice
        icon="personAdd"
        title="Registrarme"
        description="Crea tu cuenta gratis en menos de un minuto"
        onPress={onRegister}
      />
    </BottomSheet>
  );
}

function Choice({
  icon,
  title,
  description,
  onPress,
  primary,
}: {
  icon: AppIconName;
  title: string;
  description: string;
  onPress: () => void;
  primary?: boolean;
}) {
  const color = primary ? Palette.white : Palette.primary;
  return (
    <Pressable
      style={({ pressed }) => [
        styles.choice,
        primary && styles.choicePrimary,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
    >
      <View style={[styles.icon, primary && styles.iconPrimary]}>
        <AppIcon name={icon} size={24} color={color} />
      </View>
      <View style={styles.body}>
        <Text style={[styles.title, primary && styles.textPrimary]}>{title}</Text>
        <Text style={[styles.description, primary && styles.textPrimaryMuted]}>{description}</Text>
      </View>
      <AppIcon name="chevronRight" size={18} color={color} />
    </Pressable>
  );
}
