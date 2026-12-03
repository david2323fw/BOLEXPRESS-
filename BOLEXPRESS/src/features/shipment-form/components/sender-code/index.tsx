import { Text, View } from 'react-native';

import { FormField } from '../form-field';
import { styles } from './styles';

type Props = {
  code: string;
};

export function SenderCode({ code }: Props) {
  return (
    <FormField label="Código del remitente">
      <View style={styles.box}>
        <Text style={styles.code}>{code}</Text>
        <Text style={styles.tag}>AUTOMÁTICO</Text>
      </View>
    </FormField>
  );
}
