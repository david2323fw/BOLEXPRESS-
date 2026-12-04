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
  chips: {
    gap: 8,
    paddingBottom: 16,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#F4F4F4',
  },
  chipActive: {
    backgroundColor: Palette.primary,
  },
  chipText: {
    color: Palette.text,
    fontSize: 13,
    fontWeight: '800',
  },
  chipTextActive: {
    color: Palette.white,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  basketSpace: {
    height: 80,
  },
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingVertical: 4,
    marginBottom: 4,
  },
  backText: {
    color: Palette.primary,
    fontSize: 13,
    fontWeight: '800',
  },
  step: {
    color: Palette.primaryDark,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 18,
  },
});
