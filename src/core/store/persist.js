const STORAGE_KEY = 'epidemic-dashboard';

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}

export function saveState(state) {
  const saved = { favorites: state.favorites, theme: state.theme, chart: state.chart };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
}
