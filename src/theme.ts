export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'problesk-theme';
/** Theme shown on the first visit, before the visitor picks one with the theme button */
export const DEFAULT_THEME: Theme = 'light';

/** Browser UI colour (mobile address bar) for each theme — matches --bg in index.css */
const THEME_COLOR: Record<Theme, string> = { light: '#fbfdfe', dark: '#000000' };

export function readStoredTheme(): Theme {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY);
    if (v === 'light' || v === 'dark') return v;
  } catch {
    /* storage unavailable */
  }
  return DEFAULT_THEME;
}

export function storeTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* storage unavailable */
  }
}

let swapTimer = 0;

/** Puts the theme on <html data-theme>; `animate` cross-fades colours for a moment */
export function applyTheme(theme: Theme, animate = false) {
  const root = document.documentElement;
  if (animate) {
    root.classList.add('theme-swap');
    window.clearTimeout(swapTimer);
    swapTimer = window.setTimeout(() => root.classList.remove('theme-swap'), 500);
  }
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
}
