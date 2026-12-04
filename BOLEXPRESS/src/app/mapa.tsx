
import { StyleSheet, View } from 'react-native';

export default function MapaScreen() {
  return (
    <View style={styles.container}>
      <iframe
        title="Mapa BOLEXPRESS"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-63.25%2C-17.83%2C-63.12%2C-17.73&layer=mapnik&marker=-17.7833%2C-63.1821"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          border: 0,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
});
