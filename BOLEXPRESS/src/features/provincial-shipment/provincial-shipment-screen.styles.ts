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
  provinceBadge: {
    alignSelf: 'center',
    textAlign: 'center',
    color: '#F07819',
    backgroundColor: '#FFF4EB',
    borderWidth: 1,
    borderColor: '#FFD6B8',
    borderRadius: 20,
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  submitButton: {
    height: 58,
    backgroundColor: Palette.accent,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    elevation: 3,
  },
  submitText: {
    color: Palette.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    color: '#999999',
    fontSize: 11,
    marginTop: 25,
  },
});
