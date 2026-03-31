/**
 * components/ui/Card.tsx
 *
 * 서피스 카드 컨테이너 컴포넌트.
 * 앱 전반의 패널/카드 레이아웃에 사용.
 */

import React from 'react';
import { View, StyleSheet, type ViewProps } from 'react-native';
import { Colors } from '@/constants/colors';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'default' | 'highlight' | 'danger';
  padding?: number;
}

export function Card({ children, variant = 'default', padding = 16, style, ...rest }: CardProps) {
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
    borderRadius: 14,
    borderWidth: 1,
    // 약간의 그림자로 입체감
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
});

const variantStyles = StyleSheet.create({
  default: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
  },
  highlight: {
    backgroundColor: Colors.surfaceLight,
    borderColor: Colors.primary,
  },
  danger: {
    backgroundColor: Colors.surface,
    borderColor: Colors.danger,
  },
});
