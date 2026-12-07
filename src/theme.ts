/**
 * Task 4 — Design token system
 *
 * One source of truth for every visual value in the app. Components import
 * from here instead of hardcoding hex codes, pixel sizes or font weights.
 */
import { Platform, TextStyle, ViewStyle } from 'react-native';

// ---------- Primitive palette (raw values, never used directly in components) ----------
const palette = {
  blue50: '#EFF6FF',
  blue500: '#3B82F6',
  blue600: '#2563EB',
  blue700: '#1D4ED8',
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray700: '#374151',
  gray900: '#111827',
  white: '#FFFFFF',
  black: '#000000',
  green500: '#22C55E',
  red500: '#EF4444',
  amber500: '#F59E0B',
} as const;

// ---------- Semantic colour tokens (what components use) ----------
export const colors = {
  primary: palette.blue600,
  primaryPressed: palette.blue700,
  primarySoft: palette.blue50,
  onPrimary: palette.white,

  background: palette.gray50,
  surface: palette.white,
  surfaceMuted: palette.gray100,
  border: palette.gray200,

  textPrimary: palette.gray900,
  textSecondary: palette.gray500,
  textMuted: palette.gray400,
  textInverse: palette.white,

  success: palette.green500,
  danger: palette.red500,
  warning: palette.amber500,

  shadow: palette.black,
} as const;

// ---------- Spacing scale (4-pt grid) ----------
export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

// ---------- Corner radii ----------
export const radii = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  pill: 999,
} as const;

// ---------- Typography ----------
export const fontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 28,
} as const;

export const fontWeights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const satisfies Record<string, TextStyle['fontWeight']>;

export const typography = {
  title: { fontSize: fontSizes.xxl, fontWeight: fontWeights.bold, color: colors.textPrimary },
  heading: { fontSize: fontSizes.xl, fontWeight: fontWeights.semibold, color: colors.textPrimary },
  subheading: { fontSize: fontSizes.lg, fontWeight: fontWeights.semibold, color: colors.textPrimary },
  body: { fontSize: fontSizes.md, fontWeight: fontWeights.regular, color: colors.textPrimary },
  caption: { fontSize: fontSizes.sm, fontWeight: fontWeights.regular, color: colors.textSecondary },
  label: { fontSize: fontSizes.md, fontWeight: fontWeights.semibold, color: colors.textInverse },
} as const satisfies Record<string, TextStyle>;

// ---------- Elevation (platform-aware shadows, see Task 3) ----------
type ElevationLevel = 'none' | 'low' | 'medium' | 'high';

const iosShadows: Record<ElevationLevel, ViewStyle> = {
  none: {},
  low: { shadowColor: colors.shadow, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.12, shadowRadius: 2 },
  medium: { shadowColor: colors.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8 },
  high: { shadowColor: colors.shadow, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.2, shadowRadius: 16 },
};

const androidElevation: Record<ElevationLevel, ViewStyle> = {
  none: { elevation: 0 },
  low: { elevation: 2 },
  medium: { elevation: 6 },
  high: { elevation: 12 },
};

const webShadows: Record<ElevationLevel, ViewStyle> = {
  none: {},
  low: { boxShadow: '0px 1px 2px rgba(0,0,0,0.12)' },
  medium: { boxShadow: '0px 4px 8px rgba(0,0,0,0.15)' },
  high: { boxShadow: '0px 10px 16px rgba(0,0,0,0.2)' },
};

export function elevation(level: ElevationLevel): ViewStyle {
  return Platform.select<ViewStyle>({
    ios: iosShadows[level],
    android: androidElevation[level],
    // Web/other: fall back to CSS box-shadow so the card still lifts off the page.
    default: webShadows[level],
  });
}

// ---------- Midsemester design (Task 2): dark palette sampled from the Figma frames ----------
export const midsemColors = {
  background: '#0C100F',
  summaryCard: '#273731',
  card: '#141B18',
  pill: '#3A4943',
  pillBorder: '#48544E',
  seeAllBg: '#1D2924',
  seeAllBorder: '#374D44',
  accent: '#6FCF97',
  text: '#FBF3EB',
  textDim: 'rgba(251,243,235,0.75)',
  backButton: 'rgba(113,107,84,0.85)',
  track: 'rgba(251,243,235,0.35)',
} as const;

export const midsemFonts = {
  regular: 'Outfit_400Regular',
  medium: 'Outfit_500Medium',
  semibold: 'Outfit_600SemiBold',
  bold: 'Outfit_700Bold',
} as const;

export const theme = { colors, spacing, radii, fontSizes, fontWeights, typography, elevation, midsemColors, midsemFonts } as const;
export type Theme = typeof theme;
export default theme;
