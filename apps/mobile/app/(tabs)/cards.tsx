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
import { MOCK_CARDS, sortCardsByLevel, sortCardsByDate } from '@/constants/mock-cards';
import type { MockSkillCard } from '@/constants/mock-cards';
import { SkillCard } from '@/components/cards/SkillCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 16 * 2 - 10) / 2;

type SortMode = 'level' | 'date';

const CATEGORY_LABEL: Record<string, string> = {
  vocabulary: '어휘',
  grammar: '문법',
  reading: '독해',
  business: '비즈니스',
};

function CardDetailModal({
  card,
  onClose,
}: {
  card: MockSkillCard | null;
  onClose: () => void;
}) {
  if (!card) return null;

  return (
    <Modal
      visible={true}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={modalStyles.overlay}>
        <View style={modalStyles.sheet}>
          {/* 캐릭터 영역 */}
          <View style={modalStyles.artArea}>
            <Text style={modalStyles.emoji}>{card.emoji}</Text>
          </View>

          <ScrollView contentContainerStyle={modalStyles.content}>
            <View style={modalStyles.nameRow}>
              <Text style={modalStyles.name}>{card.name}</Text>
              <Badge variant="level" value={card.level} />
            </View>

            <Text style={modalStyles.description}>{card.description}</Text>

            {/* 스탯 */}
            <View style={modalStyles.statsSection}>
              <Text style={modalStyles.statsTitle}>스탯</Text>
              <View style={modalStyles.statGrid}>
                <View style={modalStyles.statItem}>
                  <Text style={modalStyles.statIcon}>⚔️</Text>
                  <Text style={modalStyles.statValue}>{card.power}</Text>
                  <Text style={modalStyles.statLabel}>공격력</Text>
                </View>
                <View style={modalStyles.statItem}>
                  <Text style={modalStyles.statIcon}>🛡️</Text>
                  <Text style={modalStyles.statValue}>{card.defense}</Text>
                  <Text style={modalStyles.statLabel}>방어력</Text>
                </View>
                <View style={modalStyles.statItem}>
                  <Text style={modalStyles.statIcon}>📖</Text>
                  <Text style={[modalStyles.statValue, { color: Colors.success }]}>
                    {card.masteryRate}%
                  </Text>
                  <Text style={modalStyles.statLabel}>숙련도</Text>
                </View>
              </View>
            </View>

            {/* 학습 정보 */}
            <Card style={modalStyles.infoCard}>
              <View style={modalStyles.infoRow}>
                <Text style={modalStyles.infoLabel}>카테고리</Text>
                <Badge variant="category" value={CATEGORY_LABEL[card.questionCategory] ?? card.questionCategory} />
              </View>
              <View style={modalStyles.infoRow}>
                <Text style={modalStyles.infoLabel}>획득일</Text>
                <Text style={modalStyles.infoValue}>{card.acquiredAt}</Text>
              </View>
              <View style={modalStyles.infoRow}>
                <Text style={modalStyles.infoLabel}>카드 등급</Text>
                <Text style={[modalStyles.infoValue, { color: Colors.accent }]}>
                  {'★'.repeat(card.level)}{'☆'.repeat(5 - card.level)}
                </Text>
              </View>
            </Card>

            <Button
              label="닫기"
              variant="ghost"
              size="md"
              fullWidth
              onPress={onClose}
              style={{ marginTop: 8 }}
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
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderColor: Colors.border,
    maxHeight: '85%',
    overflow: 'hidden',
  },
  artArea: {
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  emoji: {
    fontSize: 72,
  },
  content: {
    padding: 20,
    gap: 14,
    paddingBottom: 40,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.text,
  },
  description: {
    fontSize: 14,
    color: Colors.textMuted,
    lineHeight: 21,
  },
  statsSection: {
    gap: 10,
  },
  statsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
  },
  statGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  statItem: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statIcon: {
    fontSize: 20,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '900',
    color: Colors.text,
    fontVariant: ['tabular-nums'],
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  infoCard: {
    padding: 14,
    gap: 10,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
  },
});

export default function CardsScreen() {
  const [sortMode, setSortMode] = useState<SortMode>('level');
  const [selectedCard, setSelectedCard] = useState<MockSkillCard | null>(null);

  const sortedCards = sortMode === 'level' ? sortCardsByLevel(MOCK_CARDS) : sortCardsByDate(MOCK_CARDS);
  const maxLevelCard = sortCardsByLevel(MOCK_CARDS)[0];

  return (
    <View style={styles.container}>
      {/* 요약 헤더 */}
      <View style={styles.header}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{MOCK_CARDS.length}</Text>
          <Text style={styles.summaryLabel}>보유 카드</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryValue, { color: Colors.accent }]}>
            {maxLevelCard ? `Lv.${maxLevelCard.level}` : '-'}
          </Text>
          <Text style={styles.summaryLabel}>최고 레벨</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryItem}>
          <Text style={[styles.summaryValue, { color: Colors.success }]}>
            {maxLevelCard?.masteryRate ?? 0}%
          </Text>
          <Text style={styles.summaryLabel}>최고 숙련도</Text>
        </View>
      </View>

      {/* 정렬 토글 */}
      <View style={styles.sortRow}>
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

      {/* 카드 상세 모달 */}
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
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: '900',
    color: Colors.text,
    fontVariant: ['tabular-nums'],
  },
  summaryLabel: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  divider: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: 4,
  },
  sortRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  sortBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sortBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  sortBtnText: {
    fontSize: 13,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  sortBtnTextActive: {
    color: Colors.text,
  },
  gridRow: {
    gap: 10,
  },
  gridContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
    gap: 10,
  },
});
