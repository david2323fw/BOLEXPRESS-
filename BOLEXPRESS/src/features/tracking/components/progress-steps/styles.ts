import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  step: {
    alignItems: 'center',
    gap: 6,
  },
  circle: {
    width: 27,
    height: 27,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleDone: {
    backgroundColor: Palette.success,
  },
  circleCurrent: {
    backgroundColor: Palette.primary,
  },
  circlePending: {
    backgroundColor: Palette.border,
  },
  label: {
    fontSize: 10,
    color: '#555555',
    fontWeight: '700',
  },
  line: {
    height: 3,
    flex: 1,
    marginHorizontal: 4,
    marginBottom: 18,
  },
  lineActive: {
    backgroundColor: Palette.success,
  },
  lineInactive: {
    backgroundColor: Palette.borderLight,
  },
});
