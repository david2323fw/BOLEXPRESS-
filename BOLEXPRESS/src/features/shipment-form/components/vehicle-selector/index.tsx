import { Text, TouchableOpacity, View } from 'react-native';

import { VEHICLES, type Vehicle, type VehicleId } from '../../constants/vehicles';
import { calculatePrice } from '../../utils/pricing';
import { FormField } from '../form-field';
import { styles } from './styles';

type OptionProps = {
  vehicle: Vehicle;
  price: number;
  selected: boolean;
  onPress: () => void;
};

function VehicleOption({ vehicle, price, selected, onPress }: OptionProps) {
  return (
    <TouchableOpacity style={[styles.option, selected && styles.optionSelected]} onPress={onPress}>
      <Text style={styles.emoji}>{vehicle.emoji}</Text>
      <Text style={styles.name}>{vehicle.name}</Text>
      <Text style={styles.description}>{vehicle.description}</Text>
      <Text style={styles.price}>Bs {price}</Text>
    </TouchableOpacity>
  );
}

type Props = {
  selected: VehicleId | null;
  distanceKm: number;
  onSelect: (id: VehicleId) => void;
};

export function VehicleSelector({ selected, distanceKm, onSelect }: Props) {
  return (
    <FormField label="Selecciona tu vehículo">
      <View style={styles.list}>
        {VEHICLES.map((vehicle) => (
          <VehicleOption
            key={vehicle.id}
            vehicle={vehicle}
            price={calculatePrice(vehicle.id, distanceKm)}
            selected={selected === vehicle.id}
            onPress={() => onSelect(vehicle.id)}
          />
        ))}
      </View>
    </FormField>
  );
}
