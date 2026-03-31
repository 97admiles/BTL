/**
 * constants/colors.ts
 *
 * BattleLearn 앱 공통 컬러 팔레트.
 * 네이비/인디고 기반 다크 테마. 포인트 컬러는 블루바이올렛 + 웜골드로 절제.
 * 모든 화면은 이 상수만 참조한다 — 하드코딩된 hex 값 금지.
 */

export const Colors = {
  primary: '#5B6CF0',
  primaryLight: '#7E8DF5',
  primaryDark: '#4A58D0',

  secondary: '#3BC4A1',
  secondaryLight: '#5DD4B5',

  accent: '#D4A853',
  accentLight: '#E2C070',

  danger: '#C85C5C',
  dangerLight: '#D88080',
  success: '#3DD68C',
  successLight: '#6AE4A8',

  background: '#080B14',
  surface: '#0F1423',
  surfaceLight: '#151C30',
  surfaceElevated: '#1C2438',

  text: '#EAEDF3',
  textSecondary: '#A0A8BE',
  textMuted: '#5C6478',

  border: '#1C2438',
  borderLight: '#283248',

  glass: 'rgba(255,255,255,0.03)',
  glassBorder: 'rgba(255,255,255,0.07)',
  glassLight: 'rgba(255,255,255,0.05)',

  pixelGreen: '#4ADE80',
  pixelRed: '#F87171',
  pixelBlue: '#60A5FA',
  pixelYellow: '#FBBF24',
  pixelPurple: '#A78BFA',
  pixelCyan: '#22D3EE',
  pixelBg: '#0D1117',
  pixelBorder: '#30363D',
} as const;

export type ColorKey = keyof typeof Colors;
