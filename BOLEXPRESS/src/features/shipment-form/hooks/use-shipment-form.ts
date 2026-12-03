import { useState } from 'react';

import { showAlert } from '@/utils/show-alert';

import {
  DEFAULT_DISTANCE_KM,
  MIN_DISTANCE_KM,
  MOCK_SELECTED_LOCATION,
  type VehicleId,
} from '../constants/vehicles';
import { calculatePrice } from '../utils/pricing';
import { validateShipmentForm } from '../utils/validation';

/** Toda la lógica y el estado del formulario "Solicitar envío". */
export function useShipmentForm() {
  const [packageName, setPackageName] = useState('');
  const [description, setDescription] = useState('');
  const [recipientCode, setRecipientCode] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [location, setLocation] = useState('');
  const [hasPhoto, setHasPhoto] = useState(false);

  const [vehicle, setVehicle] = useState<VehicleId | null>(null);
  const [distanceKm, setDistanceKm] = useState(DEFAULT_DISTANCE_KM);
  const [total, setTotal] = useState<number | null>(null);

  const selectVehicle = (id: VehicleId) => {
    setVehicle(id);
    setTotal(calculatePrice(id, distanceKm));
  };

  const changeDistance = (delta: number) => {
    setDistanceKm((km) => Math.max(MIN_DISTANCE_KM, km + delta));
    setTotal(null);
  };

  const pickLocation = () => setLocation(MOCK_SELECTED_LOCATION);
  const togglePhoto = () => setHasPhoto((value) => !value);

  const submit = () => {
    const error = validateShipmentForm({
      packageName,
      description,
      recipientCode,
      recipientPhone,
      location,
      vehicle,
    });

    if (error || !vehicle) {
      showAlert('Atención', error ?? undefined);
      return;
    }

    const price = calculatePrice(vehicle, distanceKm);
    setTotal(price);
    showAlert(
      'Cálculo realizado',
      `Vehículo: ${vehicle}\nDistancia: ${distanceKm} km\nTotal: Bs ${price}`,
    );
  };

  return {
    fields: {
      packageName,
      setPackageName,
      description,
      setDescription,
      recipientCode,
      setRecipientCode,
      recipientPhone,
      setRecipientPhone,
    },
    location,
    pickLocation,
    hasPhoto,
    togglePhoto,
    distanceKm,
    increaseDistance: () => changeDistance(1),
    decreaseDistance: () => changeDistance(-1),
    vehicle,
    selectVehicle,
    total,
    submit,
  };
}
