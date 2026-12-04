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
    name: 'AUTO',
    emoji: '🚗',
    description: 'Paquetes medianos',
    ratePerKm: 5,
  },
  {
    id: 'Grande',
    name: 'GRANDE',
    emoji: '🚚',
    description: 'Paquetes grandes y muebles',
    ratePerKm: 8,
  },
];

export const DEFAULT_DISTANCE_KM = 8;
export const MIN_DISTANCE_KM = 1;
export const RECIPIENT_CODE_LENGTH = 4;

/** Código temporal asignado al usuario durante la sesión actual. */
export const MOCK_SENDER_CODE = String(Math.floor(1000 + Math.random() * 9000));
export const MOCK_SELECTED_LOCATION = 'Santa Cruz de la Sierra - Ubicación seleccionada';
