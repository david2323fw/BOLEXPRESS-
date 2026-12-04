import { StyleSheet } from 'react-native';

import { MaxContentWidth, Palette, Spacing } from '@/constants/theme';

export const styles = StyleSheet.create({
  tabListContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: Spacing.three,
    alignItems: 'center',
  },
  innerContainer: {
    backgroundColor: Palette.primary,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.five,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    gap: Spacing.two,
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  pressable: {
    borderRadius: Spacing.three,
  },
  pressed: {
    opacity: 0.7,
  },
  tabButtonView: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
    backgroundColor: Palette.primary,
  },
  tabButtonViewFocused: {
    backgroundColor: Palette.white,
  },
  tabLabel: {
    color: Palette.white,
    fontWeight: 'bold',
  },
  tabLabelFocused: {
    color: Palette.primary,
  },
});
