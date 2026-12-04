import { getVehicle, type VehicleId } from '../constants/vehicles';

/** Costo del envío: tarifa por km del medio elegido × distancia desde el origen. */
export function calculatePrice(vehicleId: VehicleId, distanceKm: number): number {
  return Math.round(getVehicle(vehicleId).ratePerKm * distanceKm);
}
