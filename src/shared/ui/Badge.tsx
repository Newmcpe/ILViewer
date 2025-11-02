import type { Component, JSX } from "solid-js";

type BadgeProps = {
  children?: JSX.Element;
  class?: string;
};

export const Badge: Component<BadgeProps> = (props) => {
  return (
    <span
      class={
        "inline-flex items-center justify-center min-w-5 h-5 rounded-sm px-0.5 text-xs leading-5 bg-[#3a3a3a] text-content " +
        (props.class ?? "")
      }
    >
      {props.children}
    </span>
  );
};


