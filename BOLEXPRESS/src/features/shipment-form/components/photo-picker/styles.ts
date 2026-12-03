import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

const TILE_SIZE = 96;

export const styles = StyleSheet.create({
  // Estado vacío
  box: {
    height: 130,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Palette.accent,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFAF6',
  },
  icon: {
    fontSize: 30,
  },
  title: {
    color: Palette.accent,
    fontWeight: 'bold',
    marginTop: 8,
  },
  hint: {
    color: Palette.textMuted,
    fontSize: 11,
    marginTop: 5,
  },

  // Con fotos
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  thumbnail: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: Palette.border,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  removeButton: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: {
    color: Palette.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  addTile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Palette.accent,
    backgroundColor: '#FFFAF6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addTileSign: {
    color: Palette.accent,
    fontSize: 32,
    fontWeight: 'bold',
  },
  counter: {
    color: '#269447',
    fontSize: 12,
    marginTop: 8,
  },
});
