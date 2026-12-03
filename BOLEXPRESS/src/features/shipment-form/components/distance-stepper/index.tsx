import { Text, TouchableOpacity, View } from 'react-native';

import { FormField } from '../form-field';
import { styles } from './styles';

type Props = {
  distanceKm: number;
  onIncrease: () => void;
  onDecrease: () => void;
};

export function DistanceStepper({ distanceKm, onIncrease, onDecrease }: Props) {
  return (
    <FormField label="Distancia estimada del envío">
      <View style={styles.box}>
        <Text style={styles.value}>{distanceKm} kilómetros</Text>

        <View style={styles.controls}>
          <TouchableOpacity style={styles.button} onPress={onDecrease} accessibilityLabel="Restar 1 km">
            <Text style={styles.sign}>−</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={onIncrease} accessibilityLabel="Sumar 1 km">
            <Text style={styles.sign}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </FormField>
  );
}
