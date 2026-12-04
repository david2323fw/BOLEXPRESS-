import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  titles: {
    flex: 1,
    paddingRight: 12,
  },
  brand: {
    color: Palette.primary,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  title: {
    color: Palette.dark,
    fontSize: 24,
    fontWeight: '900',
    marginTop: 2,
  },
  subtitle: {
    color: Palette.textMuted,
    fontSize: 12,
    marginTop: 3,
  },
  cartButton: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: Palette.surfaceSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    minWidth: 22,
    height: 22,
    paddingHorizontal: 5,
    borderRadius: 11,
    backgroundColor: Palette.primary,
    borderWidth: 2,
    borderColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: Palette.white,
    fontSize: 11,
    fontWeight: '900',
  },
});
