import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  searchBox: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.borderLight,
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: '#FAFAFA',
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 46,
    color: Palette.dark,
    fontSize: 14,
  },
  recommendations: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: Palette.borderLight,
    borderRadius: 12,
    overflow: 'hidden',
  },
  recommendation: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 11,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
    backgroundColor: Palette.white,
  },
  recommendationSelected: {
    backgroundColor: Palette.surfaceSoft,
  },
  pin: {
    fontSize: 14,
    marginRight: 9,
  },
  recommendationText: {
    color: Palette.dark,
    fontSize: 13,
    fontWeight: '600',
  },
  noResults: {
    color: Palette.textMuted,
    fontSize: 12,
    padding: 12,
  },
  mapHint: {
    color: Palette.textMuted,
    fontSize: 11,
    marginTop: 7,
  },
  selected: {
    color: Palette.success,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 8,
  },
});
