import type { Coordinate, DeliveryLocation } from '../../constants/locations';

type Props = {
  center: Coordinate;
  selected: DeliveryLocation | null;
  onSelect: (coordinate: Coordinate) => void;
};

export function LocationMap({ center, selected }: Props) {
  const west = center.longitude - 0.035;
  const east = center.longitude + 0.035;
  const south = center.latitude - 0.025;
  const north = center.latitude + 0.025;
  const source = `https://www.openstreetmap.org/export/embed.html?bbox=${west}%2C${south}%2C${east}%2C${north}&layer=mapnik&marker=${center.latitude}%2C${center.longitude}`;

  return (
    <iframe
      title={selected ? `Destino: ${selected.name}` : 'Mapa de destinos de Santa Cruz'}
      src={source}
      style={{
        width: '100%',
        height: 190,
        border: 0,
        borderRadius: 12,
        marginTop: 10,
      }}
    />
  );
}
