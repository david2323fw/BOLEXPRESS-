import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  hero: {
    height: 150,
    borderRadius: 20,
    backgroundColor: Palette.surfaceSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emoji: {
    fontSize: 80,
  },
  name: {
    color: Palette.dark,
    fontSize: 22,
    fontWeight: '900',
  },
  category: {
    color: Palette.primaryDark,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 2,
  },
  description: {
    color: Palette.textMuted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  priceLabel: {
    color: Palette.textMuted,
    fontSize: 12,
  },
  price: {
    color: Palette.primary,
    fontSize: 22,
    fontWeight: '900',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  stepButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Palette.surfaceSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDisabled: {
    opacity: 0.4,
  },
  quantity: {
    color: Palette.dark,
    fontSize: 20,
    fontWeight: '900',
    minWidth: 28,
    textAlign: 'center',
  },
  reserveButton: {
    height: 54,
    borderRadius: 14,
    backgroundColor: Palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reserveText: {
    color: Palette.white,
    fontSize: 15,
    fontWeight: '900',
  },
  pressed: {
    opacity: 0.85,
  },
  removeButton: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeText: {
    color: '#D93636',
    fontSize: 14,
    fontWeight: '800',
  },
});
