// Color palette lifted from the Claude Design handoff (project/NOS Landing Page.dc.html)
export const colors = {
  // dark surfaces
  bgDarkest: "#0A0E17",
  bgDark2: "#0C111B",
  bgDarkCard: "#0F141E",
  bgDarkCard2: "#141A26",
  bgFooter: "#070A10",

  // dark borders
  borderDark: "#161C28",
  borderDark2: "#1A2030",
  borderDark3: "#232C3C",

  // dark text
  textMonoFaint: "#3E4A60",
  textMonoMid: "#5A667C",
  textGrayOnDark: "#8794A8",
  textGrayOnDark2: "#94A1B6",
  textLightBlue: "#6E9BF5",
  textHeadingAccentBlue: "#4476F0",
  white: "#fff",

  // light surfaces
  bgLight: "#F4F5F7",
  bgWhite: "#fff",
  bgLightBlueTint: "#EEF2FE",

  // light borders
  borderLight: "#E4E6EB",
  borderLight2: "#EEEFF2",

  // light text
  textHeading: "#14171D",
  textBody: "#6B7280",
  textBody2: "#5C6473",
  textFaint: "#9AA0AC",
  textFaint2: "#C2C8D2",
  textNumFaint: "#D6DAE2",
  textDangerBody: "#6B5658",

  // accents
  blue: "#2D5BFF",
  amber: "#E8A020",
  purple: "#9B7FF0",
  green: "#19BA82",
  red: "#E5484D",
} as const;

export const fonts = {
  sans: "'IBM Plex Sans', sans-serif",
  mono: "'IBM Plex Mono', monospace",
} as const;

export const layout = {
  maxWidth: 1180,
} as const;
