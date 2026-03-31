/**
 * app/(tabs)/cards.tsx
 *
 * 스킬카드 화면.
 * - 전체 카드 그리드 (2열)
 * - 정렬: 레벨순 / 최신순
 * - 카드 탭 → 상세 모달 (같은 화면 내 state로 처리)
 *
 * TODO: MOCK_CARDS를 실제 API (useMyCards)로 교체.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Colors } from '@/constants/colors';
import { Spacing, BorderRadius, FontSize, FontWeight } from '@/constants/design-tokens';
import { MOCK_CARDS, sortCardsByLevel, sortCardsByDate } from '@/constants/mock-cards';
import type { MockSkillCard } from '@/constants/mock-cards';
import { SkillCard } from '@/components/cards/SkillCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_GAP = Spacing.md;
const CARD_WIDTH = (SCREEN_WIDTH - Spacing.lg * 2 - CARD_GAP) / 2;

type SortMode = 'level' | 'date';

const CATEGORY_LABEL: Record<string, string> = {
  vocabulary: '어휘',
  grammar: '문법',
  reading: '독해',
  business: '비즈니스',
};

const LEVEL_BORDER: Record<number, string> = {
  1: Colors.border,
  2: Colors.secondary,
  3: Colors.primary,
  4: Colors.accent,
  5: '#FFD700',
};

function StatBarLarge({ label, icon, value, max = 100, color }: {
  label: string;
  icon: string;
  value: number;
  max?: number;
  color: string;
}) {
  return (
    <View style={modalStyles.statBarRow}>
      <Text style={modalStyles.statBarIcon}>{icon}</Text>
      <Text style={modalStyles.statBarLabel}>{label}</Text>
      <View style={modalStyles.statBarTrack}>
        <View
          style={[
            modalStyles.statBarFill,
            { width: `${(value / max) * 100}%`, backgroundColor: color },
          ]}
        />
      </View>
      <Text style={[modalStyles.statBarValue, { color }]}>{value}</Text>
    </View>
  );
}

function CardDetailModal({
  card,
  onClose,
}: {
  card: MockSkillCard | null;
  onClose: () => void;
}) {
  if (!card) return null;

  const borderColor = LEVEL_BORDER[card.level] ?? Colors.border;

  return (
    <Modal
      visible={true}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={modalStyles.overlay}>
        <TouchableOpacity
          style={modalStyles.overlayTouch}
          activeOpacity={1}
          onPress={onClose}
        />
        <View style={[modalStyles.sheet, { borderColor }]}>
          <View style={modalStyles.handle} />

          <View style={[modalStyles.artArea, { backgroundColor: `${borderColor}12` }]}>
            <Text style={modalStyles.emoji}>{card.emoji}</Text>
            <Text style={modalStyles.starRating}>
              {'★'.repeat(card.level)}{'☆'.repeat(5 - card.level)}
            </Text>
          </View>

          <ScrollView contentContainerStyle={modalStyles.content}>
            <View style={modalStyles.nameRow}>
              <Text style={modalStyles.name}>{card.name}</Text>
              <Badge variant="level" value={card.level} />
            </View>

            <Text style={modalStyles.description}>{card.description}</Text>

            <View style={modalStyles.statsSection}>
              <Text style={modalStyles.statsTitle}>능력치</Text>
              <StatBarLarge label="공격력" icon="⚔️" value={card.power} color={Colors.danger} />
              <StatBarLarge label="방어력" icon="🛡️" value={card.defense} color={Colors.secondary} />
              <StatBarLarge label="숙련도" icon="📖" value={card.masteryRate} color={Colors.success} />
            </View>

            <Card style={modalStyles.infoCard}>
              <View style={modalStyles.infoRow}>
                <Text style={modalStyles.infoLabel}>카테고리</Text>
                <Badge variant="category" value={CATEGORY_LABEL[card.questionCategory] ?? card.questionCategory} />
              </View>
              <View style={modalStyles.infoRow}>
                <Text style={modalStyles.infoLabel}>획득일</Text>
                <Text style={modalStyles.infoValue}>{card.acquiredAt}</Text>
              </View>
            </Card>

            <Button
              label="닫기"
              variant="ghost"
              size="md"
              fullWidth
              onPress={onClose}
            />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'flex-end',
  },
  overlayTouch: {
    flex: 1,
  },
  sheet: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: BorderRadius.xxl,
    borderTopRightRadius: BorderRadius.xxl,
    borderTopWidth: 2,
    maxHeight: '85%',
    overflow: 'hidden',
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: 'center',
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  artArea: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxxl,
    gap: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  emoji: {
    fontSize: 80,
  },
  starRating: {
    fontSize: FontSize.lg,
    color: Colors.accent,
    letterSpacing: 2,
  },
  content: {
    padding: Spacing.xl,
    gap: Spacing.lg,
    paddingBottom: Spacing.xxxxl,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.black,
    color: Colors.text,
    letterSpacing: -0.3,
  },
  description: {
    fontSize: FontSize.base,
    color: Colors.textMuted,
    lineHeight: 22,
  },
  statsSection: {
    gap: Spacing.md,
  },
  statsTitle: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  statBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  statBarIcon: {
    fontSize: FontSize.lg,
    width: 24,
  },
  statBarLabel: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    width: 48,
  },
  statBarTrack: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  statBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  statBarValue: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.extrabold,
    width: 36,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  infoCard: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
  },
  infoValue: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
  },
});

export default function CardsScreen() {
  const [sortMode, setSortMode] = useState<SortMode>('level');
  const [selectedCard, setSelectedCard] = useState<MockSkillCard | null>(null);

  const sortedCards = sortMode === 'level' ? sortCardsByLevel(MOCK_CARDS) : sortCardsByDate(MOCK_CARDS);
  const maxLevelCard = sortCardsByLevel(MOCK_CARDS)[0];
  const uniqueCategories = new Set(MOCK_CARDS.map((c) => c.questionCategory)).size;

  return (
    <View style={styles.container}>
      {/* 컬렉션 요약 */}
      <View style={styles.header}>
        <View style={styles.summaryGrid}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{MOCK_CARDS.length}</Text>
            <Text style={styles.summaryLabel}>보유 카드</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: Colors.accent }]}>
              {maxLevelCard ? `Lv.${maxLevelCard.level}` : '-'}
            </Text>
            <Text style={styles.summaryLabel}>최고 레벨</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: Colors.success }]}>
              {maxLevelCard?.masteryRate ?? 0}%
            </Text>
            <Text style={styles.summaryLabel}>최고 숙련도</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: Colors.secondary }]}>
              {uniqueCategories}
            </Text>
            <Text style={styles.summaryLabel}>카테고리</Text>
          </View>
        </View>
      </View>

      {/* 정렬 토글 */}
      <View style={styles.sortRow}>
        <View style={styles.sortPill}>
          <TouchableOpacity
            style={[styles.sortBtn, sortMode === 'level' && styles.sortBtnActive]}
            onPress={() => setSortMode('level')}
          >
            <Text style={[styles.sortBtnText, sortMode === 'level' && styles.sortBtnTextActive]}>
              레벨순
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.sortBtn, sortMode === 'date' && styles.sortBtnActive]}
            onPress={() => setSortMode('date')}
          >
            <Text style={[styles.sortBtnText, sortMode === 'date' && styles.sortBtnTextActive]}>
              최신순
            </Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.cardCount}>{sortedCards.length}장</Text>
      </View>

      {/* 카드 그리드 */}
      <FlatList
        data={sortedCards}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.gridContent}
        renderItem={({ item }) => (
          <View style={{ width: CARD_WIDTH }}>
            <SkillCard card={item} onPress={setSelectedCard} />
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />

      {selectedCard && (
        <CardDetailModal card={selectedCard} onClose={() => setSelectedCard(null)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
  },
  summaryGrid: {
    flexDirection: 'row',
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  summaryValue: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.black,
    color: Colors.text,
    fontVariant: ['tabular-nums'],
  },
  summaryLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
  },
  summaryDivider: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.xs,
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  sortPill: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 3,
  },
  sortBtn: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  sortBtnActive: {
    backgroundColor: Colors.primary,
  },
  sortBtnText: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    fontWeight: FontWeight.semibold,
  },
  sortBtnTextActive: {
    color: Colors.text,
  },
  cardCount: {
    fontSize: FontSize.md,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
  },
  gridRow: {
    gap: CARD_GAP,
  },
  gridContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxxl,
    gap: CARD_GAP,
  },
});
