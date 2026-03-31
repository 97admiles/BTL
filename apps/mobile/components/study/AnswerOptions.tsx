/**
 * components/study/AnswerOptions.tsx
 *
 * 4지선다 보기 선택 컴포넌트.
 * 선택 전: 기본 스타일
 * 선택 후: 정답(초록)/오답(빨강) + 정답 강조
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';

interface AnswerOptionsProps {
  options: string[];
  correctIndex: number;
  selectedIndex: number | null;
  onSelect: (index: number) => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export function AnswerOptions({
  options,
  correctIndex,
  selectedIndex,
  onSelect,
}: AnswerOptionsProps) {
  const isAnswered = selectedIndex !== null;

  return (
    <View style={styles.container}>
      {options.map((option, index) => {
        const isSelected = selectedIndex === index;
        const isCorrect = index === correctIndex;

        // 정답 발표 후 상태 결정
        let optionStyle = styles.optionDefault;
        let labelStyle = styles.labelDefault;
        let indexStyle = styles.indexDefault;

        if (isAnswered) {
          if (isCorrect) {
            optionStyle = styles.optionCorrect;
            labelStyle = styles.labelCorrect;
            indexStyle = styles.indexCorrect;
          } else if (isSelected && !isCorrect) {
            optionStyle = styles.optionWrong;
            labelStyle = styles.labelWrong;
            indexStyle = styles.indexWrong;
          } else {
            optionStyle = styles.optionDimmed;
            labelStyle = styles.labelDimmed;
            indexStyle = styles.indexDimmed;
          }
        } else if (isSelected) {
          optionStyle = styles.optionSelected;
        }

        return (
          <TouchableOpacity
            key={index}
            style={[styles.option, optionStyle]}
            onPress={() => !isAnswered && onSelect(index)}
            disabled={isAnswered}
            activeOpacity={0.8}
          >
            <View style={[styles.indexBubble, indexStyle]}>
              <Text style={[styles.indexText, isAnswered && isCorrect && styles.indexTextDark]}>
                {isAnswered && isCorrect ? '✓' : OPTION_LABELS[index]}
              </Text>
            </View>
            <Text style={[styles.optionText, labelStyle]} numberOfLines={3}>
              {option}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  optionDefault: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
  },
  optionSelected: {
    backgroundColor: `${Colors.primary}22`,
    borderColor: Colors.primary,
  },
  optionCorrect: {
    backgroundColor: `${Colors.success}22`,
    borderColor: Colors.success,
  },
  optionWrong: {
    backgroundColor: `${Colors.danger}22`,
    borderColor: Colors.danger,
  },
  optionDimmed: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
    opacity: 0.5,
  },
  // 인덱스 버블
  indexBubble: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexDefault: {
    backgroundColor: Colors.border,
  },
  indexCorrect: {
    backgroundColor: Colors.success,
  },
  indexWrong: {
    backgroundColor: Colors.danger,
  },
  indexDimmed: {
    backgroundColor: Colors.border,
  },
  indexText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.text,
  },
  indexTextDark: {
    color: Colors.background,
  },
  // 텍스트
  optionText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  labelDefault: {
    color: Colors.text,
  },
  labelCorrect: {
    color: Colors.success,
    fontWeight: '600',
  },
  labelWrong: {
    color: Colors.danger,
  },
  labelDimmed: {
    color: Colors.textMuted,
  },
});
