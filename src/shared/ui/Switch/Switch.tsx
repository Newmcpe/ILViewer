import { Switch as ArkSwitch } from "@ark-ui/solid";
import { splitProps } from "solid-js";

export type SwitchCheckedChangeDetails = {
  checked: boolean;
};

type SwitchProps = {
  checked: boolean;
  onCheckedChange?: (details: SwitchCheckedChangeDetails) => void;
  label: string;
  description?: string;
  class?: string;
};

export default function Switch(props: SwitchProps) {
  const [local, switchProps] = splitProps(props, ["label", "description", "class"]);

  return (
    <ArkSwitch.Root
      checked={switchProps.checked}
      onCheckedChange={switchProps.onCheckedChange}
      class={`flex items-start justify-between gap-4 rounded-xl bg-surface/60 py-3 ${local.class || ""}`}
    >
      <div class="flex-1">
        <ArkSwitch.Label class="font-medium text-content">{local.label}</ArkSwitch.Label>
        {local.description && (
          <div class="mt-1 text-xs text-content-muted">{local.description}</div>
        )}
      </div>
      <ArkSwitch.Control class="relative h-6 w-11 cursor-pointer rounded-full border border-overlay-secondary bg-neutral-overlay transition data-[state=checked]:bg-success-green data-[state=checked]:border-success-green">
        <ArkSwitch.Thumb class="absolute top-1/2 h-4 w-4 -translate-y-1/2 translate-x-1 rounded-full bg-content transition data-[state=checked]:translate-x-6" />
      </ArkSwitch.Control>
      <ArkSwitch.HiddenInput />
    </ArkSwitch.Root>
  );
}

