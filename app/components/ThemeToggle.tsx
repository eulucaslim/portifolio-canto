"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "../lib/motion";
import { getTheme, setTheme, subscribeTheme, type Theme } from "../lib/theme";
import Icon from "./Icon";
import IconButton from "./IconButton";

export default function ThemeToggle() {
  const theme = useSyncExternalStore<Theme>(subscribeTheme, getTheme, () => "claro");
  const label = theme === "escuro" ? "Mudar para o tema claro" : "Mudar para o tema escuro";

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const next: Theme = getTheme() === "escuro" ? "claro" : "escuro";
    if (!document.startViewTransition || prefersReducedMotion()) {
      setTheme(next);
      return;
    }

    // O novo tema se abre em círculo a partir do centro do botão.
    const button = event.currentTarget.getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = button.top + button.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const transition = document.startViewTransition(() => flushSync(() => setTheme(next)));
    transition.ready
      .then(() =>
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 650,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        ),
      )
      .catch(() => {
        // Transição interrompida: o tema já foi trocado.
      });
  }

  return (
    <IconButton onClick={toggle} aria-label={label} title={label}>
      <Icon name="moon" size={20} strokeWidth={1.8} className="dark:hidden" />
      <Icon name="sun" size={20} strokeWidth={1.8} className="hidden dark:block" />
    </IconButton>
  );
}
