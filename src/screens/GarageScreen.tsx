import { LockKeyhole } from 'lucide-react-native';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BackHandler,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { AssistantSheet } from '../components/AssistantSheet';
import { BrandHeader } from '../components/BrandHeader';
import { CarePlanSection } from '../components/CarePlanSection';
import { HeroCarCard } from '../components/HeroCarCard';
import { SpotlightCard } from '../components/SpotlightCard';
import { StickyAssistantCTA } from '../components/StickyAssistantCTA';
import { WebHomeIndicator, WebStatusBar } from '../components/WebChrome';
import { garageData, insightsData } from '../data';
import {
  applyCompletion,
  formatTodayLabel,
  getActiveTasks,
  getCompletedSummary,
  getDueInfo,
  getGreetingLine,
  getHealthScore,
  getSpotlightTask,
  sortTasks,
  type CareTaskView,
} from '../domain/garage';
import { pickInsight, preferredInsightIdsForCategory } from '../domain/insights';
import type { DueInfo, Insight } from '../domain/types';
import { haptics } from '../lib/haptics';
import { colors, fonts } from '../theme/tokens';

export function GarageScreen() {
  const insets = useSafeAreaInsets();
  const now = useMemo(() => new Date(), []);
  const [completedIds, setCompletedIds] = useState<ReadonlySet<string>>(() => new Set<string>());
  const [sheetOpen, setSheetOpen] = useState(false);
  const [insight, setInsight] = useState<Insight>(() => pickInsight(insightsData.insights, null));
  const [playToken, setPlayToken] = useState(0);
  const lastInsightIdRef = useRef<string | null>(null);

  const tasks: CareTaskView[] = useMemo(
    () => applyCompletion(garageData.tasks, completedIds),
    [completedIds],
  );
  const score = useMemo(() => getHealthScore(tasks), [tasks]);
  const spotlight = useMemo(() => getSpotlightTask(tasks), [tasks]);
  const orderedTasks = useMemo(() => sortTasks(tasks), [tasks]);
  const activeCount = useMemo(() => getActiveTasks(tasks).length, [tasks]);
  const completedSummary = useMemo(() => getCompletedSummary(tasks), [tasks]);
  const greeting = getGreetingLine(spotlight, activeCount, garageData.car.nickname, score);

  const dueById = useMemo(() => {
    return tasks.reduce<Record<string, DueInfo>>((acc, task) => {
      acc[task.id] = getDueInfo(task, garageData.car, now);
      return acc;
    }, {});
  }, [now, tasks]);

  const toggleTask = useCallback(
    (taskId: string) => {
      const wasDone = completedIds.has(taskId);
      if (wasDone) {
        haptics.toggle();
      } else {
        haptics.success();
      }
      setCompletedIds((previous) => {
        const next = new Set(previous);
        if (next.has(taskId)) {
          next.delete(taskId);
        } else {
          next.add(taskId);
        }
        return next;
      });
    },
    [completedIds],
  );

  const handleOpenAssistant = useCallback((preferredIds?: readonly string[]) => {
    const next = pickInsight(
      insightsData.insights,
      lastInsightIdRef.current,
      Math.random,
      preferredIds,
    );
    lastInsightIdRef.current = next.id;
    setInsight(next);
    setPlayToken((token) => token + 1);
    setSheetOpen(true);
    haptics.open();
  }, []);

  const handleCloseAssistant = useCallback(() => {
    setSheetOpen(false);
    haptics.close();
  }, []);

  const handleGestureDismiss = useCallback(() => {
    setSheetOpen(false);
  }, []);

  const handleShuffleInsight = useCallback(() => {
    const next = pickInsight(insightsData.insights, insight.id);
    lastInsightIdRef.current = next.id;
    setInsight(next);
    setPlayToken((token) => token + 1);
    haptics.select();
  }, [insight.id]);

  useEffect(() => {
    if (Platform.OS !== 'android' || !sheetOpen) {
      return undefined;
    }
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      handleCloseAssistant();
      return true;
    });
    return () => subscription.remove();
  }, [handleCloseAssistant, sheetOpen]);

  const topPadding = Platform.OS === 'web' ? 56 : Math.max(insets.top, 16) + 8;

  return (
    <View style={styles.root}>
      {Platform.OS === 'web' ? (
        <WebStatusBar />
      ) : (
        <LinearGradient
          pointerEvents="none"
          colors={[colors.canvas, colors.canvas, 'rgba(244, 240, 231, 0)']}
          locations={[0, 0.68, 1]}
          style={[styles.topFade, { height: Math.max(insets.top, 16) + 22 }]}
        />
      )}

      <View pointerEvents="none" style={styles.bgOrb} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: topPadding, paddingBottom: Platform.OS === 'web' ? 148 : 132 },
        ]}
        showsVerticalScrollIndicator={false}
        bounces
        testID="garage-scroll"
      >
        <Animated.View entering={FadeInDown.delay(10).duration(380)}>
          <BrandHeader initials={garageData.driver.initials} />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(40).duration(440)} style={styles.greeting}>
          <Text style={styles.dateLabel}>{formatTodayLabel(now)}</Text>
          <Text style={styles.hello}>Cześć, {garageData.driver.name}.</Text>
          <Text style={styles.subline}>{greeting}</Text>
        </Animated.View>

        <HeroCarCard car={garageData.car} score={score} />

        <SpotlightCard
          key={spotlight?.id ?? 'calm'}
          task={spotlight}
          due={spotlight ? dueById[spotlight.id] ?? null : null}
          onOpenAssistant={() =>
            handleOpenAssistant(
              spotlight ? preferredInsightIdsForCategory(spotlight.category) : undefined,
            )
          }
          onComplete={() => {
            if (spotlight) toggleTask(spotlight.id);
          }}
        />

        <CarePlanSection
          tasks={orderedTasks}
          dueById={dueById}
          completedSummary={completedSummary}
          onToggleTask={toggleTask}
        />

        <Animated.View entering={FadeInDown.delay(430).duration(420)} style={styles.privacyRow}>
          <LockKeyhole size={12} color={colors.inkMuted} strokeWidth={2.1} />
          <Text style={styles.privacyText}>Dane auta zostają na tym urządzeniu</Text>
        </Animated.View>
      </ScrollView>

      <StickyAssistantCTA onPress={() => handleOpenAssistant()} />

      <AssistantSheet
        open={sheetOpen}
        insight={insight}
        forecast={insightsData.forecast}
        playToken={playToken}
        onClose={handleCloseAssistant}
        onGestureDismiss={handleGestureDismiss}
        onShuffle={handleShuffleInsight}
      />

      <WebHomeIndicator />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.canvas,
    overflow: 'hidden',
  },
  topFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  bgOrb: {
    position: 'absolute',
    top: -118,
    right: -120,
    width: 310,
    height: 310,
    borderRadius: 155,
    backgroundColor: 'rgba(255, 90, 42, 0.055)',
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
  },
  greeting: {
    marginTop: 22,
  },
  dateLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 10,
    lineHeight: 13,
    letterSpacing: 1.45,
    color: colors.inkMuted,
  },
  hello: {
    marginTop: 8,
    fontFamily: fonts.display,
    fontSize: 33,
    lineHeight: 40,
    letterSpacing: -1.2,
    color: colors.ink,
  },
  subline: {
    marginTop: 4,
    fontFamily: fonts.body,
    fontSize: 14.5,
    lineHeight: 20,
    color: colors.inkSoft,
  },
  privacyRow: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  privacyText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    lineHeight: 14,
    color: colors.inkMuted,
    letterSpacing: 0.1,
  },
});
