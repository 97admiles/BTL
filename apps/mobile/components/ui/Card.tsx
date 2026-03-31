/**
 * components/ui/Card.tsx
 *
 * 글래스모피즘 라이트 서피스 카드.
 * rgba 화이트 보더로 깊이감. variant별 테두리 톤 변화.
 */

import React from 'react';
import { View, StyleSheet, type ViewProps } from 'react-native';
import { Colors } from '@/constants/colors';
import { BorderRadius, Shadow } from '@/constants/design-tokens';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'default' | 'highlight' | 'danger' | 'accent';
  padding?: number;
}

export function Card({
  children,
  variant = 'default',
  padding = 20,
  style,
  ...rest
}: CardProps) {
  return (
    <View
      style={[styles.base, variantStyles[variant], { padding }, style]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    ...Shadow.sm,
  },
});

const variantStyles = StyleSheet.create({
  default: {
    backgroundColor: Colors.surface,
    borderColor: Colors.glassBorder as string,
  },
  highlight: {
    backgroundColor: Colors.surfaceLight,
    borderColor: Colors.glassBorder as string,
  },
  danger: {
    backgroundColor: Colors.surface,
    borderColor: 'rgba(200,92,92,0.25)',
  },
  accent: {
    backgroundColor: Colors.surface,
    borderColor: 'rgba(212,168,83,0.25)',
  },
});
