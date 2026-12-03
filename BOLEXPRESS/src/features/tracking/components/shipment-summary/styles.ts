import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  icon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FFF0E4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  body: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '900',
    color: Palette.text,
  },
  description: {
    fontSize: 11,
    color: Palette.textMuted,
    marginTop: 4,
  },
  badge: {
    backgroundColor: '#FFF0E0',
    borderRadius: 8,
    padding: 7,
  },
  badgeText: {
    color: '#E87813',
    fontSize: 10,
    fontWeight: '800',
  },
});
