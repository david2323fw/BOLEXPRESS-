import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  map: {
    height: 130,
    backgroundColor: Palette.surfaceSoft,
    borderWidth: 1,
    borderColor: Palette.accent,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 30,
  },
  title: {
    color: Palette.accent,
    fontWeight: 'bold',
    marginTop: 5,
  },
  hint: {
    color: Palette.textMuted,
    fontSize: 11,
    marginTop: 6,
  },
  selected: {
    color: '#269447',
    fontSize: 12,
    marginTop: 8,
  },
});
