import { Text, TouchableOpacity } from 'react-native';

import { FormField } from '../form-field';
import { styles } from './styles';

type Props = {
  hasPhoto: boolean;
  onToggle: () => void;
};

export function PhotoPicker({ hasPhoto, onToggle }: Props) {
  return (
    <FormField label="Fotografía del paquete">
      <TouchableOpacity style={styles.box} onPress={onToggle}>
        <Text style={styles.icon}>{hasPhoto ? '✅' : '📷'}</Text>
        <Text style={styles.title}>{hasPhoto ? 'FOTOGRAFÍA AGREGADA' : 'AGREGAR FOTOGRAFÍA'}</Text>
        <Text style={styles.hint}>Toca para simular una fotografía</Text>
      </TouchableOpacity>
    </FormField>
  );
}
