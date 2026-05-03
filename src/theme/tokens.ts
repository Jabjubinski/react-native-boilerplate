import type { TextStyle, ViewStyle } from 'react-native';

export const tokens = {
  color: {
    white: '#FFFFFF',
    black: '#101114',
    gray50: '#F7F8FA',
    gray100: '#EEF0F3',
    gray200: '#DDE1E6',
    gray500: '#68707D',
    gray700: '#303640',
    indigo600: '#4F46E5',
    indigo700: '#4338CA',
    red600: '#DC2626',
    amber600: '#D97706',
    green600: '#16A34A',
    blue600: '#2563EB',
    overlay: 'rgba(16, 17, 20, 0.48)'
  },
  space: {
    none: 0,
    xxs: 2,
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    '2xl': 32,
    '3xl': 40
  },
  radius: {
    sm: 6,
    md: 10,
    lg: 16,
    xl: 24,
    pill: 999
  },
  fontSize: {
    display: 34,
    title: 24,
    subtitle: 20,
    body: 16,
    caption: 13,
    label: 14
  },
  lineHeight: {
    display: 41,
    title: 31,
    subtitle: 26,
    body: 22,
    caption: 18,
    label: 19
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700'
  },
  borderWidth: {
    hairline: 1,
    md: 2
  },
  iconSize: {
    sm: 16,
    md: 20,
    lg: 24,
    xl: 32
  },
  touchTarget: {
    min: 44
  },
  shadow: {
    none: {
      shadowColor: 'transparent',
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0
    },
    sm: {
      shadowColor: '#101114',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 3,
      elevation: 1
    },
    md: {
      shadowColor: '#101114',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 12,
      elevation: 4
    }
  } satisfies Record<string, ViewStyle>
} as const;

export type Space = keyof typeof tokens.space;
export type Radius = keyof typeof tokens.radius;

export type TextVariant =
  | 'display'
  | 'title'
  | 'subtitle'
  | 'body'
  | 'bodyStrong'
  | 'caption'
  | 'label';

export const typography: Record<TextVariant, TextStyle> = {
  display: {
    fontSize: tokens.fontSize.display,
    lineHeight: tokens.lineHeight.display,
    fontWeight: tokens.fontWeight.bold
  },
  title: {
    fontSize: tokens.fontSize.title,
    lineHeight: tokens.lineHeight.title,
    fontWeight: tokens.fontWeight.bold
  },
  subtitle: {
    fontSize: tokens.fontSize.subtitle,
    lineHeight: tokens.lineHeight.subtitle,
    fontWeight: tokens.fontWeight.semibold
  },
  body: {
    fontSize: tokens.fontSize.body,
    lineHeight: tokens.lineHeight.body,
    fontWeight: tokens.fontWeight.regular
  },
  bodyStrong: {
    fontSize: tokens.fontSize.body,
    lineHeight: tokens.lineHeight.body,
    fontWeight: tokens.fontWeight.semibold
  },
  caption: {
    fontSize: tokens.fontSize.caption,
    lineHeight: tokens.lineHeight.caption,
    fontWeight: tokens.fontWeight.regular
  },
  label: {
    fontSize: tokens.fontSize.label,
    lineHeight: tokens.lineHeight.label,
    fontWeight: tokens.fontWeight.semibold
  }
};
