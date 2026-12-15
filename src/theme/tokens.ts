import { Platform } from 'react-native';

export const colors = {
  canvas: '#F4F0E7',
  surface: '#FFFCF6',
  surfaceMuted: '#F8F4EA',
  card: '#FFFDF8',
  ink: '#121713',
  inkSoft: '#1C241F',
  inkMuted: '#687069',
  inkFaint: '#98A098',
  line: '#E4DDD0',
  lineStrong: '#D6CDBD',
  cream: '#F6F1E7',
  creamMuted: '#A9B2AB',
  lime: '#D8F25A',
  orange: '#FF5A2A',
  orangeDeep: '#E14618',
  orangeSoft: '#FFE4D8',
  forest: '#163D31',
  forestSoft: '#245B48',
  dark: '#121815',
  darkCard: '#121815',
  darkCardLine: '#243028',
  white: '#FFFFFF',
  backdrop: '#0B0F0C',
} as const;

export const fonts = {
  display: 'Sora_600SemiBold',
  displayBold: 'Sora_700Bold',
  displayMedium: 'Sora_500Medium',
  body: 'DMSans_400Regular',
  bodyMedium: 'DMSans_500Medium',
  bodySemiBold: 'DMSans_600SemiBold',
  bodyBold: 'DMSans_700Bold',
} as const;

export const radii = {
  sm: 12,
  md: 18,
  lg: 24,
  xl: 28,
  sheet: 34,
  pill: 999,
} as const;

export const spacing = {
  screenX: 20,
  xs: 6,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
} as const;

export const shadows = {
  card: Platform.select({
    ios: {
      shadowColor: '#1B211C',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.06,
      shadowRadius: 22,
    },
    android: { elevation: 2 },
    default: { boxShadow: '0 10px 24px rgba(27, 33, 28, 0.07)' },
  }),
  floating: Platform.select({
    ios: {
      shadowColor: '#0D120F',
      shadowOffset: { width: 0, height: 14 },
      shadowOpacity: 0.22,
      shadowRadius: 24,
    },
    android: { elevation: 10 },
    default: { boxShadow: '0 14px 30px rgba(13, 18, 15, 0.22)' },
  }),
  sheet: Platform.select({
    ios: {
      shadowColor: '#080B09',
      shadowOffset: { width: 0, height: -10 },
      shadowOpacity: 0.18,
      shadowRadius: 28,
    },
    android: { elevation: 24 },
    default: { boxShadow: '0 -10px 40px rgba(8, 11, 9, 0.2)' },
  }),
};
