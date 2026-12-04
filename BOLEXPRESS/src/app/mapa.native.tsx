
import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { UrlTile, Marker } from 'react-native-maps';

export default function MapaScreen() {
  return (
    <View style={styles.container}>
      <MapView
        style={styles.mapa}
        mapType="none"
        initialRegion={{
          latitude: -17.7833,
          longitude: -63.1821,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <UrlTile
          urlTemplate="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maximumZ={19}
        />

        <Marker
          coordinate={{
            latitude: -17.7833,
            longitude: -63.1821,
          }}
          title="BOLEXPRESS"
          description="Santa Cruz de la Sierra"
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapa: {
    flex: 1,
  },
});
