import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: Palette.primary,
    borderRadius: 17,
    padding: 17,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginBottom: 17,
  },
  pressed: {
    opacity: 0.85,
  },
  icon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
  },
  title: {
    color: Palette.white,
    fontSize: 17,
    fontWeight: '900',
  },
  description: {
    color: Palette.onPrimaryMuted,
    fontSize: 11,
    marginTop: 4,
  },
});
