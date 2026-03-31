/**
 * constants/colors.ts
 *
 * BattleLearn 앱 공통 컬러 팔레트.
 * 모든 화면은 이 상수만 참조한다 — 하드코딩된 hex 값 금지.
 */

export const Colors = {
  primary: '#6C5CE7', // 보라색 (메인 브랜드)
  secondary: '#00CEC9', // 청록색 (보조)
  accent: '#FDCB6E', // 골드 (보상/티어)
  danger: '#E17055', // 빨강 (오답/긴급)
  success: '#00B894', // 초록 (정답/성공)
  background: '#0F0F1A', // 다크 배경
  surface: '#1A1A2E', // 카드 배경
  surfaceLight: '#16213E', // 약간 밝은 서피스
  text: '#FFFFFF', // 흰색 텍스트
  textMuted: '#A0A0B0', // 흐린 텍스트
  border: '#2A2A4A', // 테두리
} as const;

export type ColorKey = keyof typeof Colors;
