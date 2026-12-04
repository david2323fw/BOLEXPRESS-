export type VehicleId = 'Moto' | 'Mediano' | 'Grande';

export type Vehicle = {
  id: VehicleId;
  name: string;
  emoji: string;
  description: string;
  /** Tarifa en Bs por kilómetro desde el punto de partida (Cristo Redentor). */
  ratePerKm: number;
};

/**
 * Tarifas: la moto cobra Bs 10 por km y cada medio siguiente cobra Bs 10 más
 * por km que el anterior.
 */
export const VEHICLES: Vehicle[] = [
  { id: 'Moto', name: 'MOTO', emoji: '🏍️', description: 'Paquetes pequeños', ratePerKm: 10 },
  { id: 'Mediano', name: 'AUTO', emoji: '🚗', description: 'Paquetes medianos', ratePerKm: 20 },
  {
    id: 'Grande',
    name: 'CAMIÓN',
    emoji: '🚚',
    description: 'Paquetes grandes y muebles',
    ratePerKm: 30,
  },
];

export const DEFAULT_DISTANCE_KM = 8;
export const MIN_DISTANCE_KM = 1;
export const RECIPIENT_CODE_LENGTH = 4;

export const MOCK_SELECTED_LOCATION = 'Santa Cruz de la Sierra - Ubicación seleccionada';

export function getVehicle(id: VehicleId): Vehicle {
  return VEHICLES.find((vehicle) => vehicle.id === id) ?? VEHICLES[0];
}
