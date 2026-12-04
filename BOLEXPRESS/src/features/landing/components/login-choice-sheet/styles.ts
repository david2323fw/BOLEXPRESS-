import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  intro: {
    color: Palette.textMuted,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  choice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1.5,
    borderColor: '#FFE0C2',
    backgroundColor: '#FFF8F2',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  choicePrimary: {
    backgroundColor: Palette.primary,
    borderColor: Palette.primary,
  },
  pressed: {
    opacity: 0.85,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#FFE8D5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPrimary: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  body: {
    flex: 1,
  },
  title: {
    color: Palette.dark,
    fontSize: 16,
    fontWeight: '900',
  },
  description: {
    color: Palette.textMuted,
    fontSize: 12,
    marginTop: 3,
  },
  textPrimary: {
    color: Palette.white,
  },
  textPrimaryMuted: {
    color: Palette.onPrimaryMuted,
  },
});
