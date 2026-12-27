export type ThemeColors = {
  background: string;
  surface: string;
  surfaceMuted: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  text: string;
  muted: string;
  primary: string;
  primaryPressed: string;
  primarySoft: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  error: string;
  errorSoft: string;
  border: string;
  borderStrong: string;
  shadow: string;
};

export const lightColors: ThemeColors = {
  background: '#F8FAF6',
  surface: '#FFFFFF',
  surfaceMuted: '#EFF4ED',
  textPrimary: '#253329',
  textSecondary: '#58685D',
  textMuted: '#748478',
  text: '#253329',
  muted: '#58685D',
  primary: '#41694D',
  primaryPressed: '#31553D',
  primarySoft: '#E2EEE3',
  success: '#3B7954',
  successSoft: '#E4F2E8',
  warning: '#A6793D',
  warningSoft: '#FBF0DE',
  error: '#B9575C',
  errorSoft: '#FBEAED',
  border: '#DCE6DA',
  borderStrong: '#C9D9C8',
  shadow: 'rgba(30, 54, 36, 0.11)'
};

export const darkColors: ThemeColors = {
  background: '#111A15',
  surface: '#1B2820',
  surfaceMuted: '#27382C',
  textPrimary: '#F1F6EC',
  textSecondary: '#BCCBB9',
  textMuted: '#9CAF9D',
  text: '#F1F6EC',
  muted: '#BCCBB9',
  primary: '#B6D8AF',
  primaryPressed: '#9DC69B',
  primarySoft: '#304936',
  success: '#87C99A',
  successSoft: '#254332',
  warning: '#E6BC77',
  warningSoft: '#443724',
  error: '#E99398',
  errorSoft: '#492D32',
  border: '#344638',
  borderStrong: '#49624D',
  shadow: 'rgba(0, 0, 0, 0.3)'
};

export type ResolvedTheme = 'light' | 'dark';

export const colors = lightColors;

export function getThemeColors(theme: ResolvedTheme): ThemeColors {
  return theme === 'dark' ? darkColors : lightColors;
}
