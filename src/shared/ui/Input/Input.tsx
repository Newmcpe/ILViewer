import { splitProps } from "solid-js";

import { cn } from "@shared/lib/cn";

import type { ComponentProps } from "solid-js";

export type InputProps = ComponentProps<"input"> & {
  class?: string;
};

export default function Input(props: InputProps) {
  const [local, rest] = splitProps(props, ["class"]);

  return (
    <input
      {...rest}
      class={cn(
        "rounded-xl border border-overlay-secondary bg-(--bc-mid) px-4 py-2 text-content placeholder:text-(--tc-primary-low) focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/40 disabled:opacity-50 disabled:cursor-not-allowed",
        local.class,
      )}
    />
  );
}


