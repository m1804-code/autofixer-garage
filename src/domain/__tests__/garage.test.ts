import { describe, expect, it } from 'vitest';

import { garageData } from '../../data';
import {
  applyCompletion,
  daysBetween,
  formatDatePl,
  formatKm,
  formatTodayLabel,
  getActiveTasks,
  getCompletedSummary,
  getDueInfo,
  getGreetingLine,
  getHealthScore,
  getScoreTone,
  getSpotlightTask,
  sortTasks,
} from '../garage';

const NOW = new Date(2026, 11, 15, 9, 0, 0); // 15.12.2026

describe('garage selectors', () => {
  it('derives a full health score and drops it for every open item', () => {
    const tasks = applyCompletion(garageData.tasks, new Set());
    expect(getHealthScore(tasks)).toBe(84);

    const afterBrakes = applyCompletion(garageData.tasks, new Set(['brakes-front']));
    expect(getHealthScore(afterBrakes)).toBe(92);

    const allDone = applyCompletion(
      garageData.tasks,
      new Set(garageData.tasks.map((task) => task.id)),
    );
    expect(getHealthScore(allDone)).toBe(100);
  });

  it('puts the most important open task in the spotlight and moves on once done', () => {
    const initial = applyCompletion(garageData.tasks, new Set());
    expect(getSpotlightTask(initial)?.id).toBe('brakes-front');

    const afterBrakes = applyCompletion(garageData.tasks, new Set(['brakes-front']));
    expect(getSpotlightTask(afterBrakes)?.id).toBe('oil-engine');

    const afterOil = applyCompletion(garageData.tasks, new Set(['brakes-front', 'oil-engine']));
    expect(getSpotlightTask(afterOil)?.id).toBe('insurance');
  });

  it('returns no spotlight and a calm greeting when everything is done', () => {
    const allDone = applyCompletion(
      garageData.tasks,
      new Set(garageData.tasks.map((task) => task.id)),
    );
    expect(getSpotlightTask(allDone)).toBeNull();
    expect(getActiveTasks(allDone)).toHaveLength(0);
    expect(getGreetingLine(null, 0, 'Golf', 100)).toContain('Wszystko pod kontrolą');
    expect(getGreetingLine(getSpotlightTask(applyCompletion(garageData.tasks, new Set())), 4, 'Golf', 84)).toContain('jedną rzecz');
    const afterBrakes = applyCompletion(garageData.tasks, new Set(['brakes-front']));
    expect(getGreetingLine(getSpotlightTask(afterBrakes), 3, 'Golf', getHealthScore(afterBrakes))).toContain('świetnej formie');
  });

  it('computes remaining kilometres and service-life fraction', () => {
    const brakes = garageData.tasks.find((task) => task.id === 'brakes-front')!;
    const due = getDueInfo(brakes, garageData.car, NOW);

    expect(due.remainingKm).toBe(2180);
    expect(due.label).toBe('2 180 km');
    expect(due.remainingFraction).toBeCloseTo(2180 / 4700, 3);
    expect(formatKm(184320)).toBe('184 320 km');
  });

  it('evaluates date-based tasks against the supplied day', () => {
    const insurance = garageData.tasks.find((task) => task.id === 'insurance')!;
    const due = getDueInfo(insurance, garageData.car, NOW);

    expect(due.daysLeft).toBe(34);
    expect(due.label).toBe('34 dni');
    expect(due.dateLabel).toBe('18 stycznia 2027');
    expect(due.remainingFraction).toBeCloseTo(34 / 365, 3);
    expect(daysBetween('2027-01-18', NOW)).toBe(34);
    expect(formatDatePl('2027-03-12')).toBe('12 marca 2027');
    expect(formatTodayLabel(NOW)).toBe('WTOREK, 15 GRUDNIA 2026');
  });

  it('describes overdue dates and singular days without crashing', () => {
    const insurance = garageData.tasks.find((task) => task.id === 'insurance')!;
    const afterDue = new Date(2027, 0, 20, 9, 0, 0); // 20.01.2027
    const due = getDueInfo(insurance, garageData.car, afterDue);

    expect(due.daysLeft).toBe(-2);
    expect(due.label).toBe('2 dni po terminie');
    expect(due.remainingLabel).toContain('Termin minął');

    const dayBefore = new Date(2027, 0, 17, 9, 0, 0);
    expect(getDueInfo(insurance, garageData.car, dayBefore).label).toBe('1 dzień');
  });

  it('sorts active tasks by priority and keeps completed ones at the bottom', () => {
    const tasks = applyCompletion(garageData.tasks, new Set(['oil-engine']));
    const sorted = sortTasks(tasks);

    expect(sorted.map((task) => task.id)).toEqual([
      'brakes-front',
      'insurance',
      'inspection',
      'oil-engine',
    ]);
    expect(getCompletedSummary(tasks)).toBe('1 z 4 gotowe');
  });

  it('maps scores to readable status labels', () => {
    expect(getScoreTone(100)).toEqual({ tone: 'great', label: 'Świetna forma' });
    expect(getScoreTone(84)).toEqual({ tone: 'good', label: 'Dobra forma' });
    expect(getScoreTone(60)).toEqual({ tone: 'low', label: 'Do sprawdzenia' });
  });
});
