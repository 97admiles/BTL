/**
 * components/ui/Button.tsx
 *
 * 프리미엄 버튼. primary에 상단 하이라이트 오버레이, press 시 scale 애니메이션.
 */

import React, { useRef } from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  ActivityIndicator,
  Animated,
  type TouchableOpacityProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { Colors } from '@/constants/colors';
import { BorderRadius, FontSize, FontWeight, Spacing } from '@/constants/design-tokens';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: string;
}

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  icon,
  disabled,
  style,
  ...rest
}: ButtonProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const isDisabled = disabled || loading;

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const wrapperStyle: StyleProp<ViewStyle> = [
    fullWidth ? { width: '100%' } : undefined,
    { transform: [{ scale: scaleAnim }] },
  ];

  return (
    <Animated.View style={wrapperStyle}>
      <TouchableOpacity
        style={[
          styles.base,
          variantMap[variant],
          sizeMap[size],
          fullWidth && styles.fullWidth,
          isDisabled && styles.disabled,
          style,
        ]}
        disabled={isDisabled}
        activeOpacity={0.85}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        {...rest}
      >
        {variant === 'primary' && <View style={styles.highlight} />}
        {loading ? (
          <ActivityIndicator
            color={variant === 'ghost' ? Colors.textSecondary : Colors.text}
            size="small"
          />
        ) : (
          <View style={styles.content}>
            {icon && <Text style={[styles.icon, iconMap[size]]}>{icon}</Text>}
            <Text
              style={[
                styles.label,
                labelMap[size],
                variant === 'ghost' && styles.labelGhost,
                variant === 'secondary' && styles.labelSecondary,
              ]}
            >
              {label}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  fullWidth: { width: '100%' },
  highlight: {
    ...StyleSheet.absoluteFillObject,
    bottom: '50%',
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    zIndex: 1,
  },
  icon: {},
  label: {
    fontWeight: FontWeight.semibold,
    color: Colors.text,
    letterSpacing: 0.2,
  },
  labelGhost: { color: Colors.textSecondary },
  labelSecondary: { color: Colors.text },
  disabled: { opacity: 0.4 },
});

const variantMap = StyleSheet.create({
  primary: { backgroundColor: Colors.primary },
  secondary: {
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  danger: { backgroundColor: Colors.danger },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
});

const sizeMap = StyleSheet.create({
  sm: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm + 2, minHeight: 36 },
  md: { paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md + 2, minHeight: 48 },
  lg: { paddingHorizontal: Spacing.xxl, paddingVertical: Spacing.lg, minHeight: 54 },
});

const labelMap = StyleSheet.create({
  sm: { fontSize: FontSize.md },
  md: { fontSize: FontSize.base },
  lg: { fontSize: FontSize.lg },
});

const iconMap = StyleSheet.create({
  sm: { fontSize: 14 },
  md: { fontSize: 16 },
  lg: { fontSize: 18 },
});
