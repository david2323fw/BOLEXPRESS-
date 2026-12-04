import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  option: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: Palette.border,
    borderRadius: 16,
    padding: 12,
    backgroundColor: Palette.white,
  },
  optionActive: {
    borderColor: Palette.primary,
    backgroundColor: '#FFFAF5',
  },
  emoji: {
    fontSize: 26,
  },
  title: {
    color: Palette.dark,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 6,
  },
  titleActive: {
    color: Palette.primary,
  },
  description: {
    color: Palette.textMuted,
    fontSize: 11,
    lineHeight: 15,
    marginTop: 3,
  },
});
