import type { Component, JSX } from "solid-js";

type CardProps = {
  class?: string;
  children?: JSX.Element;
};

export const Card: Component<CardProps> = (props) => {
  return (
    <div class={`rounded-lg bg-canvas p-6 text-content shadow ${props.class ?? ""}`}>
      {props.children}
    </div>
  );
};


