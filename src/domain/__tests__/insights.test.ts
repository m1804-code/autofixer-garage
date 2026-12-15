import { describe, expect, it } from 'vitest';

import { insightsData } from '../../data';
import { pickInsight, preferredInsightIdsForCategory } from '../insights';

describe('pickInsight', () => {
  it('never repeats the previous insight when alternatives exist', () => {
    const insights = insightsData.insights;
    let previous = insights[0]!.id;

    for (let i = 0; i < 200; i += 1) {
      const next = pickInsight(insights, previous);
      expect(next.id).not.toBe(previous);
      previous = next.id;
    }
  });

  it('can reach every insight over time', () => {
    const insights = insightsData.insights;
    const seen = new Set<string>();

    let previous: string | null = null;
    for (let i = 0; i < 120; i += 1) {
      const next = pickInsight(insights, previous);
      seen.add(next.id);
      previous = next.id;
    }

    expect(seen.size).toBe(insights.length);
  });

  it('prefers an insight that matches the task it was opened from', () => {
    const insights = insightsData.insights;
    const preferred = preferredInsightIdsForCategory('oil');

    const next = pickInsight(insights, 'brakes-heat', () => 0, preferred);
    expect(next.id).toBe('oil-plan');

    const inspection = pickInsight(
      insights,
      null,
      () => 0.99,
      preferredInsightIdsForCategory('inspection'),
    );
    expect(['costs-march', 'battery-cold', 'tyre-pressure']).toContain(inspection.id);
  });

  it('falls back to another insight when the only matching one was just shown', () => {
    const insights = insightsData.insights;
    const next = pickInsight(insights, 'oil-plan', () => 0, preferredInsightIdsForCategory('oil'));

    expect(next.id).not.toBe('oil-plan');
  });

  it('uses the injected random source and handles a single insight', () => {
    const insights = insightsData.insights;
    const first = pickInsight(insights, null, () => 0);
    expect(first.id).toBe(insights[0]!.id);

    const last = pickInsight(insights, null, () => 0.999999);
    expect(last.id).toBe(insights[insights.length - 1]!.id);

    const onlyOne = pickInsight([insights[0]!], insights[0]!.id, () => 0.5);
    expect(onlyOne.id).toBe(insights[0]!.id);
  });

  it('throws on an empty list instead of returning undefined', () => {
    expect(() => pickInsight([], null)).toThrow(/empty/i);
  });
});
