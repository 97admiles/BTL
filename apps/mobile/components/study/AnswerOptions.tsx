import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { Colors } from '@/constants/colors';
import { Spacing, BorderRadius, FontSize, FontWeight } from '@/constants/design-tokens';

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

        let optionStyle: StyleProp<ViewStyle> = styles.optionDefault;
        let labelStyle: StyleProp<TextStyle> = styles.labelDefault;
        let indexStyle: StyleProp<ViewStyle> = styles.indexDefault;
        let indexTextColor: string = Colors.text;

        if (isAnswered) {
          if (isCorrect) {
            optionStyle = styles.optionCorrect;
            labelStyle = styles.labelCorrect;
            indexStyle = styles.indexCorrect;
            indexTextColor = '#0A0A16';
          } else if (isSelected && !isCorrect) {
            optionStyle = styles.optionWrong;
            labelStyle = styles.labelWrong;
            indexStyle = styles.indexWrong;
            indexTextColor = '#0A0A16';
          } else {
            optionStyle = styles.optionDimmed;
            labelStyle = styles.labelDimmed;
            indexStyle = styles.indexDimmed;
          }
        } else if (isSelected) {
          optionStyle = styles.optionSelected;
          indexStyle = styles.indexSelected;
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
              <Text style={[styles.indexText, { color: indexTextColor }]}>
                {isAnswered && isCorrect ? '✓' : OPTION_LABELS[index]}
              </Text>
            </View>
            <Text style={[styles.optionText, labelStyle]} numberOfLines={3}>
              {option}
            </Text>
            {isAnswered && isSelected && !isCorrect && (
              <Text style={styles.wrongIcon}>✗</Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.md,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
  },
  optionDefault: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
  },
  optionSelected: {
    backgroundColor: `${Colors.primary}18`,
    borderColor: Colors.primary,
  },
  optionCorrect: {
    backgroundColor: `${Colors.success}1A`,
    borderColor: Colors.success,
    borderWidth: 2,
  },
  optionWrong: {
    backgroundColor: `${Colors.danger}1A`,
    borderColor: Colors.danger,
    borderWidth: 2,
  },
  optionDimmed: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
    opacity: 0.4,
  },
  indexBubble: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexDefault: {
    backgroundColor: Colors.border,
  },
  indexSelected: {
    backgroundColor: Colors.primary,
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
    fontSize: FontSize.md,
    fontWeight: FontWeight.extrabold,
  },
  optionText: {
    flex: 1,
    fontSize: FontSize.base,
    lineHeight: 22,
  },
  labelDefault: {
    color: Colors.text,
  },
  labelCorrect: {
    color: Colors.success,
    fontWeight: FontWeight.semibold,
  },
  labelWrong: {
    color: Colors.danger,
  },
  labelDimmed: {
    color: Colors.textMuted,
  },
  wrongIcon: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.danger,
  },
});
