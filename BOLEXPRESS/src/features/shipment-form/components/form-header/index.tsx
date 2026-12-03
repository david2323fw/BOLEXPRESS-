import { Text } from 'react-native';

import { styles } from './styles';

export function FormHeader() {
  return (
    <>
      <Text style={styles.logo}>BOLEXPRESS</Text>
      <Text style={styles.title}>SOLICITAR ENVÍO</Text>
      <Text style={styles.subtitle}>Completa los datos de tu encomienda</Text>
    </>
  );
}
