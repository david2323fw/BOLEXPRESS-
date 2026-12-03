import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  logo: {
    fontSize: 32,
    fontWeight: '900',
    color: Palette.accent,
    textAlign: 'center',
    letterSpacing: 2,
  },
  title: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#222222',
    textAlign: 'center',
    marginTop: 15,
  },
  subtitle: {
    fontSize: 14,
    color: Palette.textMuted,
    textAlign: 'center',
    marginTop: 7,
    marginBottom: 20,
  },
});
