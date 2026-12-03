import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: Palette.dark,
    marginTop: 18,
    marginBottom: 9,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: Palette.borderLight,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 15,
    backgroundColor: '#FAFAFA',
    color: '#222222',
  },
  multiline: {
    height: 95,
    paddingTop: 14,
    textAlignVertical: 'top',
  },
});
