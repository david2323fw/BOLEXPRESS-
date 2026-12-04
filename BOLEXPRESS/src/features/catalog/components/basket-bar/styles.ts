import { StyleSheet } from 'react-native';

import { Palette, WebTabBarSpace } from '@/constants/theme';

export const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 14 + WebTabBarSpace,
    maxWidth: 688,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Palette.dark,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  pressed: {
    opacity: 0.9,
  },
  count: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    color: Palette.white,
    fontSize: 14,
    fontWeight: '900',
  },
  body: {
    flex: 1,
  },
  title: {
    color: Palette.white,
    fontSize: 15,
    fontWeight: '900',
  },
  subtitle: {
    color: '#D7D7D7',
    fontSize: 12,
    marginTop: 2,
  },
});
