import { ORIGIN, type Coordinate } from '../constants/locations';
import { MIN_DISTANCE_KM } from '../constants/vehicles';

const EARTH_RADIUS_KM = 6371;
/** La ruta por calles es más larga que la línea recta. */
const ROAD_DISTANCE_FACTOR = 1.3;

/**
 * Distancia estimada por calle desde el punto de partida (Cristo Redentor,
 * 2do anillo) hasta el destino, redondeada a 0.1 km.
 */
export function estimateDeliveryDistanceKm(destination: Coordinate): number {
  const latitudeDelta = toRadians(destination.latitude - ORIGIN.latitude);
  const longitudeDelta = toRadians(destination.longitude - ORIGIN.longitude);
  const originLatitude = toRadians(ORIGIN.latitude);
  const destinationLatitude = toRadians(destination.latitude);

  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(originLatitude) *
      Math.cos(destinationLatitude) *
      Math.sin(longitudeDelta / 2) ** 2;
  const straightLineDistance = 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(haversine));
  const roadDistance = Math.round(straightLineDistance * ROAD_DISTANCE_FACTOR * 10) / 10;

  return Math.max(MIN_DISTANCE_KM, roadDistance);
}

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}
