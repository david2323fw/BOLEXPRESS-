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
});
