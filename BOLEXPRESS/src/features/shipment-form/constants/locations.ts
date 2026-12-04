export type Coordinate = {
  latitude: number;
  longitude: number;
};

export type DeliveryLocation = Coordinate & {
  name: string;
};

export const CITY_CENTER: Coordinate = {
  latitude: -17.7833,
  longitude: -63.1821,
};

export const SANTA_CRUZ_LOCATIONS: DeliveryLocation[] = [
  { name: 'Centro - Plaza 24 de Septiembre', latitude: -17.7833, longitude: -63.1821 },
  { name: 'Equipetrol', latitude: -17.7608, longitude: -63.1958 },
  { name: 'Plan 3000', latitude: -17.8506, longitude: -63.1607 },
  { name: 'Villa Primero de Mayo', latitude: -17.823, longitude: -63.12 },
  { name: 'Mutualista', latitude: -17.766, longitude: -63.172 },
  { name: 'Urbarí', latitude: -17.792, longitude: -63.202 },
];

export function isInsideSantaCruzCity(coordinate: Coordinate): boolean {
  return (
    coordinate.latitude >= -17.93 &&
    coordinate.latitude <= -17.68 &&
    coordinate.longitude >= -63.28 &&
    coordinate.longitude <= -63.03
  );
}
