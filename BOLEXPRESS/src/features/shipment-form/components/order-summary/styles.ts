import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: Palette.surfaceSoft,
    borderRadius: 15,
    padding: 18,
    marginTop: 25,
  },
  title: {
    color: Palette.dark,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  rowLabel: {
    color: '#777777',
    fontSize: 14,
  },
  rowValue: {
    color: Palette.dark,
    fontWeight: 'bold',
    fontSize: 14,
  },
  separator: {
    height: 1,
    backgroundColor: '#E7CBB8',
    marginVertical: 12,
  },
  totalLabel: {
    color: Palette.dark,
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 14,
  },
  totalValue: {
    color: Palette.accent,
    fontWeight: '900',
    fontSize: 32,
    textAlign: 'center',
    marginTop: 5,
  },
});
