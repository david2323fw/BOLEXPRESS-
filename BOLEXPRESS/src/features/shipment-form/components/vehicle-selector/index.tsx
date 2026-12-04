import { Text, TouchableOpacity, View } from 'react-native';

import { VEHICLES, type Vehicle, type VehicleId } from '../../constants/vehicles';
import { calculatePrice } from '../../utils/pricing';
import { FormField } from '../form-field';
import { styles } from './styles';

type OptionProps = {
  vehicle: Vehicle;
  price: number | null;
  selected: boolean;
  onPress: () => void;
};

function VehicleOption({ vehicle, price, selected, onPress }: OptionProps) {
  return (
    <TouchableOpacity
      style={[
        styles.option,
        selected && styles.optionSelected,
        price === null && styles.optionDisabled,
      ]}
      onPress={onPress}
      disabled={price === null}
      accessibilityRole="button"
      accessibilityState={{ disabled: price === null, selected }}
    >
      <Text style={styles.emoji}>{vehicle.emoji}</Text>
      <Text style={styles.name}>{vehicle.name}</Text>
      <Text style={styles.description}>{vehicle.description}</Text>
      <Text style={styles.price}>
        {price === null ? 'Elige un destino' : `Bs ${price} · Bs ${vehicle.ratePerKm}/km`}
      </Text>
    </TouchableOpacity>
  );
}

type Props = {
  selected: VehicleId | null;
  distanceKm: number | null;
  onSelect: (id: VehicleId) => void;
  vehicleIds?: VehicleId[];
  label?: string;
};

export function VehicleSelector({
  selected,
  distanceKm,
  onSelect,
  vehicleIds,
  label = 'Selecciona tu vehículo',
}: Props) {
  const availableVehicles = vehicleIds
    ? VEHICLES.filter((vehicle) => vehicleIds.includes(vehicle.id))
    : VEHICLES;

  return (
    <FormField label={label}>
      <View style={styles.list}>
        {availableVehicles.map((vehicle) => (
          <VehicleOption
            key={vehicle.id}
            vehicle={vehicle}
            price={distanceKm === null ? null : calculatePrice(vehicle.id, distanceKm)}
            selected={selected === vehicle.id}
            onPress={() => {
              if (distanceKm !== null) onSelect(vehicle.id);
            }}
          />
        ))}
      </View>
    </FormField>
  );
}
