import { StyleSheet } from 'react-native';

import { Palette, WebTabBarSpace } from '@/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.white,
  },
  content: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 40 + WebTabBarSpace,
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Palette.white,
    fontSize: 28,
    fontWeight: '900',
  },
  identityBody: {
    flex: 1,
  },
  name: {
    color: Palette.dark,
    fontSize: 20,
    fontWeight: '900',
  },
  email: {
    color: Palette.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  stats: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  stat: {
    flex: 1,
    backgroundColor: Palette.surfaceSoft,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  statValue: {
    color: Palette.primaryDark,
    fontSize: 18,
    fontWeight: '900',
  },
  statLabel: {
    color: Palette.textMuted,
    fontSize: 11,
    marginTop: 2,
  },
  section: {
    color: Palette.primaryDark,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 4,
    marginBottom: 8,
  },
  fields: {
    borderWidth: 1,
    borderColor: Palette.border,
    borderRadius: 16,
    paddingHorizontal: 14,
    marginBottom: 20,
  },
  field: {
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
    paddingVertical: 12,
  },
  fieldLast: {
    borderBottomWidth: 0,
  },
  fieldLabel: {
    color: Palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
  fieldValue: {
    color: Palette.dark,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 4,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 50,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Palette.primary,
  },
  logoutText: {
    color: Palette.primary,
    fontSize: 14,
    fontWeight: '900',
  },
  pressed: {
    opacity: 0.8,
  },
});
