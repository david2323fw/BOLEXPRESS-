export type VehicleId = 'Moto' | 'Mediano' | 'Grande';

export type Vehicle = {
  id: VehicleId;
  name: string;
  emoji: string;
  description: string;
  /** Tarifa simulada en Bs por kilómetro. */
  ratePerKm: number;
};

export const VEHICLES: Vehicle[] = [
  { id: 'Moto', name: 'MOTO', emoji: '🏍️', description: 'Paquetes pequeños', ratePerKm: 3 },
  {
    id: 'Mediano',
    name: 'MEDIANO',
    emoji: '🚐',
    description: 'Cajas y paquetes medianos',
    ratePerKm: 5,
  },
  {
    id: 'Grande',
    name: 'GRANDE',
    emoji: '🚚',
    description: 'Muebles y objetos grandes',
    ratePerKm: 8,
  },
];

export const DEFAULT_DISTANCE_KM = 8;
export const MIN_DISTANCE_KM = 1;
export const RECIPIENT_CODE_LENGTH = 4;

/** Código del remitente (simulado hasta tener sesión de usuario). */
export const MOCK_SENDER_CODE = '1025';
export const MOCK_SELECTED_LOCATION = 'Santa Cruz de la Sierra - Ubicación seleccionada';
