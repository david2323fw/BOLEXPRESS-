
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
  Text,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

export default function TabTwoScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* ENCABEZADO */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>BIENVENIDO A</Text>
            <Text style={styles.title}>BOLEXPRESS</Text>
          </View>

          <View style={styles.notification}>
            <SymbolView
              name="bell.fill"
              size={23}
              tintColor="#FF6600"
            />
          </View>
        </View>

        {/* SOLICITAR ENVÍO */}
        <Pressable style={styles.sendButton}>
          <View style={styles.sendIcon}>
            <SymbolView
              name="plus"
              size={25}
              tintColor="#FF6600"
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.sendTitle}>
              Solicitar envío
            </Text>
            <Text style={styles.sendDescription}>
              Envía paquetes de forma rápida y segura
            </Text>
          </View>

          <SymbolView
            name="chevron.right"
            size={20}
            tintColor="#FFFFFF"
          />
        </Pressable>

        {/* CÓDIGO ÚNICO */}
        <View style={styles.codeCard}>
          <View style={styles.codeHeader}>
            <Text style={styles.codeLabel}>
              MI CÓDIGO DE USUARIO
            </Text>

            <SymbolView
              name="person.crop.circle.fill"
              size={23}
              tintColor="#FFFFFF"
            />
          </View>

          <View style={styles.codeContent}>
            <Text style={styles.codeNumber}>
              4827
            </Text>

            <View style={styles.copyIcon}>
              <SymbolView
                name="doc.on.doc.fill"
                size={19}
                tintColor="#FFFFFF"
              />
            </View>
          </View>

          <Text style={styles.codeDescription}>
            Comparte este código para recibir paquetes
          </Text>
        </View>

        {/* HISTORIAL */}
        <Pressable style={styles.historyCard}>
          <View style={styles.historyIcon}>
            <SymbolView
              name="clock.arrow.circlepath"
              size={24}
              tintColor="#FF6600"
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.historyTitle}>
              Historial de movimientos
            </Text>
            <Text style={styles.historyDescription}>
              Consulta tus envíos y recepciones anteriores
            </Text>
          </View>

          <SymbolView
            name="chevron.right"
            size={19}
            tintColor="#FF6600"
          />
        </Pressable>

        {/* HOJA DE RUTA */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Hoja de ruta digital
          </Text>

          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>EN VIVO</Text>
          </View>
        </View>

        {/* MAPA SIMULADO */}
        <View style={styles.mapCard}>

          <View style={styles.mapHeader}>
            <Text style={styles.mapTitle}>
              Seguimiento de tu paquete
            </Text>
            <SymbolView
              name="location.fill"
              size={18}
              tintColor="#FF6600"
            />
          </View>

          <View style={styles.map}>

            {/* CALLES DEL MAPA */}
            <View style={[styles.road, {
              top: 65,
              transform: [{ rotate: '15deg' }],
            }]} />

            <View style={[styles.road, {
              top: 125,
              transform: [{ rotate: '-20deg' }],
            }]} />

            <View style={[styles.roadVertical, {
              left: '25%',
            }]} />

            <View style={[styles.roadVertical, {
              left: '75%',
            }]} />

            <View style={[styles.road, {
              top: 175,
              transform: [{ rotate: '5deg' }],
            }]} />

            {/* RUTA DEL PAQUETE */}
            <View style={styles.routeLine} />

            {/* ORIGEN */}
            <View style={styles.originMarker}>
              <SymbolView
                name="house.fill"
                size={16}
                tintColor="#FFFFFF"
              />
            </View>

            <View style={styles.originLabel}>
              <Text style={styles.markerText}>
                ORIGEN
              </Text>
            </View>

            {/* VEHÍCULO */}
            <View style={styles.vehicleMarker}>
              <SymbolView
                name="truck.box.fill"
                size={23}
                tintColor="#FFFFFF"
              />
            </View>

            {/* DESTINO */}
            <View style={styles.destinationMarker}>
              <SymbolView
                name="mappin.and.ellipse"
                size={23}
                tintColor="#FFFFFF"
              />
            </View>

            <View style={styles.destinationLabel}>
              <Text style={styles.markerText}>
                DESTINO
              </Text>
            </View>

            {/* ETIQUETA DEL MAPA */}
            <View style={styles.mapInfo}>
              <Text style={styles.mapInfoText}>
                Vista previa del recorrido
              </Text>
            </View>

          </View>

          {/* INFORMACIÓN DEL ENVÍO */}
          <View style={styles.shipmentInfo}>

            <View style={styles.shipmentRow}>
              <View style={styles.shipmentIcon}>
                <SymbolView
                  name="shippingbox.fill"
                  size={21}
                  tintColor="#FF6600"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.shipmentTitle}>
                  Mi paquete
                </Text>
                <Text style={styles.shipmentDescription}>
                  Código de envío: BOL-0001
                </Text>
              </View>

              <View style={styles.pendingBadge}>
                <Text style={styles.pendingText}>
                  En tránsito
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.progressRow}>
              <View style={styles.progressStep}>
                <View style={styles.progressActive}>
                  <SymbolView
                    name="checkmark"
                    size={13}
                    tintColor="#FFFFFF"
                  />
                </View>
                <Text style={styles.progressText}>
                  Recogido
                </Text>
              </View>

              <View style={styles.progressLine} />

              <View style={styles.progressStep}>
                <View style={styles.progressCurrent}>
                  <SymbolView
                    name="truck.box.fill"
                    size={13}
                    tintColor="#FFFFFF"
                  />
                </View>
                <Text style={styles.progressText}>
                  En camino
                </Text>
              </View>

              <View style={styles.progressLineInactive} />

              <View style={styles.progressStep}>
                <View style={styles.progressInactive}>
                  <SymbolView
                    name="checkmark"
                    size={13}
                    tintColor="#999999"
                  />
                </View>
                <Text style={styles.progressText}>
                  Entregado
                </Text>
              </View>
            </View>

          </View>

          <Pressable style={styles.routeButton}>
            <Text style={styles.routeButtonText}>
              Ver hoja de ruta completa
            </Text>
            <SymbolView
              name="arrow.right"
              size={17}
              tintColor="#FFFFFF"
            />
          </Pressable>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 23,
  },

  welcome: {
    fontSize: 12,
    color: '#888888',
    fontWeight: '600',
    letterSpacing: 1,
  },

  title: {
    fontSize: 27,
    fontWeight: '900',
    color: '#FF6600',
    letterSpacing: 1,
  },

  notification: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: '#FFF1E6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  sendButton: {
    backgroundColor: '#FF6600',
    borderRadius: 17,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginBottom: 17,
  },

  sendIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  sendTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
  },

  sendDescription: {
    color: '#FFE5D2',
    fontSize: 11,
    marginTop: 4,
  },

  codeCard: {
    backgroundColor: '#FF6600',
    borderRadius: 17,
    padding: 18,
    marginBottom: 17,
  },

  codeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  codeLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },

  codeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },

  codeNumber: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '900',
    letterSpacing: 8,
  },

  copyIcon: {
    padding: 10,
    backgroundColor: '#E65C00',
    borderRadius: 10,
  },

  codeDescription: {
    color: '#FFE5D2',
    fontSize: 11,
    marginTop: 5,
  },

  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8F2',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#FFE0C2',
    padding: 15,
    gap: 12,
    marginBottom: 25,
  },

  historyIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: '#FFE8D5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  historyTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#292929',
  },

  historyDescription: {
    fontSize: 11,
    color: '#888888',
    marginTop: 4,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: '#292929',
  },

  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E9F8ED',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 5,
  },

  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: '#24B45A',
  },

  liveText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#168B40',
  },

  mapCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    overflow: 'hidden',
    marginBottom: 15,
  },

  mapHeader: {
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  mapTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#333333',
  },

  map: {
    height: 230,
    backgroundColor: '#EAF0E5',
    overflow: 'hidden',
    position: 'relative',
  },

  road: {
    position: 'absolute',
    width: '120%',
    height: 13,
    backgroundColor: '#FFFFFF',
    left: '-10%',
  },

  roadVertical: {
    position: 'absolute',
    width: 12,
    height: '130%',
    top: '-15%',
    backgroundColor: '#FFFFFF',
  },

  routeLine: {
    position: 'absolute',
    width: 145,
    height: 4,
    backgroundColor: '#FF6600',
    top: 112,
    left: '24%',
    transform: [{ rotate: '-28deg' }],
    borderRadius: 5,
  },

  originMarker: {
    position: 'absolute',
    left: '13%',
    top: 135,
    width: 37,
    height: 37,
    borderRadius: 20,
    backgroundColor: '#FF6600',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },

  originLabel: {
    position: 'absolute',
    left: '9%',
    top: 177,
    backgroundColor: '#FFFFFF',
    padding: 5,
    borderRadius: 5,
  },

  destinationMarker: {
    position: 'absolute',
    right: '12%',
    top: 42,
    width: 37,
    height: 37,
    borderRadius: 20,
    backgroundColor: '#28A65A',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },

  destinationLabel: {
    position: 'absolute',
    right: '7%',
    top: 83,
    backgroundColor: '#FFFFFF',
    padding: 5,
    borderRadius: 5,
  },

  markerText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#333333',
  },

  vehicleMarker: {
    position: 'absolute',
    left: '53%',
    top: 82,
    width: 39,
    height: 39,
    borderRadius: 22,
    backgroundColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },

  mapInfo: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },

  mapInfoText: {
    fontSize: 10,
    color: '#666666',
    fontWeight: '600',
  },

  shipmentInfo: {
    padding: 15,
  },

  shipmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  shipmentIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FFF0E4',
    justifyContent: 'center',
    alignItems: 'center',
  },

  shipmentTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#292929',
  },

  shipmentDescription: {
    fontSize: 11,
    color: '#888888',
    marginTop: 4,
  },

  pendingBadge: {
    backgroundColor: '#FFF0E0',
    borderRadius: 8,
    padding: 7,
  },

  pendingText: {
    color: '#E87813',
    fontSize: 10,
    fontWeight: '800',
  },

  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 17,
  },

  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  progressStep: {
    alignItems: 'center',
    gap: 6,
  },

  progressActive: {
    width: 27,
    height: 27,
    borderRadius: 20,
    backgroundColor: '#28A65A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressCurrent: {
    width: 27,
    height: 27,
    borderRadius: 20,
    backgroundColor: '#FF6600',
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressInactive: {
    width: 27,
    height: 27,
    borderRadius: 20,
    backgroundColor: '#EEEEEE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressText: {
    fontSize: 10,
    color: '#555555',
    fontWeight: '700',
  },

  progressLine: {
    height: 3,
    flex: 1,
    backgroundColor: '#28A65A',
    marginHorizontal: 4,
    marginBottom: 18,
  },

  progressLineInactive: {
    height: 3,
    flex: 1,
    backgroundColor: '#DDDDDD',
    marginHorizontal: 4,
    marginBottom: 18,
  },

  routeButton: {
    backgroundColor: '#FF6600',
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  routeButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },
});
