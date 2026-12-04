import { StyleSheet } from 'react-native';

import { Palette, WebTabBarSpace } from '@/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.white,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 40 + WebTabBarSpace,
  },
  footer: {
    textAlign: 'center',
    color: '#999999',
    fontSize: 11,
    marginTop: 25,
  },
});
