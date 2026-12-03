import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: Palette.primary,
    borderRadius: 17,
    padding: 18,
    marginBottom: 17,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: Palette.white,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  code: {
    color: Palette.white,
    fontSize: 38,
    fontWeight: '900',
    letterSpacing: 8,
  },
  copyIcon: {
    padding: 10,
    backgroundColor: Palette.primaryDark,
    borderRadius: 10,
  },
  description: {
    color: Palette.onPrimaryMuted,
    fontSize: 11,
    marginTop: 5,
  },
});
