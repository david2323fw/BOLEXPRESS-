import { useMemo, useState } from 'react';
import { Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { showToast } from '@/components/feedback';

import {
  CITY_CENTER,
  SANTA_CRUZ_LOCATIONS,
  type Coordinate,
  type DeliveryLocation,
  isInsideSantaCruzCity,
} from '../../constants/locations';
import { FormField } from '../form-field';
import { LocationMap } from '../location-map';
import { styles } from './styles';

type Props = {
  location: DeliveryLocation | null;
  onPick: (location: DeliveryLocation) => void;
};

export function CityLocationPicker({ location, onPick }: Props) {
  const [query, setQuery] = useState('');
  const recommendations = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) return SANTA_CRUZ_LOCATIONS;

    return SANTA_CRUZ_LOCATIONS.filter((suggestion) =>
      suggestion.name.toLocaleLowerCase().includes(normalizedQuery),
    );
  }, [query]);

  const pickCoordinate = (coordinate: Coordinate) => {
    if (!isInsideSantaCruzCity(coordinate)) {
      showToast('Por ahora los envíos disponibles son dentro de Santa Cruz.', {
        type: 'error',
        title: 'Zona fuera de cobertura',
      });
      return;
    }

    onPick({
      ...coordinate,
      name: 'Punto elegido en el mapa',
    });
  };

  return (
    <FormField label="Ubicación de destino">
      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={setQuery}
          placeholder="Busca una zona de Santa Cruz"
          placeholderTextColor="#888888"
          accessibilityLabel="Buscar zona de destino"
        />
      </View>

      {recommendations.length > 0 ? (
        <View style={styles.recommendations}>
          {recommendations.map((suggestion) => (
            <TouchableOpacity
              key={suggestion.name}
              style={[
                styles.recommendation,
                location?.name === suggestion.name && styles.recommendationSelected,
              ]}
              onPress={() => onPick(suggestion)}
              accessibilityRole="button"
            >
              <Text style={styles.pin}>📍</Text>
              <Text style={styles.recommendationText}>{suggestion.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <Text style={styles.noResults}>
          {Platform.OS === 'web'
            ? 'No encontramos esa zona. Elige una de las recomendaciones.'
            : 'No encontramos esa zona. Toca el mapa para elegir.'}
        </Text>
      )}

      <LocationMap
        center={location ?? CITY_CENTER}
        selected={location}
        onSelect={pickCoordinate}
      />
      <Text style={styles.mapHint}>
        {Platform.OS === 'web'
          ? 'Elige una recomendación para marcar el destino.'
          : 'Elige una recomendación o toca el mapa para marcar el destino.'}
      </Text>

      <Text style={styles.mapHint}>🟠 Partida: Cristo Redentor (2do anillo)</Text>
      {location && <Text style={styles.selected}>✓ Destino: {location.name}</Text>}
    </FormField>
  );
}
