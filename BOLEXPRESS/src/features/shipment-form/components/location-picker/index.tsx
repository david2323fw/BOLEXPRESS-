import { Text, TouchableOpacity } from 'react-native';

import { FormField } from '../form-field';
import { styles } from './styles';

type Props = {
  location: string;
  onPick: () => void;
};

export function LocationPicker({ location, onPick }: Props) {
  return (
    <FormField label="Ubicación de destino">
      <TouchableOpacity style={styles.map} onPress={onPick}>
        <Text style={styles.icon}>📍</Text>
        <Text style={styles.title}>SELECCIONAR EN EL MAPA</Text>
        <Text style={styles.hint}>Toca para simular la selección del destino</Text>
      </TouchableOpacity>

      {location !== '' && <Text style={styles.selected}>✓ {location}</Text>}
    </FormField>
  );
}
