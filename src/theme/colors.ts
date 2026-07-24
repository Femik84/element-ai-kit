/**
 * Global color system for Elements AI Kit
 * Premium, minimal, AI-focused palette
 */

export const colors = {
  // Primary Brand
  primary: "#20A0FF", // Element Blue
  primaryLight: "#50B4FF", // Hover / Light
  primaryDark: "#0E7EEA", // Active / Dark

  // Accent
  accent: "#20A0FF",
  accentLight: "#7BC9FF",
  accentDark: "#006FDD",

  // Secondary
  secondary: "#6C63FF", // Modern Indigo
  secondaryLight: "#8B84FF",
  secondaryDark: "#4F46E5",

  // Backgrounds
  background: "#FFFFFF",
  surfaceLight: "#FAFCFF",
  surface: "#F4F8FC",
  surfaceDark: "#E8EEF5",

  // Borders
  border: "#DDE7F2",
  borderLight: "#EDF3F9",
  borderDark: "#C6D3E1",

  // Text
  textPrimary: "#162033",
  textSecondary: "#5E718D",
  textTertiary: "#94A3B8",
  textLight: "#FFFFFF",

  // Status
  success: "#22C55E",
  successLight: "#86EFAC",

  warning: "#F59E0B",
  warningLight: "#FCD34D",

  danger: "#EF4444",
  dangerLight: "#FCA5A5",

  info: "#20A0FF",
  infoLight: "#7BC9FF",

  // Neutral
  white: "#FFFFFF",
  black: "#000000",

  gray50: "#F8FAFC",
  gray100: "#F1F5F9",
  gray200: "#E2E8F0",
  gray300: "#CBD5E1",
  gray400: "#94A3B8",
  gray500: "#64748B",
  gray600: "#475569",
  gray700: "#334155",
  gray800: "#1E293B",
  gray900: "#0F172A",
};

export type ColorKey = keyof typeof colors;
