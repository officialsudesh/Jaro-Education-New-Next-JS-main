// src/types.d.ts
export interface CounterItem {
  endValue: number;
  duration: number;
  suffix: string;
  count: number;
  startCounting: boolean;
}

export interface CounterContextType {
  counters: CounterItem[];
  addCounter: (endValue: number, duration: number, suffix: string) => void;
  updateCounter: (index: number, count: number) => void;
  sectionRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
}
