import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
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
});
