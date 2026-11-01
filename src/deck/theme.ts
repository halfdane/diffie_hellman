/**
 * Light and dark theme. Default: the system setting. Key `t` in the deck sets `data-theme`
 * on <html>, which switches `color-scheme`, so every light-dark() token follows.
 */
export type Theme = "light" | "dark";

export const THEME_EVENT = "deck:theme";

const DARK_QUERY = "(prefers-color-scheme: dark)";

export function systemTheme(): Theme {
  return typeof matchMedia === "function" && matchMedia(DARK_QUERY).matches
    ? "dark"
    : "light";
}

/** The theme in use: the one set with `t`, or else the system setting. */
export function currentTheme(): Theme {
  const t = document.documentElement.dataset.theme;
  return t === "light" || t === "dark" ? t : systemTheme();
}

export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: theme }));
}

export function toggleTheme(): Theme {
  const next: Theme = currentTheme() === "dark" ? "light" : "dark";
  setTheme(next);
  return next;
}

/** Calls `callback` when the theme changes, by key or by the system setting. Returns an unsubscribe. */
export function onThemeChange(callback: () => void): () => void {
  window.addEventListener(THEME_EVENT, callback);
  const media =
    typeof matchMedia === "function" ? matchMedia(DARK_QUERY) : null;
  media?.addEventListener?.("change", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    media?.removeEventListener?.("change", callback);
  };
}

/**
 * Makes `button` a light/dark switch: `aria-pressed` follows the theme, a click toggles it.
 * Returns a function that stops listening.
 */
export function bindThemeButton(button: HTMLButtonElement): () => void {
  const show = (): void =>
    button.setAttribute("aria-pressed", String(currentTheme() === "dark"));
  button.addEventListener("click", () => {
    toggleTheme();
    show();
  });
  show();
  return onThemeChange(show);
}
