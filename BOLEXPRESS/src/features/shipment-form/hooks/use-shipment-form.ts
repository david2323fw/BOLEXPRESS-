import { useState } from 'react';

import { useAppData, type ShipmentRecord } from '@/features/app-data/app-data-provider';
import { buildQuote, MODAL_SWAP_DELAY_MS, type Quote } from '@/features/checkout/quote';
import { showAlert, showToast } from '@/components/feedback';

import type { DeliveryLocation } from '../constants/locations';
import type { VehicleId } from '../constants/vehicles';
import { estimateDeliveryDistanceKm } from '../utils/distance';
import { calculatePrice } from '../utils/pricing';
import { validateShipmentForm } from '../utils/validation';
import { usePhotoPicker } from './use-photo-picker';

/** Lógica del formulario "Enviar paquete": validar → factura → aceptar/rechazar. */
export function useShipmentForm() {
  const appData = useAppData();
  const [packageName, setPackageName] = useState('');
  const [description, setDescription] = useState('');
  const [recipientCode, setRecipientCode] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [location, setLocation] = useState<DeliveryLocation | null>(null);
  const [vehicle, setVehicle] = useState<VehicleId | null>(null);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ShipmentRecord | null>(null);
  const photoPicker = usePhotoPicker({ galleryOnly: true });

  const distanceKm = location ? estimateDeliveryDistanceKm(location) : null;
  const total = vehicle && distanceKm !== null ? calculatePrice(vehicle, distanceKm) : null;

  const reset = () => {
    setPackageName('');
    setDescription('');
    setRecipientCode('');
    setRecipientPhone('');
    setLocation(null);
    setVehicle(null);
    photoPicker.clear();
  };

  /** Valida el formulario y abre la factura. */
  const requestQuote = () => {
    if (!appData.user) {
      showToast('Debes iniciar sesión antes de solicitar un envío.', { type: 'error' });
      return;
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

    if (error || !vehicle || !location || distanceKm === null) {
      showToast(error ?? 'Selecciona la ubicación y el vehículo.', {
        type: 'error',
        title: 'Revisa el formulario',
      });
      return;
    }

    setQuote(buildQuote({ destination: location.name, distanceKm, vehicle }));
  };

  const acceptQuote = () => {
    if (!quote || !location) return;

    try {
      const shipment = appData.registerShipment({
        kind: 'package',
        packageName: packageName.trim(),
        description: description.trim(),
        recipientCode,
        recipientPhone: recipientPhone.trim(),
        destination: location.name,
        latitude: location.latitude,
        longitude: location.longitude,
        distanceKm: quote.distanceKm,
        vehicle: quote.vehicle,
        items: [],
        itemsTotal: 0,
        shippingCost: quote.shippingCost,
        total: quote.total,
        photoUris: photoPicker.photos.map((photo) => photo.uri),
      });
      setQuote(null);
      // iOS no muestra un modal mientras otro se está cerrando: esperamos a la factura.
      setTimeout(() => setConfirmedOrder(shipment), MODAL_SWAP_DELAY_MS);
      reset();
    } catch (error) {
      showAlert('No se pudo registrar', error instanceof Error ? error.message : undefined, 'danger');
    }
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
    selectVehicle: setVehicle,
    total,
    quote,
    requestQuote,
    acceptQuote,
    rejectQuote: () => setQuote(null),
    confirmedOrder,
    dismissConfirmation: () => setConfirmedOrder(null),
  };
}
