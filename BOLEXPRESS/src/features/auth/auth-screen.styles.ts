import { StyleSheet } from 'react-native';

import { Palette } from '@/constants/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.primary,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    minHeight: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  backText: {
    color: Palette.white,
    fontSize: 14,
    fontWeight: '800',
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 10,
  },
  brand: {
    color: Palette.white,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: -18,
  },
  slogan: {
    color: '#FFE6D2',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 4,
  },
  card: {
    width: '100%',
    maxWidth: 430,
    backgroundColor: Palette.white,
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingVertical: 22,
    borderWidth: 1,
    borderColor: '#FFD0A8',
    elevation: 5,
  },
  modeTabs: {
    flexDirection: 'row',
    backgroundColor: '#F4F4F4',
    borderRadius: 12,
    padding: 4,
    marginBottom: 18,
  },
  modeTab: {
    flex: 1,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
  },
  modeTabActive: {
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: '#FFE0C2',
  },
  modeText: {
    color: Palette.textMuted,
    fontSize: 13,
    fontWeight: '800',
  },
  modeTextActive: {
    color: Palette.primary,
  },
  title: {
    color: Palette.dark,
    fontSize: 20,
    fontWeight: '900',
  },
  subtitle: {
    color: Palette.textMuted,
    fontSize: 12,
    marginTop: 4,
    marginBottom: 16,
  },
  demoNotice: {
    color: '#8A5A32',
    backgroundColor: '#FFF4EB',
    borderRadius: 9,
    padding: 10,
    fontSize: 11,
    lineHeight: 16,
    marginBottom: 6,
  },
  label: {
    color: Palette.dark,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 7,
    marginTop: 10,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: Palette.borderLight,
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: '#FAFAFA',
    color: Palette.dark,
    fontSize: 14,
  },
  primaryButton: {
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.primary,
    borderRadius: 12,
    marginTop: 20,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  primaryButtonText: {
    color: Palette.white,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
});
