/**
 * components/battle/HPBar.tsx
 *
 * JRPG 레트로 스타일 HP 바.
 * 세그먼트 분할, 이중 테두리, 레벨 표시, HP 낮을 때 깜빡임.
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Platform } from 'react-native';
import { Colors } from '@/constants/colors';
import { FontSize, Spacing } from '@/constants/design-tokens';

interface HPBarProps {
  nickname: string;
  hp: number;
  maxHp: number;
  level?: number;
  isPlayer?: boolean;
}

const HP_SEGMENTS = 10;

function getHpColor(ratio: number): string {
  if (ratio > 0.5) return Colors.pixelGreen;
  if (ratio > 0.25) return Colors.pixelYellow;
  return Colors.pixelRed;
}

export function HPBar({ nickname, hp, maxHp, level = 5, isPlayer = false }: HPBarProps) {
  const ratio = Math.max(0, Math.min(hp / maxHp, 1));
  const color = getHpColor(ratio);
  const filledSegments = Math.ceil(ratio * HP_SEGMENTS);

  const flashAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (ratio > 0 && ratio <= 0.25) {
      const flash = Animated.loop(
        Animated.sequence([
          Animated.timing(flashAnim, { toValue: 0.3, duration: 300, useNativeDriver: true }),
          Animated.timing(flashAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
        ]),
      );
      flash.start();
      return () => flash.stop();
    }
    flashAnim.setValue(1);
  }, [ratio, flashAnim]);

  const isLow = ratio > 0 && ratio <= 0.25;

  return (
    <View style={[styles.outerBorder, isPlayer && styles.playerBorder]}>
      <View style={styles.innerBorder}>
        <View style={styles.header}>
          <Text style={styles.nickname}>{nickname}</Text>
          <Text style={styles.level}>Lv.{level}</Text>
        </View>

        <View style={styles.barRow}>
          <Text style={[styles.hpLabel, { color }]}>HP</Text>
          <Animated.View
            style={[styles.barTrack, { opacity: isLow ? flashAnim : 1 }]}
          >
            {Array.from({ length: HP_SEGMENTS }).map((_, i) => (
              <View
                key={i}
                style={[
                  styles.segment,
                  { backgroundColor: i < filledSegments ? color : Colors.pixelBorder },
                  i < HP_SEGMENTS - 1 && styles.segmentGap,
                ]}
              />
            ))}
          </Animated.View>
        </View>

        <Text style={[styles.hpNumbers, { color }]}>
          {hp} / {maxHp}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerBorder: {
    borderWidth: 2,
    borderColor: Colors.pixelBorder,
    backgroundColor: Colors.pixelBg,
  },
  playerBorder: {
    borderColor: Colors.primaryDark,
  },
  innerBorder: {
    borderWidth: 1,
    borderColor: '#444',
    margin: 2,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    gap: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nickname: {
    fontSize: FontSize.md,
    fontWeight: '800',
    color: Colors.text,
    letterSpacing: 0.5,
  },
  level: {
    fontSize: FontSize.xs,
    fontWeight: '700',
    color: Colors.textMuted,
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }),
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  hpLabel: {
    fontSize: FontSize.xs,
    fontWeight: '900',
    width: 18,
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }),
  },
  barTrack: {
    flex: 1,
    flexDirection: 'row',
    height: 10,
    backgroundColor: Colors.pixelBg,
    borderWidth: 1,
    borderColor: Colors.pixelBorder,
  },
  segment: {
    flex: 1,
    height: '100%',
  },
  segmentGap: {
    marginRight: 1,
  },
  hpNumbers: {
    fontSize: FontSize.xs,
    fontWeight: '800',
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }),
  },
});
