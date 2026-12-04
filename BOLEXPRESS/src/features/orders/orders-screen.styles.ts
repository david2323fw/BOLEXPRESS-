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
  segment: {
    flexDirection: 'row',
    backgroundColor: '#F4F4F4',
    borderRadius: 14,
    padding: 4,
    marginBottom: 16,
  },
  segmentButton: {
    flex: 1,
    height: 40,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentActive: {
    backgroundColor: Palette.white,
  },
  segmentText: {
    color: Palette.textMuted,
    fontSize: 13,
    fontWeight: '800',
  },
  segmentTextActive: {
    color: Palette.primary,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyEmoji: {
    fontSize: 54,
  },
  emptyTitle: {
    color: Palette.dark,
    fontSize: 17,
    fontWeight: '900',
    marginTop: 10,
  },
  emptyText: {
    color: Palette.textMuted,
    fontSize: 13,
    marginTop: 4,
  },
  emptyButton: {
    marginTop: 18,
    backgroundColor: Palette.primary,
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingVertical: 13,
  },
  emptyButtonText: {
    color: Palette.white,
    fontSize: 13,
    fontWeight: '900',
  },
});
