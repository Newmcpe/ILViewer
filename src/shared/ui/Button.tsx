import type { Component, JSX } from "solid-js";

type ButtonProps = {
  variant?: "primary" | "secondary" | "ghost";
  type?: "button" | "submit" | "reset";
  onClick?: JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent>;
  disabled?: boolean;
  class?: string;
  children?: JSX.Element;
};

export const Button: Component<ButtonProps> = (props) => {
  const variant = props.variant ?? "primary";

  const base =
    "cursor-pointer inline-flex items-center justify-center rounded px-4 h-10 text-sm font-medium transition-colors focus:outline-none";

  const view =
    variant === "secondary"
      ? "bg-canvas-muted text-content border border-overlay hover:bg-overlay/40"
      : variant === "ghost"
        ? "bg-transparent text-content border border-overlay hover:bg-overlay/40"
        : "bg-brand-accent text-white hover:bg-brand-accent-hover";

  return (
    <button
      type={props.type ?? "button"}
      class={`${base} ${view} ${props.class ?? ""}`}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {props.children}
    </button>
  );
};


