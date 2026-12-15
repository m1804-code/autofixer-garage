export type TaskCategory = 'brakes' | 'oil' | 'inspection' | 'insurance';

export type TaskDue =
  | { kind: 'km'; at: number; start: number }
  | { kind: 'date'; at: string; start: string };

export interface CareTask {
  id: string;
  category: TaskCategory;
  title: string;
  subtitle: string;
  spotlightText: string;
  due: TaskDue;
  priority: number;
  impact: number;
}

export interface Car {
  make: string;
  model: string;
  nickname: string;
  variant: string;
  year: number;
  plate: string;
  mileageKm: number;
}

export interface Driver {
  name: string;
  initials: string;
}

export interface GarageData {
  driver: Driver;
  car: Car;
  tasks: CareTask[];
}

export type ImageKey = 'workshop' | 'oil' | 'winter' | 'road' | 'engine';

export interface Insight {
  id: string;
  category: string;
  tag: string;
  title: string;
  body: string;
  image: ImageKey;
}

export interface ForecastMonth {
  label: string;
  amount: number;
}

export interface Forecast {
  months: ForecastMonth[];
  total: number;
  highlightIndex: number;
  note: string;
}

export interface InsightsData {
  forecast: Forecast;
  insights: Insight[];
}

export interface DueInfo {
  /** Short label used on badges and inline copy, e.g. "2 180 km" or "28 dni". */
  label: string;
  /** Sentence fragment for the spotlight, e.g. "Zostało ok. 2 180 km". */
  remainingLabel: string;
  /** Human-readable date for date-based tasks. */
  dateLabel?: string;
  /** 0..1 — how much of the service life is still ahead. */
  remainingFraction: number;
  /** Negative when a date-based task is overdue. */
  daysLeft?: number;
  remainingKm?: number;
}
