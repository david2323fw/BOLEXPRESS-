import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 23,
  },
  welcome: {
    fontSize: 12,
    color: Palette.textMuted,
    fontWeight: '600',
    letterSpacing: 1,
  },
  title: {
    fontSize: 27,
    fontWeight: '900',
    color: Palette.primary,
    letterSpacing: 1,
  },
  notification: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: Palette.surfaceSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
