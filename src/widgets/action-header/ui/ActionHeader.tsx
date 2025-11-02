import { createSignal, type Component, type JSX } from "solid-js";

import downIcon from "@shared/assets/icons/down-filled.svg";
import settingsIcon from "@shared/assets/icons/settings-filled.svg";

type ActionHeaderProps = {
  title: string;
  right?: JSX.Element;
};

export const ActionHeader: Component<ActionHeaderProps> = (props) => {
  const [open, setOpen] = createSignal(false);
  return (
    <div class="sticky top-0 h-14 flex items-center pl-4">
      <button type="button" class="cursor-pointer flex items-center gap-1.5 pr-2 font-medium" onClick={() => setOpen((v) => !v)}>
        <span class="block overflow-hidden text-ellipsis whitespace-nowrap">{props.title}</span>
        <img src={downIcon} alt="▼" class="w-3.5 h-3.5 opacity-60 invert" />
      </button>
      <div class="ml-auto flex items-center">
        <button type="button" class="cursor-pointer w-14 h-14 flex items-center justify-center">
          <img src={settingsIcon} alt="Настройки" class="w-3.5 h-3.5 opacity-60 invert" />
        </button>
        {props.right}
      </div>
      <div class={open() ? "absolute left-0 right-0 top-full z-50" : "hidden"}>
        <div class="mt-1 w-full rounded border border-divider bg-surface shadow-(--shadow-outline) text-content">
          <button type="button" class="cursor-pointer block w-full text-left px-3 py-2 hover:bg-overlay">Default</button>
          <button type="button" class="cursor-pointer block w-full text-left px-3 py-2 hover:bg-overlay">Preset 2</button>
          <button type="button" class="cursor-pointer block w-full text-left px-3 py-2 hover:bg-overlay">Preset 3</button>
        </div>
      </div>
    </div>
  );
};

