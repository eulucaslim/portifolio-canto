export type Theme = "claro" | "escuro";

const STORAGE_KEY = "tema";
const DARK_QUERY = "(prefers-color-scheme: dark)";

/** Roda no <head>, antes da primeira pintura, para o tema não piscar. */
export const themeInitScript = `(function(){var t;try{t=localStorage.getItem("${STORAGE_KEY}")}catch(e){}if(t!=="claro"&&t!=="escuro")t=matchMedia("${DARK_QUERY}").matches?"escuro":"claro";document.documentElement.dataset.theme=t})()`;

const listeners = new Set<() => void>();

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "claro" || value === "escuro" ? value : null;
  } catch {
    return null;
  }
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  listeners.forEach((listener) => listener());
}

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "escuro" ? "escuro" : "claro";
}

export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Sem armazenamento, o tema vale só para esta visita.
  }
  apply(theme);
}

/** Enquanto a pessoa não escolher um tema, acompanha o do sistema. */
export function subscribeTheme(listener: () => void) {
  const query = window.matchMedia(DARK_QUERY);
  const onSystemChange = () => {
    if (!storedTheme()) apply(query.matches ? "escuro" : "claro");
  };
  listeners.add(listener);
  query.addEventListener("change", onSystemChange);
  return () => {
    listeners.delete(listener);
    query.removeEventListener("change", onSystemChange);
  };
}
