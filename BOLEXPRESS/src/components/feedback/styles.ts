import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  toastArea: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 2000,
    alignItems: 'center',
    gap: 8,
  },
  toast: {
    width: '100%',
    maxWidth: 520,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 13,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  toastBody: {
    flex: 1,
  },
  toastTitle: {
    color: Palette.white,
    fontSize: 14,
    fontWeight: '900',
  },
  toastMessage: {
    color: Palette.white,
    fontSize: 13,
    lineHeight: 18,
  },
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  card: {
    width: '100%',
    maxWidth: 380,
    alignItems: 'center',
    backgroundColor: Palette.white,
    borderRadius: 24,
    padding: 24,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: {
    color: Palette.dark,
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
  },
  message: {
    color: Palette.textMuted,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 8,
  },
  actions: {
    alignSelf: 'stretch',
    gap: 8,
    marginTop: 20,
  },
  actionFilled: {
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionFilledLabel: {
    color: Palette.white,
    fontSize: 15,
    fontWeight: '900',
  },
  actionText: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionTextLabel: {
    color: Palette.textMuted,
    fontSize: 14,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.85,
  },
});
