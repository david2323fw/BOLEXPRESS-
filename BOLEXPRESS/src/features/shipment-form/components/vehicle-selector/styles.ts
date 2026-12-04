import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  list: {
    gap: 12,
  },
  option: {
    borderWidth: 1.5,
    borderColor: Palette.borderLight,
    borderRadius: 14,
    padding: 15,
    alignItems: 'center',
    backgroundColor: Palette.white,
  },
  optionSelected: {
    borderColor: Palette.accent,
    backgroundColor: '#FFF4EB',
    borderWidth: 2,
  },
  optionDisabled: {
    opacity: 0.65,
  },
  emoji: {
    fontSize: 35,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Palette.dark,
    marginTop: 5,
  },
  description: {
    color: Palette.textMuted,
    fontSize: 12,
    marginTop: 4,
  },
  price: {
    color: Palette.accent,
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
  },
});
