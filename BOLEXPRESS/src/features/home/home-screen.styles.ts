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
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.primary,
    borderRadius: 22,
    padding: 18,
    marginBottom: 18,
  },
  heroBody: {
    flex: 1,
  },
  heroTitle: {
    color: Palette.white,
    fontSize: 18,
    fontWeight: '900',
  },
  heroText: {
    color: Palette.onPrimaryMuted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 6,
  },
  heroEmoji: {
    fontSize: 54,
    marginLeft: 10,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  action: {
    width: '48%',
    backgroundColor: '#FFF8F2',
    borderWidth: 1,
    borderColor: '#FFE0C2',
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
  },
  pressed: {
    opacity: 0.8,
  },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: '#FFE8D5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  actionTitle: {
    color: Palette.dark,
    fontSize: 15,
    fontWeight: '900',
  },
  actionText: {
    color: Palette.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  section: {
    color: Palette.primaryDark,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 8,
    marginBottom: 10,
  },
  rates: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  rate: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.border,
    borderRadius: 14,
    paddingVertical: 12,
  },
  rateEmoji: {
    fontSize: 26,
  },
  rateName: {
    color: Palette.dark,
    fontSize: 12,
    fontWeight: '900',
    marginTop: 4,
  },
  rateValue: {
    color: Palette.primary,
    fontSize: 13,
    fontWeight: '900',
    marginTop: 2,
  },
  empty: {
    color: Palette.textMuted,
    fontSize: 13,
    textAlign: 'center',
    paddingVertical: 20,
  },
});
