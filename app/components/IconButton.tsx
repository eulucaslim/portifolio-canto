import type { ComponentProps } from "react";

/** Botão redondo de 44px. Precisa de aria-label, porque só tem ícone. */
export default function IconButton({
  className = "",
  ...props
}: ComponentProps<"button"> & { "aria-label": string }) {
  return (
    <button
      type="button"
      className={`flex size-11 shrink-0 items-center justify-center rounded-full border border-border-strong transition-colors hover:bg-surface ${className}`}
      {...props}
    />
  );
}
