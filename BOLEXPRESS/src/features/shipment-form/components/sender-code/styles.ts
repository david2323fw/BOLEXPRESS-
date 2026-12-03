import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  box: {
    height: 52,
    backgroundColor: Palette.surfaceSoft,
    borderRadius: 12,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  code: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Palette.accent,
  },
  tag: {
    fontSize: 11,
    fontWeight: 'bold',
    color: Palette.accent,
  },
});
