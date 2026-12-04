import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: Palette.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Palette.border,
    padding: 12,
    marginBottom: 12,
  },
  cardReserved: {
    borderColor: Palette.primary,
    backgroundColor: '#FFFAF5',
  },
  pressed: {
    opacity: 0.85,
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 1,
    backgroundColor: Palette.primary,
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  badgeText: {
    color: Palette.white,
    fontSize: 11,
    fontWeight: '900',
  },
  emojiBox: {
    height: 86,
    borderRadius: 14,
    backgroundColor: Palette.surfaceSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  emoji: {
    fontSize: 44,
  },
  name: {
    color: Palette.dark,
    fontSize: 14,
    fontWeight: '800',
    minHeight: 36,
  },
  category: {
    color: Palette.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  price: {
    color: Palette.primary,
    fontSize: 15,
    fontWeight: '900',
  },
  reserve: {
    color: Palette.primaryDark,
    fontSize: 11,
    fontWeight: '800',
  },
});
