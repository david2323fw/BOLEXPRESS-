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
  step: {
    color: Palette.primaryDark,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 18,
    marginBottom: 2,
  },
  provincialLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Palette.surfaceSoft,
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },
  provincialText: {
    flex: 1,
    color: Palette.primaryDark,
    fontSize: 13,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.8,
  },
  footerSpace: {
    height: 20,
  },
  footer: {
    textAlign: 'center',
    color: '#999999',
    fontSize: 11,
    marginTop: 25,
  },
});
