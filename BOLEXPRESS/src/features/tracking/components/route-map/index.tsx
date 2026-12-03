import { Text, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';

import { styles } from './styles';

/** Mapa simulado con calles, ruta, origen, vehículo y destino. */
export function RouteMap() {
  return (
    <View style={styles.map}>
      {/* Calles */}
      <View style={[styles.road, styles.road1]} />
      <View style={[styles.road, styles.road2]} />
      <View style={[styles.roadVertical, styles.roadVerticalLeft]} />
      <View style={[styles.roadVertical, styles.roadVerticalRight]} />
      <View style={[styles.road, styles.road3]} />

      {/* Ruta del paquete */}
      <View style={styles.routeLine} />

      {/* Origen */}
      <View style={[styles.marker, styles.originMarker]}>
        <AppIcon name="home" size={16} color={Palette.white} />
      </View>
      <View style={[styles.label, styles.originLabel]}>
        <Text style={styles.labelText}>ORIGEN</Text>
      </View>

      {/* Vehículo */}
      <View style={[styles.marker, styles.vehicleMarker]}>
        <AppIcon name="truck" size={23} color={Palette.white} />
      </View>

      {/* Destino */}
      <View style={[styles.marker, styles.destinationMarker]}>
        <AppIcon name="destination" size={23} color={Palette.white} />
      </View>
      <View style={[styles.label, styles.destinationLabel]}>
        <Text style={styles.labelText}>DESTINO</Text>
      </View>

      <View style={styles.mapInfo}>
        <Text style={styles.mapInfoText}>Vista previa del recorrido</Text>
      </View>
    </View>
  );
}
