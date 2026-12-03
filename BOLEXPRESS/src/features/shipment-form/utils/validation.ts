import { RECIPIENT_CODE_LENGTH, type VehicleId } from '../constants/vehicles';

export type ShipmentFormValues = {
  packageName: string;
  description: string;
  recipientCode: string;
  recipientPhone: string;
  location: string;
  vehicle: VehicleId | null;
};

/** Devuelve el primer mensaje de error, o null si el formulario es válido. */
export function validateShipmentForm(values: ShipmentFormValues): string | null {
  if (!values.packageName.trim() || !values.description.trim()) {
    return 'Completa los datos del paquete.';
  }

  if (values.recipientCode.length !== RECIPIENT_CODE_LENGTH) {
    return `El código debe tener ${RECIPIENT_CODE_LENGTH} dígitos.`;
  }

  if (!values.recipientPhone.trim() || !values.location.trim()) {
    return 'Completa el celular y la ubicación.';
  }

  if (!values.vehicle) {
    return 'Selecciona un tipo de vehículo.';
  }

  return null;
}
