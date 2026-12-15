import type { Insight, TaskCategory } from './types';

const PREFERRED_INSIGHT_IDS: Record<TaskCategory, readonly string[]> = {
  brakes: ['brakes-heat'],
  oil: ['oil-plan'],
  inspection: ['costs-march', 'battery-cold', 'tyre-pressure'],
  insurance: ['costs-march'],
};

/** Insights that fit the task the assistant was opened from. */
export function preferredInsightIdsForCategory(category: TaskCategory): readonly string[] {
  return PREFERRED_INSIGHT_IDS[category];
}

/**
 * Picks an insight and guarantees it differs from the previous one whenever
 * there is more than one candidate. When `preferredIds` are supplied (e.g. the
 * assistant was opened from the oil card), a matching candidate is preferred
 * while it is still a random draw. `random` is injectable for tests.
 */
export function pickInsight(
  insights: readonly Insight[],
  previousId: string | null,
  random: () => number = Math.random,
  preferredIds: readonly string[] = [],
): Insight {
  if (insights.length === 0) {
    throw new Error('Cannot pick an insight from an empty list.');
  }

  const candidates =
    insights.length > 1 && previousId !== null
      ? insights.filter((insight) => insight.id !== previousId)
      : insights;

  const preferredSet = new Set(preferredIds);
  const preferredCandidates =
    preferredIds.length > 0 ? candidates.filter((insight) => preferredSet.has(insight.id)) : [];
  const pool = preferredCandidates.length > 0 ? preferredCandidates : candidates;

  const index = Math.min(pool.length - 1, Math.floor(random() * pool.length));
  return pool[Math.max(0, index)]!;
}
