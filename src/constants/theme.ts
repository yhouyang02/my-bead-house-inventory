import { Platform } from 'react-native';

/**
 * App color tokens, with light and dark variants that follow the system setting.
 * accent: brand color; danger: out of stock and errors; success: stock in.
 */
export const Colors = {
  light: {
    text: '#1C1C1E',
    textSecondary: '#6B6F76',
    background: '#F5F5F7',
    card: '#FFFFFF',
    border: '#E4E4E8',
    backgroundElement: '#EDEDF0',
    backgroundSelected: '#E0E1E6',
    accent: '#4F5BD5',
    accentSoft: '#E8EAFB',
    success: '#2F9E6B',
    danger: '#E5484D',
  },
  dark: {
    text: '#F2F2F4',
    textSecondary: '#A1A5AC',
    background: '#0B0B0D',
    card: '#1A1A1D',
    border: '#2C2C30',
    backgroundElement: '#232327',
    backgroundSelected: '#2E3135',
    accent: '#8A93F0',
    accentSoft: '#262A4D',
    success: '#4CC38A',
    danger: '#FF6369',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: { sans: 'system-ui', rounded: 'ui-rounded', mono: 'ui-monospace' },
  default: { sans: 'normal', rounded: 'normal', mono: 'monospace' },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = {
  small: 8,
  medium: 14,
  large: 20,
} as const;

/** Approximate height of the native bottom tab bar, used as bottom padding. */
export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
