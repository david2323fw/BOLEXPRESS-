import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8F2',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#FFE0C2',
    padding: 15,
    gap: 12,
    marginBottom: 16,
  },
  icon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: '#FFE8D5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  body: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '800',
    color: Palette.text,
  },
  description: {
    fontSize: 11,
    color: Palette.textMuted,
    marginTop: 4,
  },
});
