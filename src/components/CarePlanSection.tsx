import { Check } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, LinearTransition } from 'react-native-reanimated';

import type { CareTaskView } from '../domain/garage';
import type { DueInfo } from '../domain/types';
import { colors, fonts, radii, shadows } from '../theme/tokens';
import { taskVisuals } from '../theme/taskVisuals';
import { PressableScale } from './PressableScale';

interface CarePlanSectionProps {
  tasks: CareTaskView[];
  dueById: Record<string, DueInfo>;
  completedSummary: string;
  onToggleTask: (taskId: string) => void;
}

function getDueBadge(task: CareTaskView, due: DueInfo): string {
  if (task.done) return 'Gotowe';
  if (task.due.kind === 'km') return `za ${due.label}`;
  if ((due.daysLeft ?? 1) < 0) return due.label;
  if (due.daysLeft === 0) return 'dziś';
  return `za ${due.label}`;
}

export function CarePlanSection({
  tasks,
  dueById,
  completedSummary,
  onToggleTask,
}: CarePlanSectionProps) {
  return (
    <View style={styles.section}>
      <Animated.View
        entering={FadeInDown.delay(180).duration(420)}
        style={styles.headerRow}
      >
        <Text style={styles.heading}>Plan opieki</Text>
        <Text style={styles.counter} accessibilityLiveRegion="polite">
          {completedSummary}
        </Text>
      </Animated.View>

      <View style={styles.list}>
        {tasks.map((task, index) => {
          const due = dueById[task.id]!;
          const visual = taskVisuals[task.category];
          const Icon = visual.icon;
          const urgent = task.priority >= 80 && !task.done;

          return (
            <Animated.View
              key={task.id}
              layout={LinearTransition.springify().damping(19).stiffness(150)}
              entering={FadeInDown.delay(230 + index * 45).duration(420)}
            >
              <PressableScale
                onPress={() => onToggleTask(task.id)}
                pressedScale={0.98}
                style={[styles.row, task.done && styles.rowDone]}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: task.done }}
                accessibilityLabel={`${task.title}, ${task.subtitle}, ${getDueBadge(task, due)}`}
                accessibilityHint={
                  task.done ? 'Dotknij, aby przywrócić do planu' : 'Dotknij, aby oznaczyć jako zrobione'
                }
              >
                <View
                  style={[
                    styles.iconWrap,
                    { backgroundColor: task.done ? '#EDE7DB' : visual.iconBackground },
                  ]}
                >
                  <Icon
                    size={19}
                    color={task.done ? colors.inkMuted : visual.iconColor}
                    strokeWidth={2.1}
                  />
                </View>

                <View style={styles.copy}>
                  <Text
                    style={[styles.title, task.done && styles.titleDone]}
                    numberOfLines={1}
                  >
                    {task.title}
                  </Text>
                  <Text style={styles.subtitle} numberOfLines={1}>
                    {task.done ? 'Odhaczone w planie' : task.subtitle}
                  </Text>
                </View>

                <View style={styles.meta}>
                  <Text
                    style={[
                      styles.dueBadge,
                      urgent && styles.dueBadgeUrgent,
                      task.done && styles.dueBadgeDone,
                    ]}
                    numberOfLines={1}
                  >
                    {getDueBadge(task, due)}
                  </Text>
                  <View style={[styles.check, task.done && styles.checkDone]}>
                    {task.done ? <Check size={14} color={colors.cream} strokeWidth={3} /> : null}
                  </View>
                </View>
              </PressableScale>
            </Animated.View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
    marginBottom: 11,
  },
  heading: {
    fontFamily: fonts.display,
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.5,
    color: colors.ink,
  },
  counter: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.inkMuted,
  },
  list: {
    gap: 9,
  },
  row: {
    minHeight: 68,
    backgroundColor: colors.card,
    borderRadius: radii.lg - 2,
    borderWidth: 1,
    borderColor: 'rgba(228, 221, 208, 0.75)',
    paddingHorizontal: 13,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    ...shadows.card,
  },
  rowDone: {
    backgroundColor: colors.surfaceMuted,
    borderColor: colors.line,
    shadowOpacity: 0,
    elevation: 0,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 14.5,
    lineHeight: 19,
    letterSpacing: -0.1,
    color: colors.ink,
  },
  titleDone: {
    color: colors.inkMuted,
    textDecorationLine: 'line-through',
  },
  subtitle: {
    marginTop: 2,
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 16,
    color: colors.inkMuted,
  },
  meta: {
    alignItems: 'flex-end',
    gap: 7,
  },
  dueBadge: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 11.5,
    lineHeight: 15,
    color: colors.inkSoft,
    letterSpacing: 0.1,
  },
  dueBadgeUrgent: {
    color: colors.orangeDeep,
  },
  dueBadgeDone: {
    color: colors.forest,
  },
  check: {
    width: 25,
    height: 25,
    borderRadius: 13,
    borderWidth: 1.6,
    borderColor: colors.lineStrong,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  checkDone: {
    backgroundColor: colors.forest,
    borderColor: colors.forest,
  },
});
