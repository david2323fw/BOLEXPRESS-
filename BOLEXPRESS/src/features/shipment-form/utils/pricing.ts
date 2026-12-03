import { VEHICLES, type VehicleId } from '../constants/vehicles';

/** Precio simulado: tarifa del vehículo × distancia. */
export function calculatePrice(vehicleId: VehicleId, distanceKm: number): number {
  const vehicle = VEHICLES.find((v) => v.id === vehicleId);
  return vehicle ? vehicle.ratePerKm * distanceKm : 0;
}
