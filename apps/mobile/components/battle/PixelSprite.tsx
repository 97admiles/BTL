/**
 * components/battle/PixelSprite.tsx
 *
 * View 기반 픽셀아트 캐릭터 렌더러.
 * 외부 이미지 없이 2D 컬러 인덱스 배열로 8-bit RPG 캐릭터를 그린다.
 */

import React, { useEffect, useRef } from 'react';
import { View, Animated } from 'react-native';
import { Colors } from '@/constants/colors';

export type SpriteType = 'wizard' | 'dragon';

interface PixelSpriteProps {
  type: SpriteType;
  scale?: number;
  flipped?: boolean;
  animated?: boolean;
}

const PIXEL_SIZE = 4;

// 0 = transparent, 나머지는 palette 인덱스
const WIZARD_PALETTE: Record<number, string> = {
  1: '#1A1A2E',
  2: Colors.pixelPurple,
  3: Colors.pixelBlue,
  4: Colors.pixelYellow,
  5: '#FFD5B4',
  6: '#FFFFFF',
};

const WIZARD_SPRITE: number[][] = [
  [0, 0, 0, 0, 4, 4, 0, 0, 0, 0],
  [0, 0, 0, 2, 2, 2, 2, 0, 0, 0],
  [0, 0, 2, 2, 4, 4, 2, 2, 0, 0],
  [0, 2, 2, 2, 2, 2, 2, 2, 2, 0],
  [0, 0, 1, 5, 5, 5, 5, 1, 0, 0],
  [0, 0, 5, 1, 6, 5, 1, 6, 0, 0],
  [0, 0, 5, 5, 5, 5, 5, 5, 0, 0],
  [0, 0, 1, 5, 1, 1, 5, 1, 0, 0],
  [0, 1, 3, 3, 3, 3, 3, 3, 1, 0],
  [4, 1, 3, 2, 3, 3, 2, 3, 1, 0],
  [4, 0, 1, 3, 3, 3, 3, 1, 0, 0],
  [4, 0, 0, 3, 3, 3, 3, 0, 0, 0],
  [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
  [0, 0, 1, 1, 0, 0, 1, 1, 0, 0],
];

const DRAGON_PALETTE: Record<number, string> = {
  1: '#1A1A2E',
  2: Colors.pixelRed,
  3: Colors.pixelYellow,
  4: Colors.pixelGreen,
  5: '#FFFFFF',
  6: '#FF6B35',
};

const DRAGON_SPRITE: number[][] = [
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 0],
  [0, 0, 0, 2, 2, 0, 0, 0, 4, 4, 4, 0],
  [0, 0, 2, 2, 2, 2, 2, 0, 0, 4, 0, 0],
  [0, 0, 2, 5, 2, 2, 5, 2, 0, 0, 0, 0],
  [0, 0, 1, 2, 3, 3, 2, 1, 0, 0, 0, 0],
  [0, 0, 0, 2, 3, 3, 2, 0, 0, 0, 0, 0],
  [0, 4, 4, 2, 3, 3, 2, 2, 0, 0, 0, 0],
  [4, 4, 0, 2, 3, 3, 3, 2, 2, 0, 0, 0],
  [0, 0, 0, 2, 3, 3, 3, 2, 0, 0, 0, 0],
  [0, 0, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0],
  [0, 0, 0, 1, 0, 0, 0, 1, 2, 2, 0, 0],
  [0, 0, 1, 1, 0, 0, 1, 1, 0, 2, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 0],
];

const SPRITES: Record<SpriteType, { data: number[][]; palette: Record<number, string> }> = {
  wizard: { data: WIZARD_SPRITE, palette: WIZARD_PALETTE },
  dragon: { data: DRAGON_SPRITE, palette: DRAGON_PALETTE },
};

export const PixelSprite = React.memo(function PixelSprite({
  type,
  scale = 1,
  flipped = false,
  animated = true,
}: PixelSpriteProps) {
  const bobAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!animated) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bobAnim, {
          toValue: -4,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(bobAnim, {
          toValue: 0,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [animated, bobAnim]);

  const { data, palette } = SPRITES[type];
  const pxSize = PIXEL_SIZE * scale;

  return (
    <Animated.View
      style={{
        transform: flipped
          ? [{ translateY: bobAnim }, { scaleX: -1 }]
          : [{ translateY: bobAnim }],
      }}
    >
      {data.map((row, ri) => (
        <View key={ri} style={{ flexDirection: 'row' }}>
          {row.map((ci, col) => (
            <View
              key={col}
              style={{
                width: pxSize,
                height: pxSize,
                backgroundColor: ci === 0 ? 'transparent' : (palette[ci] ?? 'transparent'),
              }}
            />
          ))}
        </View>
      ))}
    </Animated.View>
  );
});
