import React, { createContext, useContext, useMemo } from 'react';
import type { PropsWithChildren } from 'react';
import { tokens, typography } from './tokens';

export type SemanticColors = {
  background: string;
  surface: string;
  surfaceRaised: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  primaryPressed: string;
  primaryText: string;
  danger: string;
  warning: string;
  success: string;
  info: string;
  overlay: string;
  disabled: string;
  disabledText: string;
};

export type AppTheme = {
  mode: 'light' | 'dark';
  color: SemanticColors;
  space: typeof tokens.space;
  radius: typeof tokens.radius;
  fontSize: typeof tokens.fontSize;
  lineHeight: typeof tokens.lineHeight;
  fontWeight: typeof tokens.fontWeight;
  borderWidth: typeof tokens.borderWidth;
  iconSize: typeof tokens.iconSize;
  touchTarget: typeof tokens.touchTarget;
  shadow: typeof tokens.shadow;
  typography: typeof typography;
};

export const lightTheme: AppTheme = {
  mode: 'light',
  color: {
    background: tokens.color.white,
    surface: tokens.color.gray50,
    surfaceRaised: tokens.color.white,
    text: tokens.color.black,
    textMuted: tokens.color.gray500,
    border: tokens.color.gray200,
    primary: tokens.color.indigo600,
    primaryPressed: tokens.color.indigo700,
    primaryText: tokens.color.white,
    danger: tokens.color.red600,
    warning: tokens.color.amber600,
    success: tokens.color.green600,
    info: tokens.color.blue600,
    overlay: tokens.color.overlay,
    disabled: tokens.color.gray100,
    disabledText: tokens.color.gray500
  },
  space: tokens.space,
  radius: tokens.radius,
  fontSize: tokens.fontSize,
  lineHeight: tokens.lineHeight,
  fontWeight: tokens.fontWeight,
  borderWidth: tokens.borderWidth,
  iconSize: tokens.iconSize,
  touchTarget: tokens.touchTarget,
  shadow: tokens.shadow,
  typography
};

export const darkTheme: AppTheme = {
  ...lightTheme,
  mode: 'dark',
  color: {
    ...lightTheme.color,
    background: '#121419',
    surface: '#1B1F27',
    surfaceRaised: '#242936',
    text: '#F8FAFC',
    textMuted: '#A7AFBD',
    border: '#3A4150',
    disabled: '#272C36',
    disabledText: '#7D8796'
  }
};

const ThemeContext = createContext<AppTheme>(lightTheme);

export type ThemeProviderProps = PropsWithChildren<{
  theme?: Partial<AppTheme>;
  mode?: AppTheme['mode'];
}>;

export function ThemeProvider({ children, mode = 'light', theme }: ThemeProviderProps) {
  const baseTheme = mode === 'dark' ? darkTheme : lightTheme;
  const value = useMemo<AppTheme>(
    () => ({
      ...baseTheme,
      ...theme,
      color: {
        ...baseTheme.color,
        ...theme?.color
      }
    }),
    [baseTheme, theme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
