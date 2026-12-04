import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: Palette.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Palette.border,
    overflow: 'hidden',
    marginBottom: 15,
  },
  header: {
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: Palette.dark,
  },
  info: {
    padding: 15,
  },
  destination: {
    color: Palette.textMuted,
    fontSize: 12,
    marginTop: 10,
  },
  divider: {
    height: 1,
    backgroundColor: Palette.border,
    marginVertical: 17,
  },
  button: {
    backgroundColor: Palette.primary,
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  buttonText: {
    color: Palette.white,
    fontSize: 13,
    fontWeight: '900',
  },
});
