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
    fontSize: 14,
  },
  totalValue: {
    color: Palette.accent,
    fontWeight: '900',
    fontSize: 27,
    marginTop: 5,
  },
  checkoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  checkoutCentered: {
    justifyContent: 'center',
  },
  totalBlock: {
    flex: 1,
  },
  totalCentered: {
    alignItems: 'center',
  },
  requestButton: {
    minHeight: 48,
    minWidth: 120,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderRadius: 11,
    backgroundColor: Palette.primary,
  },
  requestButtonDisabled: {
    opacity: 0.6,
  },
  requestButtonText: {
    color: Palette.white,
    fontSize: 13,
    fontWeight: '900',
  },
});
