import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  map: {
    height: 230,
    backgroundColor: '#EAF0E5',
    overflow: 'hidden',
    position: 'relative',
  },

  // Calles
  road: {
    position: 'absolute',
    width: '120%',
    height: 13,
    backgroundColor: Palette.white,
    left: '-10%',
  },
  road1: { top: 65, transform: [{ rotate: '15deg' }] },
  road2: { top: 125, transform: [{ rotate: '-20deg' }] },
  road3: { top: 175, transform: [{ rotate: '5deg' }] },
  roadVertical: {
    position: 'absolute',
    width: 12,
    height: '130%',
    top: '-15%',
    backgroundColor: Palette.white,
  },
  roadVerticalLeft: { left: '25%' },
  roadVerticalRight: { left: '75%' },

  routeLine: {
    position: 'absolute',
    width: 145,
    height: 4,
    backgroundColor: Palette.primary,
    top: 112,
    left: '24%',
    transform: [{ rotate: '-28deg' }],
    borderRadius: 5,
  },

  // Marcadores
  marker: {
    position: 'absolute',
    width: 37,
    height: 37,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Palette.white,
  },
  originMarker: {
    left: '13%',
    top: 135,
    backgroundColor: Palette.primary,
  },
  destinationMarker: {
    right: '12%',
    top: 42,
    backgroundColor: Palette.success,
  },
  vehicleMarker: {
    left: '53%',
    top: 82,
    width: 39,
    height: 39,
    borderRadius: 22,
    backgroundColor: Palette.dark,
  },

  // Etiquetas
  label: {
    position: 'absolute',
    backgroundColor: Palette.white,
    padding: 5,
    borderRadius: 5,
  },
  originLabel: { left: '9%', top: 177 },
  destinationLabel: { right: '7%', top: 83 },
  labelText: {
    fontSize: 9,
    fontWeight: '900',
    color: Palette.dark,
  },

  mapInfo: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: Palette.white,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },
  mapInfoText: {
    fontSize: 10,
    color: '#666666',
    fontWeight: '600',
  },
});
