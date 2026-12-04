import { useState } from 'react';

import type { DeliveryLocation } from '../constants/locations';
import type { VehicleId } from '../constants/vehicles';
import { estimateDeliveryDistanceKm } from '../utils/distance';
import { calculatePrice } from '../utils/pricing';
import { usePhotoPicker } from './use-photo-picker';

/** Toda la lógica y el estado del formulario "Solicitar envío". */
export function useShipmentForm() {
  const [packageName, setPackageName] = useState('');
  const [description, setDescription] = useState('');
  const [recipientCode, setRecipientCode] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [location, setLocation] = useState<DeliveryLocation | null>(null);
  const photoPicker = usePhotoPicker({ galleryOnly: true });

  const [vehicle, setVehicle] = useState<VehicleId | null>(null);
  const distanceKm = location ? estimateDeliveryDistanceKm(location) : null;
  const total = vehicle && distanceKm !== null ? calculatePrice(vehicle, distanceKm) : null;

  const selectVehicle = (id: VehicleId) => {
    setVehicle(id);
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
    pickLocation: setLocation,
    photoPicker,
    distanceKm,
    vehicle,
    selectVehicle,
    total,
  };
}
