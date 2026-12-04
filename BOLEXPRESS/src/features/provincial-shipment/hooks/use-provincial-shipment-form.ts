import { useState } from 'react';

import { showAlert } from '@/utils/show-alert';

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
      showAlert('Atención', 'Completa los datos del paquete.');
      return;
    }

    if (!municipality.trim()) {
      showAlert('Atención', 'Completa el municipio o localidad provincial.');
      return;
    }

    if (recipientCode.length !== 4) {
      showAlert('Atención', 'El código debe tener 4 dígitos.');
      return;
    }

    if (!recipientPhone.trim() || !location.trim()) {
      showAlert('Atención', 'Completa el celular y la ubicación.');
      return;
    }

    if (!vehicle) {
      showAlert('Atención', 'Selecciona un tipo de vehículo.');
      return;
    }

    const price = calculatePrice(vehicle, distanceKm);
    setTotal(price);
    showAlert(
      'Solicitud provincial registrada',
      `Destino: ${municipality}\nVehículo: ${vehicle}\nDistancia: ${distanceKm} km\nTotal: Bs ${price}`,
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
