import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: Palette.border,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },
  emoji: {
    fontSize: 26,
  },
  body: {
    flex: 1,
  },
  name: {
    color: Palette.dark,
    fontSize: 14,
    fontWeight: '800',
  },
  meta: {
    color: Palette.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  price: {
    color: Palette.dark,
    fontSize: 14,
    fontWeight: '800',
  },
  remove: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FDECEC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  totalLabel: {
    color: Palette.dark,
    fontSize: 14,
    fontWeight: '900',
  },
  totalValue: {
    color: Palette.primary,
    fontSize: 16,
    fontWeight: '900',
  },
});
