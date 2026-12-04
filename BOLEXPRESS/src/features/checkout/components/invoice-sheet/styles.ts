import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  paper: {
    backgroundColor: '#FFFCF8',
    borderWidth: 1,
    borderColor: '#FFE0C2',
    borderRadius: 16,
    padding: 16,
  },
  paperHeader: {
    alignItems: 'center',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#FFE0C2',
  },
  company: {
    color: Palette.primary,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  meta: {
    color: Palette.textMuted,
    fontSize: 11,
    marginTop: 3,
  },
  section: {
    color: Palette.primaryDark,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 14,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 4,
  },
  rowLabel: {
    flex: 1,
    color: Palette.text,
    fontSize: 13,
  },
  rowValue: {
    color: Palette.text,
    fontSize: 13,
    textAlign: 'right',
    flexShrink: 1,
  },
  bold: {
    fontWeight: '800',
  },
  dashed: {
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Palette.borderLight,
    marginVertical: 12,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    color: Palette.dark,
    fontSize: 14,
    fontWeight: '900',
  },
  totalValue: {
    color: Palette.primary,
    fontSize: 24,
    fontWeight: '900',
  },
  note: {
    color: Palette.textMuted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 10,
  },
  acceptButton: {
    height: 54,
    borderRadius: 14,
    backgroundColor: Palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptText: {
    color: Palette.white,
    fontSize: 15,
    fontWeight: '900',
  },
  rejectButton: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#D93636',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rejectText: {
    color: '#D93636',
    fontSize: 14,
    fontWeight: '900',
  },
  pressed: {
    opacity: 0.85,
  },
});
