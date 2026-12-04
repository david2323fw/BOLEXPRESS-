import { useState } from 'react';

import { useAppData } from '@/features/app-data/app-data-provider';
import { showAlert } from '@/utils/show-alert';

import type { DeliveryLocation } from '../constants/locations';
import type { VehicleId } from '../constants/vehicles';
import { estimateDeliveryDistanceKm } from '../utils/distance';
import { calculatePrice } from '../utils/pricing';
import { validateShipmentForm } from '../utils/validation';
import { usePhotoPicker } from './use-photo-picker';

/** Toda la lógica y el estado del formulario "Solicitar envío". */
export function useShipmentForm() {
  const appData = useAppData();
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

  const submit = () => {
    if (!appData.user) {
      showAlert('Inicia sesión', 'Debes iniciar sesión antes de solicitar un envío.');
      return null;
    }

    const error = validateShipmentForm({
      packageName,
      description,
      recipientCode,
      recipientPhone,
      location: location?.name ?? '',
      vehicle,
      recipientCodeExists: appData.recipientCodeExists(recipientCode),
    });

    if (error || !vehicle || !location || distanceKm === null || total === null) {
      showAlert('Revisa el formulario', error ?? 'Selecciona la ubicación y el vehículo.');
      return null;
    }

    const shipment = appData.registerShipment({
      packageName: packageName.trim(),
      description: description.trim(),
      recipientCode,
      recipientPhone: recipientPhone.trim(),
      destination: location.name,
      latitude: location.latitude,
      longitude: location.longitude,
      distanceKm,
      vehicle,
      total,
      photoUris: photoPicker.photos.map((photo) => photo.uri),
    });

    showAlert('Envío registrado', `Tu código de seguimiento es ${shipment.id}.`);
    return shipment;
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
    submit,
  };
}
