import type { Coordinate } from '../constants/locations';
import { CITY_CENTER } from '../constants/locations';
import { MIN_DISTANCE_KM } from '../constants/vehicles';

const EARTH_RADIUS_KM = 6371;
const ROAD_DISTANCE_FACTOR = 1.3;

/** Estima distancia urbana por carretera a partir de la distancia en línea recta. */
export function estimateDeliveryDistanceKm(destination: Coordinate): number {
  const latitudeDelta = toRadians(destination.latitude - CITY_CENTER.latitude);
  const longitudeDelta = toRadians(destination.longitude - CITY_CENTER.longitude);
  const originLatitude = toRadians(CITY_CENTER.latitude);
  const destinationLatitude = toRadians(destination.latitude);

  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(originLatitude) *
      Math.cos(destinationLatitude) *
      Math.sin(longitudeDelta / 2) ** 2;
  const straightLineDistance = 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(haversine));

  return Math.max(MIN_DISTANCE_KM, Math.ceil(straightLineDistance * ROAD_DISTANCE_FACTOR));
}

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}
