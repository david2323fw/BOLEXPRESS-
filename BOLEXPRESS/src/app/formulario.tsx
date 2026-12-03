
import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

export default function FormularioScreen() {
  const [nombrePaquete, setNombrePaquete] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [codigoDestinatario, setCodigoDestinatario] = useState('');
  const [celular, setCelular] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [fotoSeleccionada, setFotoSeleccionada] = useState(false);

  const [vehiculo, setVehiculo] = useState('');
  const [distancia, setDistancia] = useState(8);
  const [total, setTotal] = useState<number | null>(null);

  const codigoRemitente = '1025';

  // PRECIOS SIMULADOS POR DISTANCIA
  const calcularPrecio = (tipo: string) => {
    const tarifas: Record<string, number> = {
      Moto: 3,
      Mediano: 5,
      Grande: 8,
    };

    return tarifas[tipo] * distancia;
  };

  const seleccionarVehiculo = (tipo: string) => {
    setVehiculo(tipo);
    setTotal(calcularPrecio(tipo));
  };

  const calcularTotal = () => {
    if (!nombrePaquete.trim() || !descripcion.trim()) {
      Alert.alert('Atención', 'Completa los datos del paquete.');
      return;
    }

    if (codigoDestinatario.length !== 4) {
      Alert.alert('Atención', 'El código debe tener 4 dígitos.');
      return;
    }

    if (!celular.trim() || !ubicacion.trim()) {
      Alert.alert('Atención', 'Completa el celular y la ubicación.');
      return;
    }

    if (!vehiculo) {
      Alert.alert('Atención', 'Selecciona un tipo de vehículo.');
      return;
    }

    setTotal(calcularPrecio(vehiculo));

    Alert.alert(
      'Cálculo realizado',
      `Vehículo: ${vehiculo}\nDistancia: ${distancia} km\nTotal: Bs ${calcularPrecio(vehiculo)}`
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contenido}
      showsVerticalScrollIndicator={false}
    >

      <Text style={styles.logo}>BOLEXPRESS</Text>
      <Text style={styles.titulo}>SOLICITAR ENVÍO</Text>
      <Text style={styles.subtitulo}>
        Completa los datos de tu encomienda
      </Text>

      {/* REMITENTE */}
      <Text style={styles.label}>Código del remitente</Text>
      <View style={styles.codigo}>
        <Text style={styles.codigoTexto}>{codigoRemitente}</Text>
        <Text style={styles.automatico}>AUTOMÁTICO</Text>
      </View>

      {/* PAQUETE */}
      <Text style={styles.label}>Nombre del paquete</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej. Caja de herramientas"
        value={nombrePaquete}
        onChangeText={setNombrePaquete}
      />

      <Text style={styles.label}>Breve descripción</Text>
      <TextInput
        style={[styles.input, styles.descripcionInput]}
        placeholder="Describe qué contiene el paquete..."
        multiline
        value={descripcion}
        onChangeText={setDescripcion}
      />

      {/* DESTINATARIO */}
      <Text style={styles.label}>Código del destinatario</Text>
      <TextInput
        style={styles.input}
        placeholder="Código de 4 dígitos"
        keyboardType="number-pad"
        maxLength={4}
        value={codigoDestinatario}
        onChangeText={setCodigoDestinatario}
      />

      <Text style={styles.label}>Celular del destinatario</Text>
      <TextInput
        style={styles.input}
        placeholder="Número de celular"
        keyboardType="phone-pad"
        value={celular}
        onChangeText={setCelular}
      />

      {/* UBICACIÓN */}
      <Text style={styles.label}>Ubicación de destino</Text>

      <TouchableOpacity
        style={styles.mapa}
        onPress={() =>
          setUbicacion('Santa Cruz de la Sierra - Ubicación seleccionada')
        }
      >
        <Text style={styles.icono}>📍</Text>
        <Text style={styles.mapaTitulo}>SELECCIONAR EN EL MAPA</Text>
        <Text style={styles.mapaTexto}>
          Toca para simular la selección del destino
        </Text>
      </TouchableOpacity>

      {ubicacion !== '' && (
        <Text style={styles.ubicacionSeleccionada}>
          ✓ {ubicacion}
        </Text>
      )}

      {/* FOTOGRAFÍA */}
      <Text style={styles.label}>Fotografía del paquete</Text>

      <TouchableOpacity
        style={styles.foto}
        onPress={() => setFotoSeleccionada(!fotoSeleccionada)}
      >
        <Text style={styles.icono}>
          {fotoSeleccionada ? '✅' : '📷'}
        </Text>
        <Text style={styles.fotoTitulo}>
          {fotoSeleccionada
            ? 'FOTOGRAFÍA AGREGADA'
            : 'AGREGAR FOTOGRAFÍA'}
        </Text>
        <Text style={styles.fotoTexto}>
          Toca para simular una fotografía
        </Text>
      </TouchableOpacity>

      {/* DISTANCIA SIMULADA */}
      <Text style={styles.label}>Distancia estimada del envío</Text>

      <View style={styles.distancia}>
        <Text style={styles.distanciaTexto}>
          {distancia} kilómetros
        </Text>

        <View style={styles.controles}>
          <TouchableOpacity
            style={styles.botonDistancia}
            onPress={() => {
              setDistancia(Math.max(1, distancia - 1));
              setTotal(null);
            }}
          >
            <Text style={styles.signo}>−</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botonDistancia}
            onPress={() => {
              setDistancia(distancia + 1);
              setTotal(null);
            }}
          >
            <Text style={styles.signo}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* TIPO DE VEHÍCULO */}
      <Text style={styles.label}>Selecciona tu vehículo</Text>

      <View style={styles.vehiculos}>

        <TouchableOpacity
          style={[
            styles.vehiculo,
            vehiculo === 'Moto' && styles.vehiculoActivo,
          ]}
          onPress={() => seleccionarVehiculo('Moto')}
        >
          <Text style={styles.vehiculoIcono}>🏍️</Text>
          <Text style={styles.vehiculoNombre}>MOTO</Text>
          <Text style={styles.vehiculoDescripcion}>
            Paquetes pequeños
          </Text>
          <Text style={styles.precio}>
            Bs {calcularPrecio('Moto')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.vehiculo,
            vehiculo === 'Mediano' && styles.vehiculoActivo,
          ]}
          onPress={() => seleccionarVehiculo('Mediano')}
        >
          <Text style={styles.vehiculoIcono}>🚐</Text>
          <Text style={styles.vehiculoNombre}>MEDIANO</Text>
          <Text style={styles.vehiculoDescripcion}>
            Cajas y paquetes medianos
          </Text>
          <Text style={styles.precio}>
            Bs {calcularPrecio('Mediano')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.vehiculo,
            vehiculo === 'Grande' && styles.vehiculoActivo,
          ]}
          onPress={() => seleccionarVehiculo('Grande')}
        >
          <Text style={styles.vehiculoIcono}>🚚</Text>
          <Text style={styles.vehiculoNombre}>GRANDE</Text>
          <Text style={styles.vehiculoDescripcion}>
            Muebles y objetos grandes
          </Text>
          <Text style={styles.precio}>
            Bs {calcularPrecio('Grande')}
          </Text>
        </TouchableOpacity>

      </View>

      {/* TOTAL */}
      <View style={styles.resumen}>
        <Text style={styles.resumenTitulo}>RESUMEN DEL ENVÍO</Text>

        <View style={styles.fila}>
          <Text style={styles.resumenTexto}>Distancia</Text>
          <Text style={styles.resumenValor}>{distancia} km</Text>
        </View>

        <View style={styles.fila}>
          <Text style={styles.resumenTexto}>Vehículo</Text>
          <Text style={styles.resumenValor}>
            {vehiculo || 'No seleccionado'}
          </Text>
        </View>

        <View style={styles.separador} />

        <Text style={styles.totalTexto}>TOTAL A PAGAR</Text>

        <Text style={styles.totalPrecio}>
          Bs {total !== null ? total : '0.00'}
        </Text>
      </View>

      {/* CALCULAR TOTAL */}
      <TouchableOpacity
        style={styles.boton}
        onPress={calcularTotal}
      >
        <Text style={styles.botonTexto}>
          CALCULAR TOTAL
        </Text>
      </TouchableOpacity>

      <Text style={styles.pie}>
        BOLEXPRESS - Transporte seguro y confiable
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  contenido: {
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 40,
  },

  logo: {
    fontSize: 32,
    fontWeight: '900',
    color: '#F07819',
    textAlign: 'center',
    letterSpacing: 2,
  },

  titulo: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#222222',
    textAlign: 'center',
    marginTop: 15,
  },

  subtitulo: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
    marginTop: 7,
    marginBottom: 20,
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 18,
    marginBottom: 9,
  },

  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 15,
    backgroundColor: '#FAFAFA',
    color: '#222222',
  },

  descripcionInput: {
    height: 95,
    paddingTop: 14,
    textAlignVertical: 'top',
  },

  codigo: {
    height: 52,
    backgroundColor: '#FFF1E6',
    borderRadius: 12,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  codigoTexto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F07819',
  },

  automatico: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#F07819',
  },

  mapa: {
    height: 130,
    backgroundColor: '#FFF1E6',
    borderWidth: 1,
    borderColor: '#F07819',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  icono: {
    fontSize: 30,
  },

  mapaTitulo: {
    color: '#F07819',
    fontWeight: 'bold',
    marginTop: 5,
  },

  mapaTexto: {
    color: '#888888',
    fontSize: 11,
    marginTop: 6,
  },

  ubicacionSeleccionada: {
    color: '#269447',
    fontSize: 12,
    marginTop: 8,
  },

  foto: {
    height: 130,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#F07819',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFAF6',
  },

  fotoTitulo: {
    color: '#F07819',
    fontWeight: 'bold',
    marginTop: 8,
  },

  fotoTexto: {
    color: '#888888',
    fontSize: 11,
    marginTop: 5,
  },

  distancia: {
    backgroundColor: '#FFF1E6',
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  distanciaTexto: {
    color: '#F07819',
    fontSize: 17,
    fontWeight: 'bold',
  },

  controles: {
    flexDirection: 'row',
    gap: 10,
  },

  botonDistancia: {
    backgroundColor: '#F07819',
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  signo: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },

  vehiculos: {
    gap: 12,
  },

  vehiculo: {
    borderWidth: 1.5,
    borderColor: '#DDDDDD',
    borderRadius: 14,
    padding: 15,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  vehiculoActivo: {
    borderColor: '#F07819',
    backgroundColor: '#FFF4EB',
    borderWidth: 2,
  },

  vehiculoIcono: {
    fontSize: 35,
  },

  vehiculoNombre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 5,
  },

  vehiculoDescripcion: {
    color: '#888888',
    fontSize: 12,
    marginTop: 4,
  },

  precio: {
    color: '#F07819',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
  },

  resumen: {
    backgroundColor: '#FFF1E6',
    borderRadius: 15,
    padding: 18,
    marginTop: 25,
  },

  resumenTitulo: {
    color: '#333333',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },

  resumenTexto: {
    color: '#777777',
    fontSize: 14,
  },

  resumenValor: {
    color: '#333333',
    fontWeight: 'bold',
    fontSize: 14,
  },

  separador: {
    height: 1,
    backgroundColor: '#E7CBB8',
    marginVertical: 12,
  },

  totalTexto: {
    color: '#333333',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 14,
  },

  totalPrecio: {
    color: '#F07819',
    fontWeight: '900',
    fontSize: 32,
    textAlign: 'center',
    marginTop: 5,
  },

  boton: {
    height: 58,
    backgroundColor: '#F07819',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    elevation: 3,
  },

  botonTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  pie: {
    textAlign: 'center',
    color: '#999999',
    fontSize: 11,
    marginTop: 25,
  },
});
