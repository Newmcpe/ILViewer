import { Tooltip } from "@ark-ui/solid";

import type { Component } from "solid-js";

export type ActionButtonProps = {
  onClick: () => void;
  tooltip: string;
  icon: Component<{ class?: string }>;
  class?: string;
  disabled?: boolean;
};

export default function ActionButton(props: ActionButtonProps) {
  return (
    <Tooltip.Root openDelay={300} closeDelay={100} positioning={{ placement: "top" }}>
      <Tooltip.Trigger
        asChild={(triggerProps) => (
          <button
            {...triggerProps()}
            onClick={props.onClick}
            disabled={props.disabled}
            class={`cursor-pointer p-2 hover:bg-btn-hover rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${props.class || ""}`}
          >
            <props.icon class="w-6 h-6" />
          </button>
        )}
      />
      <Tooltip.Positioner>
        <Tooltip.Content class="bg-overlay-primary text-text-primary px-3 py-2 rounded-lg text-sm shadow-lg border border-overlay-secondary z-50">
          <Tooltip.Arrow class="bg-overlay-primary border-l border-t border-overlay-secondary" />
          {props.tooltip}
        </Tooltip.Content>
      </Tooltip.Positioner>
    </Tooltip.Root>
  );
}

