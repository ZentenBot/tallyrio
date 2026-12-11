export interface SavedScenario<T = Record<string, unknown>> {
  id: string;
  label: string;
  summary: string;
  timestamp: string;
  data: T;
}

export function loadScenarios<T>(calculatorId: string): SavedScenario<T>[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(`tallyrio_history_${calculatorId}`);
    return raw ? (JSON.parse(raw) as SavedScenario<T>[]) : [];
  } catch {
    return [];
  }
}

export function saveScenario<T>(calculatorId: string, item: Omit<SavedScenario<T>, "id" | "timestamp">): SavedScenario<T>[] {
  const existing = loadScenarios<T>(calculatorId);
  const next: SavedScenario<T>[] = [
    {
      ...item,
      id: `${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
    ...existing,
  ].slice(0, 6);
  try {
    window.localStorage.setItem(`tallyrio_history_${calculatorId}`, JSON.stringify(next));
  } catch {
    // ignore quota errors
  }
  return next;
}

export function clearScenarios(calculatorId: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(`tallyrio_history_${calculatorId}`);
  } catch {
    // ignore
  }
}
