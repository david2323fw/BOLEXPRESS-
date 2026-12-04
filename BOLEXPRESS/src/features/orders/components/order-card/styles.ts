import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  details: {
    marginTop: 16,
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    padding: 12,
    gap: 6,
  },
  items: {
    color: Palette.text,
    fontSize: 12,
    lineHeight: 18,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: Palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  total: {
    color: Palette.primary,
    fontSize: 16,
    fontWeight: '900',
  },
  received: {
    color: Palette.success,
    fontSize: 12,
    fontWeight: '700',
  },
  deleteButton: {
    marginTop: 12,
    height: 44,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#F5C2C2',
    backgroundColor: '#FFF6F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  deleteText: {
    color: '#D93636',
    fontSize: 13,
    fontWeight: '900',
  },
  pressed: {
    opacity: 0.8,
  },
});
