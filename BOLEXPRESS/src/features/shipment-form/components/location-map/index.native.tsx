import { useEffect, useState } from 'react';
import MapView, {
  Marker,
  UrlTile,
  type MapPressEvent,
  type Region,
} from 'react-native-maps';

import { ORIGIN, type Coordinate, type DeliveryLocation } from '../../constants/locations';
import { styles } from './styles';

type Props = {
  center: Coordinate;
  selected: DeliveryLocation | null;
  onSelect: (coordinate: Coordinate) => void;
};

export function LocationMap({ center, selected, onSelect }: Props) {
  const [region, setRegion] = useState<Region>({
    latitude: center.latitude,
    longitude: center.longitude,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });

  useEffect(() => {
    setRegion((current) => ({
      ...current,
      latitude: center.latitude,
      longitude: center.longitude,
    }));
  }, [center.latitude, center.longitude]);

  const handleMapPress = (event: MapPressEvent) => {
    onSelect(event.nativeEvent.coordinate);
  };

  return (
    <MapView
      style={styles.map}
      mapType="none"
      region={region}
      onPress={handleMapPress}
      onRegionChangeComplete={setRegion}
    >
      <UrlTile urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png" maximumZ={19} />
      <Marker
        coordinate={{ latitude: ORIGIN.latitude, longitude: ORIGIN.longitude }}
        title="Punto de partida"
        description={ORIGIN.name}
        pinColor="orange"
      />
      {selected && (
        <Marker
          coordinate={{ latitude: selected.latitude, longitude: selected.longitude }}
          title={selected.name}
          description="Destino del envío"
        />
      )}
    </MapView>
  );
}
