import { StyleSheet } from 'react-native';

import { Palette, WebTabBarSpace } from '@/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.white,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 35 + WebTabBarSpace,
  },
  emptyState: {
    color: Palette.textMuted,
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 28,
    paddingHorizontal: 15,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  modalCard: {
    maxHeight: '85%',
    minHeight: 280,
    backgroundColor: Palette.white,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 30,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  modalTitle: {
    color: Palette.dark,
    fontSize: 20,
    fontWeight: '900',
  },
  closeButton: {
    color: Palette.primary,
    fontSize: 14,
    fontWeight: '800',
    padding: 8,
  },
  profileField: {
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
    paddingVertical: 13,
  },
  profileLabel: {
    color: Palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  profileValue: {
    color: Palette.dark,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 5,
  },
  logoutButton: {
    backgroundColor: Palette.primary,
    minHeight: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    marginTop: 22,
  },
  logoutButtonText: {
    color: Palette.white,
    fontWeight: '900',
    fontSize: 14,
  },
});
