import type { Car, CareTask, DueInfo, TaskCategory } from './types';

export interface CareTaskView extends CareTask {
  done: boolean;
}

const MONTHS_GENITIVE = [
  'stycznia',
  'lutego',
  'marca',
  'kwietnia',
  'maja',
  'czerwca',
  'lipca',
  'sierpnia',
  'września',
  'października',
  'listopada',
  'grudnia',
] as const;

const WEEKDAYS = [
  'niedziela',
  'poniedziałek',
  'wtorek',
  'środa',
  'czwartek',
  'piątek',
  'sobota',
] as const;

const DAY_MS = 24 * 60 * 60 * 1000;

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

export function formatNumber(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function formatKm(value: number): string {
  return `${formatNumber(value)} km`;
}

export function formatPln(value: number): string {
  return `${formatNumber(value)} zł`;
}

export function formatDays(days: number): string {
  if (days === 1) return '1 dzień';
  return `${formatNumber(days)} dni`;
}

/** Parses YYYY-MM-DD as a calendar date in local time (no UTC drift). */
export function parseDateOnly(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, (month ?? 1) - 1, day ?? 1);
}

export function formatDatePl(isoDate: string): string {
  const date = parseDateOnly(isoDate);
  return `${date.getDate()} ${MONTHS_GENITIVE[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatTodayLabel(now: Date): string {
  const weekday = WEEKDAYS[now.getDay()];
  const month = MONTHS_GENITIVE[now.getMonth()];
  return `${weekday}, ${now.getDate()} ${month} ${now.getFullYear()}`.toUpperCase();
}

function toUtcDay(date: Date): number {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}

export function daysBetween(fromIso: string, now: Date): number {
  const due = parseDateOnly(fromIso);
  return Math.round((toUtcDay(due) - toUtcDay(now)) / DAY_MS);
}

/**
 * Turns a raw due rule into display labels and a remaining-life fraction.
 * Date tasks are evaluated against `now` so the screen reacts to the calendar.
 */
export function getDueInfo(task: CareTask, car: Car, now: Date = new Date()): DueInfo {
  if (task.due.kind === 'km') {
    const remainingKm = Math.max(0, task.due.at - car.mileageKm);
    const window = Math.max(1, task.due.at - task.due.start);
    const remainingFraction = clamp(remainingKm / window);
    return {
      label: formatKm(remainingKm),
      remainingLabel: `Zostało ok. ${formatKm(remainingKm)}`,
      remainingFraction,
      remainingKm,
    };
  }

  const daysLeft = daysBetween(task.due.at, now);
  const start = parseDateOnly(task.due.start);
  const due = parseDateOnly(task.due.at);
  const totalDays = Math.max(1, Math.round((toUtcDay(due) - toUtcDay(start)) / DAY_MS));
  const remainingFraction = clamp(daysLeft / totalDays);
  const dateLabel = formatDatePl(task.due.at);

  const label =
    daysLeft > 0 ? formatDays(daysLeft) : daysLeft === 0 ? 'dziś' : `${formatDays(Math.abs(daysLeft))} po terminie`;
  const remainingLabel =
    daysLeft > 0
      ? `Do ${dateLabel} · ${label}`
      : daysLeft === 0
        ? `Termin mija dziś`
        : `Termin minął ${formatDays(Math.abs(daysLeft))} temu`;

  return {
    label,
    remainingLabel,
    dateLabel,
    remainingFraction,
    daysLeft,
  };
}

export function applyCompletion(tasks: readonly CareTask[], completedIds: ReadonlySet<string>): CareTaskView[] {
  return tasks.map((task) => ({ ...task, done: completedIds.has(task.id) }));
}

export function getActiveTasks(tasks: readonly CareTaskView[]): CareTaskView[] {
  return tasks.filter((task) => !task.done);
}

/** 100 when everything is handled; each open item subtracts its impact. */
export function getHealthScore(tasks: readonly CareTaskView[]): number {
  const penalty = getActiveTasks(tasks).reduce((sum, task) => sum + task.impact, 0);
  return clamp(100 - penalty, 0, 100);
}

export type ScoreTone = 'great' | 'good' | 'low';

export function getScoreTone(score: number): { tone: ScoreTone; label: string } {
  if (score >= 90) return { tone: 'great', label: 'Świetna forma' };
  if (score >= 75) return { tone: 'good', label: 'Dobra forma' };
  return { tone: 'low', label: 'Do sprawdzenia' };
}

/** The most important open item drives the spotlight card. */
export function getSpotlightTask(tasks: readonly CareTaskView[]): CareTaskView | null {
  const active = getActiveTasks(tasks);
  if (active.length === 0) return null;
  return [...active].sort((a, b) => b.priority - a.priority)[0] ?? null;
}

/** Open items first (most important on top), completed ones sink to the bottom. */
export function sortTasks(tasks: readonly CareTaskView[]): CareTaskView[] {
  return [...tasks].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    if (!a.done) return b.priority - a.priority;
    const order = (task: CareTaskView) => task.priority;
    return order(b) - order(a);
  });
}

export function getGreetingLine(
  spotlight: CareTaskView | null,
  activeCount: number,
  nickname: string,
  score: number,
): string {
  if (activeCount === 0) return 'Wszystko pod kontrolą. Miłych dróg.';
  if (spotlight && spotlight.priority >= 80) return `Twój ${nickname} ma jedną rzecz do sprawdzenia.`;
  if (score >= 90) return `Twój ${nickname} jest w świetnej formie.`;
  return `Twój ${nickname} jest w dobrej formie.`;
}

export function getCompletedSummary(tasks: readonly CareTaskView[]): string {
  const done = tasks.filter((task) => task.done).length;
  return `${done} z ${tasks.length} gotowe`;
}
