import { useState } from 'react';

import { showAlert, showToast } from '@/components/feedback';

import { usePhotoPicker } from '../../shipment-form/hooks/use-photo-picker';
import {
  DEFAULT_DISTANCE_KM,
  MIN_DISTANCE_KM,
  MOCK_SELECTED_LOCATION,
  type VehicleId,
} from '../../shipment-form/constants/vehicles';
import { calculatePrice } from '../../shipment-form/utils/pricing';

export function useProvincialShipmentForm() {
  const [packageName, setPackageName] = useState('');
  const [description, setDescription] = useState('');
  const [municipality, setMunicipality] = useState('');
  const [recipientCode, setRecipientCode] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [location, setLocation] = useState('');
  const [vehicle, setVehicle] = useState<VehicleId | null>('Grande');
  const [distanceKm, setDistanceKm] = useState(DEFAULT_DISTANCE_KM);
  const [total, setTotal] = useState<number | null>(
    calculatePrice('Grande', DEFAULT_DISTANCE_KM),
  );
  const photoPicker = usePhotoPicker();

  const selectVehicle = (id: VehicleId) => {
    setVehicle(id);
    setTotal(calculatePrice(id, distanceKm));
  };

  const changeDistance = (delta: number) => {
    setDistanceKm((km) => {
      const nextDistance = Math.max(MIN_DISTANCE_KM, km + delta);
      setTotal(vehicle ? calculatePrice(vehicle, nextDistance) : null);
      return nextDistance;
    });
  };

  const submit = () => {
    if (!packageName.trim() || !description.trim()) {
      showToast('Completa los datos del paquete.', { type: 'error' });
      return;
    }

    if (!municipality.trim()) {
      showToast('Completa el municipio o localidad provincial.', { type: 'error' });
      return;
    }

    if (recipientCode.length !== 4) {
      showToast('El código debe tener 4 dígitos.', { type: 'error' });
      return;
    }

    if (!recipientPhone.trim() || !location.trim()) {
      showToast('Completa el celular y la ubicación.', { type: 'error' });
      return;
    }

    if (!vehicle) {
      showToast('Selecciona un tipo de vehículo.', { type: 'error' });
      return;
    }

    const price = calculatePrice(vehicle, distanceKm);
    setTotal(price);
    showAlert(
      'Solicitud provincial registrada',
      `Destino: ${municipality}\nVehículo: ${vehicle}\nDistancia: ${distanceKm} km\nTotal: Bs ${price}`,
      'success',
    );
  };

  return {
    fields: {
      packageName,
      setPackageName,
      description,
      setDescription,
      municipality,
      setMunicipality,
      recipientCode,
      setRecipientCode,
      recipientPhone,
      setRecipientPhone,
    },
    location,
    pickLocation: () => setLocation(`${municipality || 'Santa Cruz'} - ${MOCK_SELECTED_LOCATION}`),
    photoPicker,
    distanceKm,
    increaseDistance: () => changeDistance(1),
    decreaseDistance: () => changeDistance(-1),
    vehicle,
    selectVehicle,
    total,
    submit,
  };
}
