/**
 * Raw token values for places that can't read CSS variables
 * (next/og images, <meta name="theme-color">). Must mirror app/globals.css.
 */
export const tokens = {
  light: {
    background: "#fafaf9",
    foreground: "#0c0a09",
    mutedForeground: "#57534e",
    border: "#e2e0dd",
    accent: "#be185d",
  },
  dark: {
    background: "#0c0a09",
    foreground: "#fafaf9",
  },
  accentDecorative: "#ec4899",
} as const;
