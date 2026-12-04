import { RECIPIENT_CODE_LENGTH, type VehicleId } from '../constants/vehicles';

export type ShipmentFormValues = {
  packageName: string;
  description: string;
  recipientCode: string;
  recipientPhone: string;
  location: string;
  vehicle: VehicleId | null;
  recipientCodeExists: boolean;
};

/** Devuelve el primer mensaje de error, o null si el formulario es válido. */
export function validateShipmentForm(values: ShipmentFormValues): string | null {
  if (!values.packageName.trim() || !values.description.trim()) {
    return 'Completa los datos del paquete.';
  }

  if (!new RegExp(`^\\d{${RECIPIENT_CODE_LENGTH}}$`).test(values.recipientCode)) {
    return `El código debe tener exactamente ${RECIPIENT_CODE_LENGTH} dígitos.`;
  }

  if (!values.recipientCodeExists) {
    return 'El código ingresado no pertenece a un usuario registrado.';
  }

  const phoneDigits = values.recipientPhone.replace(/\D/g, '');
  if (phoneDigits.length < 7 || phoneDigits.length > 15 || !values.location.trim()) {
    return 'Completa el celular y la ubicación.';
  }

  if (!values.vehicle) {
    return 'Selecciona un tipo de vehículo.';
  }

  return null;
}
