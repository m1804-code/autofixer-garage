import { ArrowUpRight, Check, CircleCheck, Sparkles } from 'lucide-react-native';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import type { CareTaskView } from '../domain/garage';
import type { DueInfo } from '../domain/types';
import { colors, fonts, radii, shadows } from '../theme/tokens';
import { taskVisuals } from '../theme/taskVisuals';
import { PressableScale } from './PressableScale';

interface SpotlightCardProps {
  task: CareTaskView | null;
  due: DueInfo | null;
  onOpenAssistant: () => void;
  onComplete: () => void;
}

interface Palette {
  background: string;
  foreground: string;
  muted: string;
  chipBackground: string;
  chipForeground: string;
  accentBackground: string;
  accentForeground: string;
  track: string;
  fill: string;
  outline: string;
  iconBackground: string;
  iconColor: string;
}

const darkPalette: Palette = {
  background: colors.forest,
  foreground: colors.cream,
  muted: 'rgba(248, 243, 232, 0.76)',
  chipBackground: 'rgba(217, 246, 90, 0.14)',
  chipForeground: colors.lime,
  accentBackground: colors.lime,
  accentForeground: colors.ink,
  track: 'rgba(248, 243, 232, 0.16)',
  fill: colors.lime,
  outline: 'rgba(248, 243, 232, 0.3)',
  iconBackground: 'rgba(248, 243, 232, 0.1)',
  iconColor: colors.lime,
};

const palettes: Record<'urgent' | 'planned' | 'calm', Palette> = {
  urgent: {
    background: colors.orange,
    foreground: '#17130F',
    muted: 'rgba(23, 19, 15, 0.78)',
    chipBackground: 'rgba(23, 19, 15, 0.1)',
    chipForeground: '#17130F',
    accentBackground: '#171B18',
    accentForeground: colors.cream,
    track: 'rgba(23, 19, 15, 0.16)',
    fill: '#171B18',
    outline: 'rgba(23, 19, 15, 0.28)',
    iconBackground: 'rgba(23, 19, 15, 0.1)',
    iconColor: '#17130F',
  },
  planned: darkPalette,
  calm: darkPalette,
};

export function SpotlightCard({ task, due, onOpenAssistant, onComplete }: SpotlightCardProps) {
  const variant = task === null ? 'calm' : task.priority >= 80 ? 'urgent' : 'planned';
  const palette = palettes[variant];
  const visual = task ? taskVisuals[task.category] : null;
  const TaskIcon = visual?.icon ?? CircleCheck;
  const tag = variant === 'urgent' ? 'WYMAGA UWAGI' : variant === 'planned' ? 'W PLANIE' : 'POD KONTROLĄ';

  const title = task?.title ?? 'Wszystko pod kontrolą.';
  const body = task
    ? task.spotlightText
    : 'Wszystkie sprawy z planu są odhaczone. Twój Golf jest gotowy na drogę.';

  const progress = due ? Math.max(0.05, Math.min(1, due.remainingFraction)) : 0;
  const fillProgress = useSharedValue(0);

  useEffect(() => {
    if (!task || !due) {
      fillProgress.value = 0;
      return;
    }
    fillProgress.value = 0;
    fillProgress.value = withTiming(progress, {
      duration: 700,
      easing: Easing.out(Easing.cubic),
    });
  }, [due, fillProgress, progress, task]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${fillProgress.value * 100}%`,
  }));

  return (
    <Animated.View
      key={task?.id ?? 'calm'}
      entering={FadeIn.duration(260)}
      style={[styles.card, { backgroundColor: palette.background }, shadows.card]}
      testID="spotlight-card"
    >
      <View style={styles.topRow}>
        <View style={[styles.tag, { backgroundColor: palette.chipBackground }]}>
          <View style={[styles.tagDot, { backgroundColor: palette.chipForeground }]} />
          <Text style={[styles.tagText, { color: palette.chipForeground }]}>{tag}</Text>
        </View>
        <View style={[styles.iconBubble, { backgroundColor: palette.iconBackground }]}>
          <TaskIcon size={18} color={palette.iconColor} strokeWidth={2.1} />
        </View>
      </View>

      <Text style={[styles.title, { color: palette.foreground }]}>{title}</Text>
      <Text style={[styles.body, { color: palette.muted }]}>{body}</Text>

      {task && due ? (
        <View style={styles.progressBlock}>
          <View style={styles.progressMeta}>
            <Text style={[styles.progressLabel, { color: palette.foreground }]}>
              {due.remainingLabel}
            </Text>
            <Text style={[styles.progressContext, { color: palette.muted }]}>
              {Math.round(due.remainingFraction * 100)}%
            </Text>
          </View>
          <View style={[styles.track, { backgroundColor: palette.track }]}>
            <Animated.View
              style={[styles.fill, { backgroundColor: palette.fill }, fillStyle]}
            />
          </View>
        </View>
      ) : null}

      <View style={styles.footer}>
        <PressableScale
          onPress={onOpenAssistant}
          style={[styles.cta, { backgroundColor: palette.accentBackground }]}
          accessibilityRole="button"
          accessibilityLabel={task ? `Zapytaj asystenta o sprawę: ${task.title}` : 'Zapytaj asystenta'}
          accessibilityHint="Otwiera panel ze wskazówką dopasowaną do tej sprawy i prognozą kosztów"
          testID="spotlight-assistant-button"
        >
          <Sparkles size={15} color={palette.accentForeground} strokeWidth={2.2} />
          <Text style={[styles.ctaText, { color: palette.accentForeground }]}>Zapytaj asystenta</Text>
          <ArrowUpRight size={16} color={palette.accentForeground} strokeWidth={2.2} />
        </PressableScale>

        {task ? (
          <PressableScale
            onPress={onComplete}
            style={[styles.doneButton, { borderColor: palette.outline }]}
            accessibilityRole="button"
            accessibilityLabel={`Oznacz „${task.title}” jako zrobione`}
            testID="spotlight-complete-button"
          >
            <Check size={15} color={palette.foreground} strokeWidth={2.5} />
            <Text style={[styles.doneText, { color: palette.foreground }]}>Zrobione</Text>
          </PressableScale>
        ) : null}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 14,
    borderRadius: radii.xl,
    padding: 18,
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 27,
    paddingHorizontal: 10,
    borderRadius: radii.pill,
  },
  tagDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  tagText: {
    fontFamily: fonts.bodyBold,
    fontSize: 9.5,
    letterSpacing: 1.4,
  },
  iconBubble: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginTop: 12,
    fontFamily: fonts.display,
    fontSize: 21,
    lineHeight: 27,
    letterSpacing: -0.45,
  },
  body: {
    marginTop: 6,
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 19.5,
  },
  progressBlock: {
    marginTop: 13,
  },
  progressMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 7,
  },
  progressLabel: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    lineHeight: 15,
  },
  progressContext: {
    fontFamily: fonts.bodyMedium,
    fontSize: 10.5,
    lineHeight: 13,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  track: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 2,
  },
  footer: {
    marginTop: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  cta: {
    height: 44,
    flex: 1,
    borderRadius: 22,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  ctaText: {
    fontFamily: fonts.display,
    fontSize: 12.5,
    lineHeight: 17,
    letterSpacing: -0.1,
  },
  doneButton: {
    height: 44,
    borderRadius: 22,
    borderWidth: 1.2,
    paddingHorizontal: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  doneText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    lineHeight: 16,
  },
});
