import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  box: {
    backgroundColor: Palette.surfaceSoft,
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  value: {
    color: Palette.accent,
    fontSize: 17,
    fontWeight: 'bold',
  },
  controls: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    backgroundColor: Palette.accent,
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sign: {
    color: Palette.white,
    fontSize: 24,
    fontWeight: 'bold',
  },
});
