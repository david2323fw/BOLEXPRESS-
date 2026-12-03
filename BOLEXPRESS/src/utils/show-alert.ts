import { Alert, Platform } from 'react-native';

/**
 * Alert.alert no hace nada en react-native-web, así que en web usamos
 * window.alert para que el usuario sí vea el mensaje.
 */
export function showAlert(title: string, message?: string) {
  if (Platform.OS === 'web') {
    window.alert(message ? `${title}\n\n${message}` : title);
    return;
  }

  Alert.alert(title, message);
}
